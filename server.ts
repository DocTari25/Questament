import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 25000,
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function isTransientError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err);
  return /\b(500|502|503|504)\b|timeout|timed out|ECONNRESET|fetch failed|UNAVAILABLE/i.test(raw);
}

function mapGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const statusMatch = raw.match(/\b(400|403|404|429|500|503)\b/);
  const parsedStatus = statusMatch ? Number(statusMatch[1]) : 500;

  if (parsedStatus === 403 || /PERMISSION_DENIED|API_KEY_INVALID/i.test(raw)) {
    return {
      status: 403,
      message:
        'The Gemini API key could not be authenticated. Please check GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (parsedStatus === 429 || /RESOURCE_EXHAUSTED|quota/i.test(raw)) {
    return {
      status: 429,
      message:
        'AI reflection rate limit reached briefly. Please wait a few seconds and try submitting again.',
    };
  }
  if (parsedStatus === 404 || /NOT_FOUND/i.test(raw)) {
    return {
      status: 502,
      message: 'The configured Gemini model endpoint is temporarily unavailable.',
    };
  }
  return {
    status: parsedStatus >= 400 && parsedStatus < 600 ? parsedStatus : 500,
    message: 'Unable to complete the AI study reflection right now. Please try again shortly.',
  };
}

interface DialogueTurnInput {
  role: 'user' | 'assistant';
  text: string;
}

interface DialogueRequestBody {
  contextTitle?: unknown;
  bookReference?: unknown;
  scholarlySummary?: unknown;
  promptQuestion?: unknown;
  responseFormat?: unknown;
  studyLevel?: unknown;
  learnerName?: unknown;
  userAnswer?: unknown;
  history?: unknown;
}

interface TranscribeRequestBody {
  mimeType?: unknown;
  audioBase64?: unknown;
}

const ALLOWED_AUDIO_MIMES = new Set([
  'audio/webm',
  'audio/mp4',
  'audio/mpeg',
  'audio/mp3',
  'audio/ogg',
  'audio/wav',
]);

