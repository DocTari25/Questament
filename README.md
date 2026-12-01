# Questament

**Questament** is an interactive, offline-capable Progressive Web App (PWA) designed to build lifelong **biblical literacy** from early childhood through advanced adult study. Every story overview, Scripture passage, audio narration, topical lesson, and verse memory challenge adapts automatically across **eight age and study tiers** (Ages 3 to Adult) and **five Bible translations** (`ESV`, `NIV`, `NRSVUe`, `NASB`, `MSG`).

---

## Key Features

### 1. Tailored for Eight Age & Adult Study Tiers
Learners can switch profiles or study levels anytime without losing progress:
- **Ages 3–7 (Early Kids):** *Little Lambs (3–4)* and *Early Explorers (5–7)* — warm storybook illustrations, read-aloud narration, touch discovery notes, and accessible core-phrase memory challenges.
- **Ages 8–12 (Kids & Tweens):** *Kingdom Builders (8–10)* and *Middle Readers (11–12)* — multi-scene story arcs, phrase-order verse builders, and reflection takeaways.
- **Ages 13–17 (Teens):** *Youth Disciples* — realistic study artwork, 4-scene narrative overviews, interactive maps/diagrams, and deeper text study.
- **Ages 18+ (Adults):** *Beginning (Foundations)*, *Intermediate (Connections)*, and *Advanced (Exegesis)* — grounded photography, full narrative overviews (characters, conflict, action, and outcome), historical context, authorship & genre notes, peer-reviewed academic citations, and Socratic open-ended reflection.

### 2. Dedicated Study Pages & Flexible Entry
Navigation is organized into focused pages so learners aren't overwhelmed:
- **Quest Path:** A 16-step Old & New Testament journey with a **Begin Anywhere** dropdown allowing learners to start at Genesis 1 or jump straight to later passages out of sequence.
- **Guided Bible Studies:** Choose any passage from a clean dropdown selector or Testament filter (`All`, `Old Testament`, `New Testament`) with full narrative overviews, Web Speech narration, 5-translation Scripture anchor, and study tools.
- **Explore Topics:** Nine multi-stage topical lessons (*Grace vs. Earning*, *Anxiety, Fear & Courage*, *How the Bible Was Written & Compiled*, *Who Is My Neighbor?*, *Covenant*, *Creation & Human Dignity*, *Prayer Under Pressure*, *The Good Shepherd*, and *Reading Biblical Genres*) searchable by keyword, book, or category.
- **Memory Arena:** Age-calibrated Scripture recall games (missing-word taps for younger children; phrase-ordering puzzles for older kids, teens, and adults) across all 5 translations.
- **Badges & Daily Streaks:** 9 milestone badges, star rewards, and consecutive-day streak tracking.
- **Parents / Progress:** Multi-learner profile management, translation exposure breakdown, Old/New Testament completion metrics, and guided reading tips.

### 3. Five Bible Translations Side-by-Side
Switch seamlessly or compare all five translations at once inside every Bible study, topic lesson, and memory challenge:
- **ESV** — English Standard Version
- **NIV** — New International Version
- **NRSVUe** — New Revised Standard Version Updated Edition
- **NASB** — New American Standard Bible
- **MSG** — The Message