function normalizeAudioMime(rawMime: string): string | null {
  const base = rawMime.split(';')[0].trim().toLowerCase();
  return ALLOWED_AUDIO_MIMES.has(base) ? base : null;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '12mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/ai/dialogue', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'AI Socratic dialogue requires GEMINI_API_KEY to be configured in Settings > Secrets.',
      });
      return;
    }

    const body = (req.body ?? {}) as DialogueRequestBody;
    const contextTitle = typeof body.contextTitle === 'string' ? body.contextTitle.trim().slice(0, 180) : '';
    const bookReference = typeof body.bookReference === 'string' ? body.bookReference.trim().slice(0, 120) : '';
    const scholarlySummary =
      typeof body.scholarlySummary === 'string' ? body.scholarlySummary.trim().slice(0, 1200) : '';
    const promptQuestion =
      typeof body.promptQuestion === 'string' ? body.promptQuestion.trim().slice(0, 600) : '';
    const responseFormat = body.responseFormat === 'long' ? 'long' : 'short';
    const studyLevel = typeof body.studyLevel === 'string' ? body.studyLevel.trim().slice(0, 80) : 'Adult';
    const learnerName = typeof body.learnerName === 'string' ? body.learnerName.trim().slice(0, 60) : 'Learner';
    const userAnswer = typeof body.userAnswer === 'string' ? body.userAnswer.trim() : '';

    if (userAnswer.length < 4 || userAnswer.length > 8000) {
      res.status(400).json({
        error: 'Please provide a reflection between 4 and 8,000 characters.',
      });
      return;
    }

    const rawHistory = Array.isArray(body.history) ? body.history : [];
    const safeHistory: DialogueTurnInput[] = rawHistory
      .slice(-10)
      .filter(
        (item): item is DialogueTurnInput =>
          Boolean(item) &&
          typeof item === 'object' &&
          ((item as DialogueTurnInput).role === 'user' ||
            (item as DialogueTurnInput).role === 'assistant') &&
          typeof (item as DialogueTurnInput).text === 'string' &&
          (item as DialogueTurnInput).text.trim().length > 0
      )
      .map((item) => ({
        role: item.role,
        text: item.text.trim().slice(0, 3000),
      }));

    const wordCount = userAnswer.split(/\s+/).filter(Boolean).length;
    const isDetailedAnswer = wordCount >= 45;

    const systemInstruction = [
      'You are a thoughtful biblical studies thought partner engaging an adult learner in conversation about Scripture.',
      'Draw on peer-reviewed biblical scholarship, academic commentaries, ancient Near Eastern and Second Temple Jewish context, and Hebrew/Greek textual nuance.',
      'Never talk down to the learner or offer shallow slogans.',
      'Respond naturally to what the user wrote:',
      '1. Engage directly with the insight, question, or conviction they shared.',
      '2. Gently test unexamined assumptions or surface historical/literary tensions in the text.',
      '3. Invite them to reflect honestly on how the passage connects to their own beliefs, feelings, or lived ethics.',
      '4. End with 1 or 2 natural, open-ended follow-up questions.',
      isDetailedAnswer
        ? 'Since they wrote a detailed response, match their depth in 2 to 3 clear paragraphs (~150–230 words) of plain prose without markdown asterisks or bullet lists.'
        : 'Since they wrote a concise response, respond crisply in 1 to 2 tight paragraphs (~90–140 words) of plain prose without markdown asterisks or bullet lists.',
    ].join(' ');

    const contextHeader = [
      `Study Passage/Topic: ${contextTitle || 'Scripture Study'} (${bookReference || 'Biblical Text'})`,
      `Learner: ${learnerName} (${studyLevel})`,
      scholarlySummary ? `Scholarly Context: ${scholarlySummary}` : '',
      promptQuestion ? `Question Prompted: ${promptQuestion}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const contents = [
      {
        role: 'user' as const,
        parts: [{ text: `${contextHeader}\n\nBegin engaging this learner's responses below.` }],
      },
      {
        role: 'model' as const,
        parts: [
          {
            text: 'I understand the context and will respond thoughtfully to the learner, probing their thinking, beliefs, and perspective with historical and textual rigor.',
          },
        ],
      },
      ...safeHistory.map((turn) => ({
        role: turn.role === 'assistant' ? ('model' as const) : ('user' as const),
        parts: [{ text: turn.text }],
      })),
      {
        role: 'user' as const,
        parts: [{ text: userAnswer }],
      },
    ];

    const callPrimary = () =>
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction,
          thinkingConfig: {
            thinkingLevel: isDetailedAnswer ? ThinkingLevel.MEDIUM : ThinkingLevel.LOW,
          },
        },
      });

    const callFallbackModel = () =>
      ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents,
        config: {
          systemInstruction,
        },
      });

    try {
      let usedModel = 'gemini-4-hydrogen';
      let response;
      try {
        response = await callPrimary();
      } catch (firstErr) {
        if (!isTransientError(firstErr)) throw firstErr;
        await new Promise((resolve) => setTimeout(resolve, 500));
        try {
          response = await callPrimary();
        } catch (secondErr) {
          if (!isTransientError(secondErr)) throw secondErr;
          usedModel = 'gemini-3.1-flash-lite';
          response = await callFallbackModel();
        }
      }

      const reply = (response.text ?? '').replace(/\*\*([^*]+)\*\*/g, '$1').trim();
      if (!reply) {
        res.status(502).json({ error: 'Received an empty response. Please try again.' });
        return;
      }

      res.json({ reply, model: usedModel });
    } catch (err) {
      console.error('Gemini dialogue error:', err instanceof Error ? err.message : err);
      const mapped = mapGeminiError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  app.post('/api/ai/rabbit-trail', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Deep dive exploration requires GEMINI_API_KEY to be configured in Settings > Secrets.',
      });
      return;
    }

    const raw = (req.body ?? {}) as Record<string, unknown>;
    const originTitle = typeof raw.originTitle === 'string' ? raw.originTitle.trim().slice(0, 180) : '';
    const bookReference = typeof raw.bookReference === 'string' ? raw.bookReference.trim().slice(0, 120) : '';
    const chosenDirection =
      typeof raw.chosenDirection === 'string' ? raw.chosenDirection.trim().slice(0, 400) : '';
    const studyLevel = typeof raw.studyLevel === 'string' ? raw.studyLevel.trim().slice(0, 80) : 'Adult';
    const scholarlySummary =
      typeof raw.scholarlySummary === 'string' ? raw.scholarlySummary.trim().slice(0, 1200) : '';
    const rawTrail = Array.isArray(raw.trailTitles) ? raw.trailTitles : [];
    const trailTitles = rawTrail
      .filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
      .slice(-8)
      .map((t) => t.trim().slice(0, 120));

    if (chosenDirection.length < 3) {
      res.status(400).json({ error: 'Please pick or type a direction to explore.' });
      return;
    }

    const prompt = [
      `The adult learner (${studyLevel}) is studying "${originTitle || 'Scripture'}" (${bookReference || 'Biblical Text'}).`,
      trailTitles.length > 0 ? `Steps explored so far: ${trailTitles.join(' -> ')}.` : '',
      scholarlySummary ? `Key scholarly context: ${scholarlySummary}` : '',
      `They chose to go deeper on: "${chosenDirection}".`,
      'Write a rich, peer-reviewed-scholarship-grounded deeper-study explanation (2 concise paragraphs of clear, engaging prose—no markdown formatting—prioritizing close reading of the biblical text itself, Hebrew/Greek word study, cross-references in Scripture, and historical context).',
      'Include 2-3 specific biblical cross-references, set invitationQuestion naturally to "Would you like to go deeper?" or "What would you like to explore next?" (never use phrases like "rabbit hole" or "rabbit trail"), and provide exactly 3 nextBranches starting with "Would you like to explore..." or "Would you like to learn more about...".',
      `CRITICAL RULE FOR BIBLICAL LITERACY: At least 2 of the 3 nextBranches MUST directly examine and foster deeper reflection on the actual Bible text introduced (${bookReference || originTitle})—its verses, wording, characters, structure, or theology. At most 1 of the 3 options may address extra-biblical historical, archaeological, or cultural background.`,
    ]
      .filter(Boolean)
      .join('\n');

    const schema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        paragraphs: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        scriptureLinks: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        invitationQuestion: { type: Type.STRING },
        nextBranches: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
      required: ['title', 'paragraphs', 'scriptureLinks', 'invitationQuestion', 'nextBranches'],
    };

    const callPrimary = () =>
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: schema,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

    const callFallbackModel = () =>
      ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: schema,
        },
      });

    try {
      let response;
      try {
        response = await callPrimary();
      } catch (firstErr) {
        if (!isTransientError(firstErr)) throw firstErr;
        await new Promise((resolve) => setTimeout(resolve, 500));
        try {
          response = await callPrimary();
        } catch (secondErr) {
          if (!isTransientError(secondErr)) throw secondErr;
          response = await callFallbackModel();
        }
      }

      const rawJson = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawJson) as {
        title?: unknown;
        paragraphs?: unknown;
        scriptureLinks?: unknown;
        invitationQuestion?: unknown;
        nextBranches?: unknown;
      };

      const title =
        typeof parsed.title === 'string' && parsed.title.trim()
          ? parsed.title.trim()
          : chosenDirection.slice(0, 80);
      const paragraphs = Array.isArray(parsed.paragraphs)
        ? parsed.paragraphs.filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
        : [];
      const scriptureLinks = Array.isArray(parsed.scriptureLinks)
        ? parsed.scriptureLinks.filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
        : [];
      const invitationQuestion =
        typeof parsed.invitationQuestion === 'string' && parsed.invitationQuestion.trim()
          ? parsed.invitationQuestion.trim()
          : 'Would you like to go deeper? What would you like to explore next?';
      const nextBranches = Array.isArray(parsed.nextBranches)
        ? parsed.nextBranches.filter((b): b is string => typeof b === 'string' && b.trim().length > 0).slice(0, 3)
        : [];

      if (paragraphs.length === 0) {
        res.status(502).json({ error: 'Could not load this deeper study step. Please try again.' });
        return;
      }

      res.json({
        title,
        paragraphs,
        scriptureLinks,
        invitationQuestion,
        nextBranches,
      });
    } catch (err) {
      console.error('Gemini rabbit-trail error:', err instanceof Error ? err.message : err);
      const mapped = mapGeminiError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  app.post('/api/ai/transcribe', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Voice audio transcription requires GEMINI_API_KEY to be configured in Settings > Secrets.',
      });
      return;
    }

    const body = (req.body ?? {}) as TranscribeRequestBody;
    const rawMime = typeof body.mimeType === 'string' ? body.mimeType : '';
    const mimeType = normalizeAudioMime(rawMime);
    const audioBase64 = typeof body.audioBase64 === 'string' ? body.audioBase64.trim() : '';

    if (!mimeType || !audioBase64 || audioBase64.length > 10_000_000) {
      res.status(400).json({
        error: 'Please submit a valid audio recording under 7 MB.',
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-transcribe',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: audioBase64,
              },
            },
            {
              text: 'Transcribe this spoken theological reflection accurately into clean prose with proper punctuation. Return only the transcription text.',
            },
          ],
        },
      });

      const text = (response.text ?? '').trim();
      res.json({ text });
    } catch (err) {
      const mapped = mapGeminiError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Questament server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