### 4. Deep Study, Open-Ended Reflection & Trusted Research Libraries
For **Teens and Adults**, studies go far beyond surface summaries:
- **Let's Go Deeper Explorer:** Interactive follow-up study branches (`"Would you like to go deeper?"` / `"What would you like to explore next?"`) prioritizing close reading of the biblical text itself alongside historical and literary context.
- **Original Languages, Maps & Scholarship:** Hebrew, Greek, and Aramaic key term breakdowns, clickable Scripture cross-references, interactive geographical maps and literary diagrams, and cited commentaries/journals.
- **Tailored Reflection Prompts:** Context-specific **"What do you Think?"**, **"What do you Believe?"**, and **"How would you Feel?"** open-ended dialogue studio supporting typed responses or spoken voice dictation.
- **Integrated Biblical Study Platforms:** Every study and topic links directly—synced to the active passage and Bible translation—to five respected biblical research libraries:
  - [Bible Gateway](https://www.biblegateway.com) — Parallel translations, study notes, and audio
  - [Blue Letter Bible](https://www.blueletterbible.org) — Word-for-word interlinear tools & Strong's lexicons
  - [STEP Bible](https://www.stepbible.org) — Tyndale House Cambridge Hebrew/Greek morphology & parsing
  - [StudyLight.org](https://www.studylight.org) — Verse-by-verse commentaries & parallel study desk
  - [Biblia.com](https://biblia.com) — Faithlife / Logos digital study Bible reader

### 5. Offline-First PWA & Audio Support
- Installable to desktop, tablet, or mobile home screen (`vite-plugin-pwa` + Workbox precaching).
- Built-in Web Audio chime feedback and browser Speech Synthesis narration for offline reading.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Motion
- **Build & PWA:** Vite, `vite-plugin-pwa` (Workbox)
- **Backend Server:** Node.js + Express (`server.ts`, serving Vite middleware in dev and static `dist/` in production)
- **AI Capabilities (Server-Side Proxy):** `@google/genai` (Socratic theological dialogue, text-grounded deeper-study branching, and spoken reflection transcription)

---

## Project Structure

```text
├── server.ts                       # Express server + Gemini API endpoints & SPA hosting
├── vite.config.ts                  # Vite & Workbox PWA configuration
├── .env.example                    # Environment variable template
├── public/                         # App icons and PWA assets
└── src/
    ├── App.tsx                     # Root state, profile persistence, and page routing
    ├── types/quest.ts              # TypeScript interfaces for learners, stories, topics, and study tools
    ├── data/
    │   ├── scriptureData.ts        # 8 multi-tier Bible studies, memory verses, translations, and badges
    │   └── deepStudyData.ts        # 9 guided topics, academic citations, key terms, maps, and media assets
    ├── utils/
    │   ├── questLogic.ts           # Age-tier mapping, quest paths, streak/badge rules, memory grading
    │   ├── studyResources.ts       # Passage parser & URL builder for the 5 study sites
    │   ├── soundEngine.ts          # Web Audio feedback chimes
    │   └── questLogic.test.ts      # Node test suite (16 unit tests)
    └── components/
        ├── TopNav.tsx              # Primary navigation & active learner switcher
        ├── WelcomeScreen.tsx       # Profile onboarding & starting passage selector
        ├── LearningPathView.tsx    # 16-step Quest Path roadmap
        ├── StoriesLibraryView.tsx  # Guided Bible Studies dropdown & library
        ├── TopicExplorerSection.tsx# Explore Topics filterable dropdown & catalog
        ├── StoryReaderModal.tsx    # Multi-scene Bible study reader, narration & deep dive
        ├── GuidedTopicLessonModal.tsx # Multi-stage topical study workspace
        ├── DeepDivePanel.tsx       # Let's Go Deeper, Times, Authorship, Maps, Languages & Scholarship
        ├── RabbitTrailExplorer.tsx # Interactive deeper-study prompt explorer
        ├── AdultReflectionStudio.tsx # Typed & voice open-ended reflection studio
        ├── ExternalStudyResources.tsx # 5-platform biblical research link bar & card grid
        ├── MemoryArenaView.tsx     # Multi-translation Scripture memory challenge arena
        ├── BadgeBookView.tsx       # Earned badges & streak overview
        └── ParentCornerView.tsx    # Profile management & learner analytics
```

---

## Getting Started

### Prerequisites
- **Node.js** 20+ (22 recommended)
- **npm**

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and add your Gemini API key if you want to enable the optional AI-powered reflection dialogue, dynamic deeper-study branching, and voice transcription routes:

```bash
cp .env.example .env
```

```env
GEMINI_API_KEY="your_gemini_api_key_here"
APP_URL="http://localhost:3000"
```

> **Note:** All core reading, audio narration, multi-translation comparison, Scripture memory games, local progress tracking, curated deeper-dive prompts, and external study platform links work offline without an API key.

### 3. Run in Development
```bash
npm run dev
```
The Express + Vite dev server runs at `http://localhost:3000`.

### 4. Build & Run in Production
```bash
npm run build
npm start
```

---

## Verification & Testing

Run TypeScript type checking and the built-in Node unit test suite:

```bash
npm run lint
npx tsx --test src/utils/questLogic.test.ts
```

---

## Backend API Endpoints

When `GEMINI_API_KEY` is configured on the server:
- `GET /api/health` — Server health check.
- `POST /api/ai/dialogue` — Engages adult reflection responses with scholarship-grounded follow-up questions.
- `POST /api/ai/rabbit-trail` — Generates deeper-study explanations and 3 next exploration prompts (enforcing text-centered biblical literacy).
- `POST /api/ai/transcribe` — Transcribes spoken audio reflections (`webm`, `mp4`, `mpeg`, `ogg`, `wav`) into clean prose.
