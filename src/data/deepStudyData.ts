import { AgeGroupId, DeepDiveContext, DeepStudyAgeKey, GuidedTopic } from '../types/quest';

export function isDeepStudyTier(ageGroup: AgeGroupId): ageGroup is DeepStudyAgeKey {
  return (
    ageGroup === 'teens' ||
    ageGroup === 'adult-beginner' ||
    ageGroup === 'adult-intermediate' ||
    ageGroup === 'adult-advanced'
  );
}

export function resolveDeepStudyKey(ageGroup: AgeGroupId): DeepStudyAgeKey {
  if (isDeepStudyTier(ageGroup)) return ageGroup;
  return 'adult-beginner';
}

export const STUDY_ASSET_PATHS = {
  mapAne: '/src/assets/images/map_ancient_near_east_1796073184627.jpg',
  mapGalilee: '/src/assets/images/map_galilee_judea_1796073184433.jpg',
  diagramSanctuary: '/src/assets/images/diagram_sanctuary_architecture_1796073185377.jpg',
} as const;

export const HERO_ADULT_STUDY_PATH = '/src/assets/images/hero_adult_study_1796074670850.jpg';

export function usesRealisticMedia(ageGroup?: AgeGroupId): boolean {
  return Boolean(ageGroup && isDeepStudyTier(ageGroup));
}

export interface AdultStoryMediaConfig {
  imageUrl?: string;
  plateKind?: 'creation' | 'daniel';
  plateEyebrow?: string;
  plateTitle?: string;
  plateSummary?: string;
  plateHighlights?: string[];
}

export const ADULT_STORY_MEDIA: Record<string, AdultStoryMediaConfig> = {
  'creation-garden': {
    plateKind: 'creation',
    plateEyebrow: 'Genesis 1:1–2:3 · Ancient Near Eastern Context',
    plateTitle: 'Cosmic Sanctuary & Six-Day Symmetry',
    plateSummary: 'Two architectural triads form habitable realms (Days 1–3) and fill them (Days 4–6), culminating in Sabbath rest.',
    plateHighlights: [
      'Days 1–3 Realms: Light · Waters & Sky · Dry Land',
      'Days 4–6 Inhabitants: Luminaries · Birds & Fish · Land Life',
      'Day 7 Culmination: Royal Image-Bearers & Sabbath Rest',
    ],
  },
  'noahs-ark': {
    imageUrl: '/src/assets/images/map_ancient_near_east_1796073184627.jpg',
  },
  'david-shepherd': {
    imageUrl: '/src/assets/images/adult_david_shepherd_1796074670807.jpg',
  },
  'daniel-lions': {
    plateKind: 'daniel',
    plateEyebrow: 'Daniel 6:1–23 · Babylon & Medo-Persia (c. 539 BCE)',
    plateTitle: 'Royal Court Integrity & Daily Prayer',
    plateSummary: 'Aramaic court narrative structured chiastically around Darius’s decree, prayer toward Jerusalem, and morning deliverance.',
    plateHighlights: [
      'Historical Horizon: Transition from Babylon to Medo-Persia',
      'Core Discipline: Three-times-daily thanksgiving prayer',
      'Theological Claim: Living God rescues from imperial edicts',
    ],
  },
  'good-shepherd': {
    imageUrl: '/src/assets/images/adult_good_shepherd_1796074671948.jpg',
  },
  'calms-storm': {
    imageUrl: '/src/assets/images/adult_calms_storm_1796074672849.jpg',
  },
  'good-samaritan': {
    imageUrl: '/src/assets/images/adult_good_samaritan_1796074673674.jpg',
  },
  'saved-by-grace': {
    imageUrl: '/src/assets/images/diagram_sanctuary_architecture_1796073185377.jpg',
  },
};

export const STORY_DEEP_STUDIES: Record<string, DeepDiveContext> = {
  'creation-garden': {
    storyId: 'creation-garden',
    expandedReadingByAge: {
      teens: [
        'Genesis 1 was not written like a modern laboratory manual; it was written as a majestic theological proclamation to a people surrounded by empires that worshiped the sun, rivers, and fearsome chaos monsters. Where Babylonian myths claimed humanity was molded from rebel blood simply to do manual labor for tired gods, Genesis flips the script: one sovereign God speaks order into beauty, rests on the seventh day, and crowns ordinary people as His royal image-bearers.',
        'Notice how carefully the chapter paces its rhythm across two symmetrical triads. On Days 1–3, God separates and shapes habitats—light from darkness, sky from waters, dry land from seas. On Days 4–6, God fills those exact habitats with luminaries, birds and fish, and land creatures alongside humanity. Every element serves life and points back to a Creator who delights in craft, rest, and relationship.',
      ],
      'adult-beginner': [
        'Reading Genesis 1 slowly reveals a clear contrast with the ancient world around Israel. Neighbors in Egypt and Mesopotamia believed the cosmos emerged from violent struggles among competing deities, leaving human beings as disposable servants. Genesis 1 opens with calm authority: one eternal God speaks, and darkness, deep waters, land, plants, and living creatures come into harmonious order without any rival.',
        'When Genesis 1:26–28 describes humanity as made in the "image of God," ancient listeners would immediately recognize royal language. In the ancient Near East, kings erected statues ("images") across their territory to represent their rule and care. Here, God places that royal dignity not in one monarch alone, but in every woman and man—calling ordinary people to steward creation with wisdom and compassion.',
        'Equally striking is how the chapter ends not on Day 6 with human achievement, but on Day 7 with Sabbath rest. By blessing and setting apart the seventh day, Scripture teaches that human worth does not come from endless productivity; life finds its true center in worship, gratitude, and resting in God’s finished goodness.',
      ],
      'adult-intermediate': [
        'A close literary reading of Genesis 1:1–2:3 uncovers deliberate sevenfold patterns: seven days of creation, seven appearances of the refrain "God saw that it was good," and structured parallelisms linking Days 1–3 (forming realms) with Days 4–6 (filling realms). This architectural symmetry echoes ancient temple-building texts, presenting the entire cosmos as God’s ordered sanctuary where heaven and earth meet.',
        'Notice also the progression from Genesis 1:1 to 1:2: the earth begins tohu wa-bohu ("formless and empty"), a wasteland devoid of structure or inhabitants. Days 1–3 solve the "formless" problem by establishing boundaries for light, waters, and dry ground; Days 4–6 solve the "empty" problem by populating sky, sea, and land. By Genesis 2:1–3, the Spirit (ruach) who hovered over the primeval deep has brought forth a habitable home ready for covenant fellowship.',
        'New Testament writers repeatedly draw on Genesis 1 to interpret the mission of Jesus. John 1:1–5 opens with "In the beginning was the Word," identifying Christ as the divine Word through whom light still shines into darkness, while 2 Corinthians 4:6 compares spiritual awakening directly to God commanding light to shine on Day 1.',
      ],
      'adult-advanced': [
        'Lexical and ANE comparative studies highlight how Genesis 1 systematically demythologizes Mesopotamian and Canaanite cosmogonies such as Enuma Elish. The Hebrew noun tehom ("deep") shares an etymological root with Akkadian Tiamat, yet in Genesis 1:2 it is stripped of personified divine combat—merely inanimate water over which God’s ruach hovers like a protective bird (cf. Deuteronomy 32:11).',
        'Equally significant is the deliberate avoidance of standard solar and lunar proper names (shemesh and yareah) in Genesis 1:14–18. Instead, the text terms them ma’or ("lamp" or "luminary"), reducing astral deities revered across Babylon and Egypt to liturgical timekeepers serving the festivals (mo’edim) of Israel’s calendar. Similarly, the verb bara ("create") takes only God as its grammatical subject throughout the Hebrew Bible.',
        'When Genesis 1:26–27 uses tselem ("image") and demut ("likeness") with plural cohortative ("Let us make"), the passage grounds both horizontal human equality and vertical royal representation. Every image-bearer exercises priestly-royal vocation within a creation destined not for escape, but for covenantal renewal (Romans 8:19–23; Revelation 21:1–5).',
      ],
    },
    historicalTimes: {
      era: 'Ancient Near Eastern Antiquity · Pentateuchal Roots (c. 1400–500 BCE)',
      paragraphs: [
        'Ancient Israelites lived at the crossroads of powerful empires—Egypt to the southwest and Assyria and Babylon to the northeast—where creation stories shaped law, worship, and social hierarchy. Kings claimed exclusive divine sonship while ordinary laborers existed to feed temple gods.',
        'Genesis 1 spoke directly into that cultural world, teaching Israel whether in the wilderness or later during Babylonian exile that the stars, rivers, and imperial kings were all created things—and that every human neighbor carried the image of the living God.',
      ],
    },
    authorshipAndGenre: {
      attribution: 'Traditionally attributed to Moses (Torah / Pentateuch); curated in Israel’s sacred canon',
      genre: 'Elevated Theological Prose / Liturgical Cosmogony',
      audience: 'Ancient Israel learning its identity as God’s covenant people',
      paragraphs: [
        'Rather than reading Genesis 1 as modern journalistic prose or Greek philosophical physics, biblical interpreters note its measured refrains ("And there was evening, and there was morning"), poetic symmetry, and liturgical cadence.',
        'Because Genesis 1 uses concise, rhythmic phrasing alongside Genesis 2’s intimate garden narrative, the Torah preserves two complementary lenses: cosmic sovereignty (Chapter 1) paired with personal relational care (Chapter 2).',
      ],
    },
    geographicalSetting: {
      region: 'The Ancient Near East & Fertile Crescent (Egypt to Mesopotamia)',
      summary:
        'Israel’s worldview stretched across the Fertile Crescent—from the Nile delta through Canaan’s hill country to the Tigris and Euphrates valley in Babylon, where rival creation myths were recited each spring.',
      visualKind: 'map-ane',
      mapCallouts: [
        {
          label: 'Canaan / Israel',
          detail: 'Highland crossroads where Israel received and preserved the Torah’s creation testimony.',
          xPercent: 28,
          yPercent: 56,
        },
        {
          label: 'Babylon & Mesopotamia',
          detail: 'Home of Enuma Elish, where exiled Israelites contrasted pagan chaos myths with Genesis 1.',
          xPercent: 69,
          yPercent: 56,
        },
        {
          label: 'Tigris & Euphrates',
          detail: 'Great river basin named alongside Eden’s rivers in Genesis 2:14.',
          xPercent: 60,
          yPercent: 42,
        },
      ],
    },
    keyTerms: [
      {
        term: 'בָּרָא',
        language: 'Hebrew',
        transliteration: 'bara',
        meaning: 'To create or bring into being; used in the Old Testament exclusively with God as subject.',
      },
      {
        term: 'רוּחַ',
        language: 'Hebrew',
        transliteration: 'ruach',
        meaning: 'Wind, breath, or Spirit; God’s animating presence hovering over the primeval waters (1:2).',
      },
      {
        term: 'צֶלֶם אֱלֹהִים',
        language: 'Hebrew',
        transliteration: 'tselem Elohim',
        meaning: 'Image of God; royal-representative dignity shared equally by male and female humanity (1:27).',
      },
    ],
    crossReferences: [
      { reference: 'Psalm 8:3–6', connection: 'Meditates on human dignity crowned with glory beneath the night sky.' },
      { reference: 'John 1:1–5', connection: 'Identifies Jesus as the eternal Word through whom all things were made.' },
      { reference: 'Colossians 1:15–17', connection: 'Calls Christ the visible image of the invisible God and sustainer of creation.' },
    ],
    secondaryDiagramKind: 'diagram-literary-structure',
    secondaryDiagramNote:
      'Genesis 1 pairs Days 1–3 (forming realms: light, sky/sea, dry land) directly with Days 4–6 (filling realms: luminaries, birds/fish, animals & humanity), climaxing in Day 7 Sabbath rest.',
    scholarlySources: [
      {
        sourceType: 'Academic Commentary',
        citation: 'Gordon J. Wenham, Genesis 1–15 (Word Biblical Commentary, Vol. 1)',
        keyInsight: 'Demonstrates the symmetrical 3+3 literary architecture and liturgical refrain framing Genesis 1 as a cosmic sanctuary.',
      },
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'John H. Walton, The Lost World of Genesis One (IVP Academic)',
        keyInsight: 'Analyzes Ancient Near Eastern functional ontology, showing how Day 7 divine rest inaugurates the cosmos as sacred temple space.',
      },
      {
        sourceType: 'Peer-Reviewed Journal',
        citation: 'J. Richard Middleton / Vetus Testamentum & JBL Studies on Tselem Elohim',
        keyInsight: 'Establishes that Ancient Near Eastern "image of god" royal ideology is democratized in Genesis 1:26–28 across all humanity.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Believe?',
      scholarlyFocus: 'Imago Dei, Ancient Near Eastern Polemic & Sabbath Rest (Gen 1:1–2:3)',
      promptText:
        'Genesis 1 democratizes royal dignity ("image of God") to every human being rather than one emperor, and ends with Sabbath rest rather than nonstop productivity. Where in daily life do you find it hardest to honor equal human worth—and how does seeing creation as God’s ordered sanctuary challenge your habits and convictions?',
    },
    rabbitTrailStarters: [
      'Would you like to explore how Genesis 1 directly challenged Babylonian creation myths like Enuma Elish?',
      'Would you like to learn more about what "Image of God" (tselem Elohim) meant to ancient Near Eastern kings and Israelites?',
      'Would you like to explore how John 1:1–5 and Colossians 1 echo Genesis 1 to describe Jesus?',
    ],
  },
  'noahs-ark': {
    storyId: 'noahs-ark',
    expandedReadingByAge: {
      teens: [
        'Genesis 6–9 is much deeper than a nursery mural of smiling giraffes on a wooden boat. The text confronts an honest moral crisis: human violence (hamas in Hebrew) had filled the earth, breaking every relational boundary God designed for flourishing.',
        'Yet even in judgment, God refuses to give up on creation. Through Noah’s faithful obedience—building an enormous vessel far from any ocean—God preserves a remnant of humanity and animals, then seals a unilateral promise never to flood the earth again, hanging His war bow in the clouds as a rainbow of peace.',
      ],
      'adult-beginner': [
        'The flood narrative (Genesis 6:9–9:17) marks the Bible’s first major covenant after Eden. God grieves not out of fickle anger, but because human cruelty has corrupted the good world He made. Rather than abandoning creation altogether, God starts a rescue mission centered on Noah and his household.',
        'Throughout the story, patience and faithfulness matter as much as the storm itself. Noah spends years constructing a massive, box-shaped barge ("ark" means chest or basket—the exact same Hebrew word later used for baby Moses’ woven basket in Exodus 2!) long before a single raindrop falls.',
        'When the waters finally subside and Noah steps onto fresh ground, God establishes an everlasting covenant not only with Noah’s family, but "with every living creature." The rainbow becomes a visible reminder that God’s commitment to preserve the world rests on His faithfulness, not human perfection.',
      ],
      'adult-intermediate': [
        'Scholars frequently highlight the mirror-like literary architecture—a chiasm—spanning Genesis 6:9 to 9:17. The narrative rises step by step (command to enter, 7 days waiting, 40 days flood, 150 days waters prevailing) to a central hinge at Genesis 8:1: "But God remembered Noah." In Hebrew, "remember" (zakar) signals decisive covenant action.',
        'From that hinge outward, each event reverses in careful order: waters recede for 150 days, wind (ruach, echoing Genesis 1:2) blows across the deep, dry ground reappears, and humanity receives a renewed creation mandate ("Be fruitful and multiply," Genesis 9:1). The flood operates as both de-creation and new creation.',
        'Equally rich is the symbolism of Genesis 9:13: the Hebrew word qeshet means both a hunter’s/warrior’s bow and a rainbow. By setting His bow in the clouds—pointed upward away from earth—God symbolically lays down arms and commits Himself to preserve the cosmic order while patience waits for redemption.',
      ],
      'adult-advanced': [
        'Comparing Genesis 6–9 with Mesopotamian flood traditions (Gilgamesh Tablet XI and Atrahasis) illuminates Scripture’s distinct theology. Whereas Akkadian gods send a deluge because noisy humans disturb their sleep and later panic like flies around sacrifices, Israel’s God judges moral corruption (hamas, "violence/oppression") and acts sovereignly with covenant mercy.',
        'The exact Hebrew term tebah ("ark") appears only in Genesis 6–9 and Exodus 2:3–5, binding the preservation of humanity through the deluge to the preservation of Moses in the Nile reeds—two deliverance vessels floated by trust when no human rescue seemed possible.',
        'Later New Testament interpretation (1 Peter 3:20–21; 2 Peter 3:5–7) reads Noah’s passage through water into a cleansed world as a typological pattern of baptism and final cosmic renewal, grounded in the unconditional Noahic covenant of common grace.',
      ],
    },
    historicalTimes: {
      era: 'Mesopotamian River Basin Traditions & Early Patriarchal Memory',
      paragraphs: [
        'Seasonal flooding along the Tigris and Euphrates rivers left deep cultural memories across ancient Mesopotamia, reflected in clay tablets unearthed at Nineveh and Nippur.',
        'Against that backdrop, Genesis reshapes flood memory around ethical accountability, monotheistic sovereignty, and a universal covenant encompassing all humanity and wildlife.',
      ],
    },
    authorshipAndGenre: {
      attribution: 'Genesis Primeval History (Genesis 1–11), Torah Tradition',
      genre: 'Chiastic Theological Narrative & Covenant Charter',
      audience: 'Israelite families reflecting on human sin, judgment, and common grace',
      paragraphs: [
        'Genesis 6–9 weaves chronological markers (days, months, and Noah’s age) into a symmetrical literary chiasm centered on Genesis 8:1 ("God remembered Noah").',
        'Recognizing this concentric structure explains why themes of entry, waiting, rising water, and exit mirror one another cleanly across chapters 7 and 8.',
      ],
    },
    geographicalSetting: {
      region: 'Mesopotamia to the Mountains of Ararat (Eastern Anatolia / Armenia)',
      summary:
        'Following the waters from Mesopotamian lowlands northward toward the Ararat highlands bridges the primeval geography of Genesis 2 with the dispersion of nations in Genesis 10–11.',
      visualKind: 'map-ane',
      mapCallouts: [
        {
          label: 'Mesopotamian Plain',
          detail: 'Lowland Tigris-Euphrates valley famous for monumental floods and cuneiform flood epics.',
          xPercent: 64,
          yPercent: 48,
        },
        {
          label: 'Northern Highlands (Ararat Region)',
          detail: 'Mountainous northern arc above Assyria where the ark came to rest (Genesis 8:4).',
          xPercent: 49,
          yPercent: 22,
        },
      ],
    },
    keyTerms: [
      {
        term: 'תֵּבָה',
        language: 'Hebrew',
        transliteration: 'tebah',
        meaning: 'Chest or vessel ("ark"); used only for Noah’s ark and baby Moses’ reed basket.',
      },
      {
        term: 'חָמָס',
        language: 'Hebrew',
        transliteration: 'hamas',
        meaning: 'Violence, bloodshed, and social cruelty—the stated moral crisis triggering the flood (6:11).',
      },
      {
        term: 'קֶשֶׁת',
        language: 'Hebrew',
        transliteration: 'qeshet',
        meaning: 'Warrior’s bow or rainbow; hung in the clouds as a pledge of peace (9:13).',
      },
    ],
    crossReferences: [
      { reference: 'Isaiah 54:9–10', connection: 'Invokes God’s oath to Noah to assure Israel of unshakable steadfast love.' },
      { reference: 'Matthew 24:37–39', connection: 'Uses Noah’s vigilance to urge readiness and faithfulness.' },
      { reference: '1 Peter 3:20–21', connection: 'Connects preservation through water with Christian baptism.' },
    ],
    secondaryDiagramKind: 'diagram-literary-structure',
    secondaryDiagramNote:
      'Genesis 6–9 forms a symmetrical chiasm: rising waters and 150 days climb directly toward the central turning point in Genesis 8:1 ("God remembered Noah"), then mirror downward toward dry land and covenant.',
    scholarlySources: [
      {
        sourceType: 'Peer-Reviewed Journal',
        citation: 'Bernhard W. Anderson, "From Analysis to Synthesis: The Interpretation of Genesis 1–11," Journal of Biblical Literature',
        keyInsight: 'Maps the concentric chiastic structure pivoting at Genesis 8:1 ("God remembered Noah") as covenant reversal.',
      },
      {
        sourceType: 'Academic Commentary',
        citation: 'Kenneth A. Mathews, Genesis 1–11:26 (New American Commentary)',
        keyInsight: 'Contrasts Genesis’s ethical judgment against human hamas (violence) with Mesopotamian Gilgamesh XI and Atrahasis.',
      },
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'R.W.L. Moberly, The Theology of the Book of Genesis (Cambridge University Press)',
        keyInsight: 'Explores how Genesis 9:8–17 grounds universal preservation ("every living creature") in divine restraint rather than human moral perfection.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Think?',
      scholarlyFocus: 'Judgment Against Hamas, Divine Remembrance & Unconditional Covenant (Gen 6–9)',
      promptText:
        'Genesis 9:13 depicts God hanging His war bow in the clouds even though human hearts remain flawed (Gen 8:21), establishing a covenant with every living creature. How do you hold God’s seriousness about violence (hamas) together with His patient common grace and commitment to preserve creation?',
    },
    rabbitTrailStarters: [
      'Would you like to explore the Hebrew word tebah—and why only Noah’s ark and Moses’ reed basket share that exact word?',
      'Would you like to learn more about how Genesis 6–9 differs morally and theologically from the Mesopotamian Gilgamesh flood tablet?',
      'Would you like to explore the warrior’s bow (qeshet) symbolism in Genesis 9:13 and Ezekiel 1:28?',
    ],
  },
  'david-shepherd': {
    storyId: 'david-shepherd',
    expandedReadingByAge: {
      teens: [
        'We often hear David and Goliath framed as an underdog pep talk—"believe in yourself and beat your giants." Read 1 Samuel 17 closely, and you’ll see something far stronger: David isn’t confident in his own grit; he is furious that Goliath mocks the living God while Israel’s trained army trembles in fear.',
        'When Saul tries to dress David in royal bronze armor, David takes it off—not because armor is bad, but because borrowed strength can’t replace genuine trust built in quiet places. As a shepherd defending lambs from lions and bears when nobody was watching, David learned that God shows up before any spotlight ever does.',
      ],
      'adult-beginner': [
        'First Samuel 17 takes place during a tense standoff between Israel and the Philistines in the Valley of Elah, roughly 15 miles southwest of Bethlehem. For forty days, Israel’s soldiers—including King Saul, who stood head and shoulders taller than everyone else—watched from the ridge while Goliath challenged them to single combat.',
        'David arrives simply bringing roasted grain and bread to his older brothers. Shocked by the paralysis in the camp, David volunteers to face Goliath, refusing Saul’s heavy armor in favor of a shepherd’s staff and sling. Ancient slingers were not playing with toys—skilled slingers could hurl smooth river stones at deadly speed with pinpoint accuracy.',
        'Yet David makes clear in 1 Samuel 17:45–47 that his real confidence rests in God’s name, not his sling: "that all the earth may know that there is a God in Israel." The same shepherd who wrote Psalm 23 ("Even though I walk through the valley of the shadow of death, I will fear no evil") lived out that trust in real life.',
      ],
      'adult-intermediate': [
        'First Samuel 17 functions as a hinge in Israel’s monarchy narrative, contrasting Saul’s outward kingly stature (1 Samuel 9:2; 16:7) with David’s inward faith. Ironically, Saul—the tall king who should have fought the Philistine giant—offers David his own royal tunic and bronze helmet, symbolically passing the kingship to the shepherd boy before the battle even starts.',
        'Archaeology in the Shephelah (Judean foothills) confirms why the Valley of Elah was a strategic choke point: whoever controlled this east-west corridor controlled access from Philistine coastal cities like Gath up into the Judean hill country toward Bethlehem and Jerusalem.',
        'Reading 1 Samuel 17 alongside Psalm 23 deepens both passages. Shepherd imagery across the Ancient Near East signified kingship: true kingship in Israel is not coercive domination (like Goliath’s bronze spearhead), but sacrificial protection grounded in trusting the LORD as Israel’s true Shepherd.',
      ],
      'adult-advanced': [
        'Text-critical and literary analysis of 1 Samuel 17–18 notes intriguing differences between the shorter Septuagint (LXX, Codex Vaticanus) and the longer Masoretic Text (MT), particularly around Goliath’s height ("four cubits and a span" ~6’9" in LXX and 4QSama vs. "six cubits and a span" ~9’9" in MT) and the editorial weaving of David’s court introductions.',
        'Far from undermining the theological coherence, the canonical MT narrative highlights representative combat (monomachy), akin to Homeric champion duels. Goliath stands clad in scale armor (shiryon qasqassim, literally "scales" like a serpent/dragon) and cursed in the name of his gods, evoking spiritual warfare themes from Genesis 3:15.',
        'When David declares, "The battle is the LORD’s" (17:47), he anticipates Israel’s messianic ideal: deliverance achieved not by sword or spear (cf. Zechariah 4:6), prefiguring the Good Shepherd who defeats sin and death through apparent weakness.',
      ],
    },
    historicalTimes: {
      era: 'Early Israelite Monarchy · Iron Age I–II (c. 1020–1000 BCE)',
      paragraphs: [
        'During the late eleventh century BCE, Philistine city-states on the coastal plain possessed superior iron weaponry and chariot access, pushing inland up the valleys toward Israel’s highland villages.',
        'Shepherds like David from Bethlehem spent months moving flocks across limestone hills and steep ravines, developing rugged courage, sling precision, and deep devotional habits later echoed in the Psalms.',
      ],
    },
    authorshipAndGenre: {
      attribution: 'Deuteronomistic History (1–2 Samuel); Psalms traditionally associated with David',
      genre: 'Royal Historical Narrative & Covenant Lyric Poetry (Psalm 23)',
      audience: 'Israel reflecting on faithful kingship after Saul and during/after exile',
      paragraphs: [
        'First Samuel contrasts human criteria for leadership (height, bronze armor, political prestige) with God’s evaluation of the heart (1 Samuel 16:7).',
        'Pairing narrative history (1 Samuel 17) with devotional liturgy (Psalm 23) lets readers see how private trust in the pasture fuels public courage in the valley.',
      ],
    },
    geographicalSetting: {
      region: 'Judean Shephelah (Valley of Elah) & Bethlehem Highlands',
      summary:
        'Only about 15 miles separate David’s hometown of Bethlehem from the Valley of Elah, where Israelite ridges faced Philistine forces advancing inland from Gath.',
      visualKind: 'map-galilee',
      mapCallouts: [
        {
          label: 'Bethlehem & Judean Hills',
          detail: 'David’s shepherd home in the limestone hills south of Jerusalem.',
          xPercent: 43,
          yPercent: 78,
        },
        {
          label: 'Shephelah Foothills',
          detail: 'Strategic valleys west of Judea guarding highland routes from Philistine coastal plains.',
          xPercent: 34,
          yPercent: 72,
        },
      ],
    },
    keyTerms: [
      {
        term: 'רֹעֶה',
        language: 'Hebrew',
        transliteration: 'ro’eh',
        meaning: 'Shepherd, feeder, or caretaker; a royal metaphor for God’s tender guidance in Psalm 23:1.',
      },
      {
        term: 'צְבָאוֹת',
        language: 'Hebrew',
        transliteration: 'Tseva’ot',
        meaning: 'Hosts/armies ("LORD of hosts" in 17:45)—declaring God commands heavenly and earthly forces.',
      },
      {
        term: 'צַלְמָוֶת',
        language: 'Hebrew',
        transliteration: 'tsalmaweth',
        meaning: 'Deep darkness or shadow of death (Psalm 23:4), evocative of dark desert ravines.',
      },
    ],
    crossReferences: [
      { reference: '1 Samuel 16:7', connection: 'Sets the thesis: "The LORD looks on the heart," not outward appearance.' },
      { reference: 'Psalm 27:1–3', connection: 'David’s confidence when armies encamp against him.' },
      { reference: 'John 10:11–14', connection: 'Jesus claims the Shepherd mantle promised through David’s line.' },
    ],
    secondaryDiagramKind: 'diagram-covenant-timeline',
    secondaryDiagramNote:
      'Placed in the Era of the Kingdom of David (c. 1000 BCE), David’s victory establishes faithful shepherd-kingship in Israel’s covenant timeline leading forward to the Messiah.',
    scholarlySources: [
      {
        sourceType: 'Academic Commentary',
        citation: 'David Toshio Tsumura, The First Book of Samuel (NICOT, Eerdmans)',
        keyInsight: 'Examines Iron Age Shephelah topography, sling ballistics, and the theological contrast between Saul’s stature and David’s faith.',
      },
      {
        sourceType: 'Peer-Reviewed Journal',
        citation: 'Emanuel Tov / Dead Sea Scrolls Studies on 4QSam^a and LXX vs. MT 1 Samuel 17',
        keyInsight: 'Documents the textual relationship between the shorter Qumran/Septuagint tradition and the canonical Masoretic narrative.',
      },
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'Robert Alter, The David Story: A Translation with Commentary (Norton)',
        keyInsight: 'Illuminates Hebrew narrative artistry—how David’s refusal of Saul’s royal armor signals the transfer of Israel’s kingship.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Think?',
      scholarlyFocus: 'Rejection of Borrowed Armor & Theology of Heart vs. Appearance (1 Sam 16–17; Ps 23)',
      promptText:
        'David takes off Saul’s bronze armor because he had not tested it, stepping forward with conviction shaped in private obedience while the LORD looks on the heart (1 Sam 16:7). Where might you be leaning on borrowed status or external approval instead of quiet faithfulness, and what does true courage look like when odds feel stacked against you?',
    },
    rabbitTrailStarters: [
      'Would you like to explore the strategic geography of the Valley of Elah in the Judean Shephelah?',
      'Would you like to learn more about Dead Sea Scrolls (4QSam^a) and Septuagint manuscript nuances in 1 Samuel 17?',
      'Would you like to explore how ancient Near Eastern "shepherd-king" imagery links David, Psalm 23, and Jesus?',
    ],
  },
  'daniel-lions': {
    storyId: 'daniel-lions',
    expandedReadingByAge: {
      teens: [
        'Daniel 6 isn’t just about surviving hungry lions—it’s about how faith handles peer pressure, career risk, and unfair laws when you’re far from home. By Chapter 6, Daniel isn’t a teenager anymore; he is an elderly statesman in his 80s who has outlasted the Babylonian Empire and now serves under Medo-Persian rulers.',
        'Notice what Daniel’s jealous coworkers admit in 6:4–5: they search his entire government record for corruption and can’t find a single flaw. The only way to trap him is to make prayer illegal. And notice Daniel’s response—he doesn’t pick a fight on social media or quietly hide his devotion; he walks upstairs, opens his windows toward Jerusalem as he has done three times every day for decades, and keeps praying.',
      ],
      'adult-beginner': [
        'The Book of Daniel begins when young Judean nobles are deported from Jerusalem to Babylon around 605 BCE. By Chapter 6, Babylon has fallen to the Medes and Persians (539 BCE), yet Daniel’s integrity and wisdom have earned him top administrative responsibility under King Darius.',
        'When rival officials engineer a thirty-day law banning prayer to anyone except the king, Daniel faces an unmistakable choice between conscience and survival. Rather than changing his lifelong habit out of fear or staging a noisy spectacle, Daniel quietly continues his daily rhythm of thanksgiving and prayer facing Jerusalem.',
        'Even the king regrets his rash decree and spends a sleepless night fasting. At dawn, Daniel emerges unharmed—not because believers never suffer, but because God’s sovereign faithfulness outlasts every earthly empire.',
      ],
      'adult-intermediate': [
        'Chapters 2 through 7 of Daniel are actually written in Aramaic—the diplomatic trade language of the ancient empires—rather than Hebrew. Within that Aramaic section, Chapters 3 (the fiery furnace) and 6 (the lions’ den) form matching bookends demonstrating how faithful exiles live with wisdom, civic diligence, and unyielding loyalty to God.',
        'Notice Daniel’s posture in 6:10: kneeling toward Jerusalem echoes Solomon’s temple dedication prayer in 1 Kings 8:46–50, which explicitly anticipates Israelites praying toward Jerusalem from foreign captivity. Daniel’s daily devotion anchors his exilic life in covenant promise even when Jerusalem’s temple lay in ruins.',
        'King Darius’s final decree (6:25–27) mirrors earlier royal confessions (2:47; 4:34–37), proclaiming to "all peoples, nations, and languages" that the God of Daniel is living, enduring, and rules an indestructible kingdom.',
      ],
      'adult-advanced': [
        'Literarily, the Aramaic core of Daniel (2:4b–7:28) exhibits a prominent concentric symmetry: Chapters 2 and 7 reveal four successive kingdoms culminating in God’s eternal reign; Chapters 3 and 6 portray faithful witness under imperial death-decrees; Chapters 4 and 5 humble royal pride before divine sovereignty.',
        'In 6:10, Daniel’s threefold daily prayer ("gave thanks before his God, as he had done previously") reflects early exilic synagogue/liturgical discipline (cf. Psalm 55:17). The Hebrew/Aramaic phrasing underscores habitual perseverance rather than reactive defiance.',
        'Interestingly, Daniel’s deliverance is framed with seal imagery (6:17: the king sealed the stone with his signet ring) and dawn resurrection-like vindication ("no kind of harm was found on him, because he had trusted in his God," 6:23)—details early Christian interpreters saw echoed at Christ’s sealed tomb.',
      ],
    },
    historicalTimes: {
      era: 'Babylonian Exile & Early Persian Transition (c. 605–539 BCE)',
      paragraphs: [
        'Following Nebuchadnezzar’s campaigns against Judah, educated captives were relocated to Babylon’s imperial capital near the Euphrates River, facing intense cultural assimilation.',
        'When Cyrus and Medo-Persian forces took Babylon in 539 BCE, Persian satrapies reorganized governance across 120 provinces—creating the political backdrop of bureaucratic rivalry described in Daniel 6.',
      ],
    },
    authorshipAndGenre: {
      attribution: 'Book of Daniel (Bilingual: Hebrew 1:1–2:4a, 8–12; Aramaic 2:4b–7:28)',
      genre: 'Exilic Court Narrative & Wisdom Testimony',
      audience: 'Diaspora communities navigating fidelity under foreign empires',
      paragraphs: [
        'Writing chapters 2–7 in imperial Aramaic signaled that Israel’s message spoke not only inside Judea, but across the international stage of Babylon and Persia.',
        'Daniel’s quiet consistency reminds readers that lifelong daily faithfulness precedes crisis endurance.',
      ],
    },
    geographicalSetting: {
      region: 'Babylon & Mesopotamian Imperial Capitals (Susa / Babylon)',
      summary:
        'Deported nearly 900 miles east from Jerusalem to Babylon’s river plain, Daniel prayed facing southwest toward the distant homeland of Judah.',
      visualKind: 'map-ane',
      mapCallouts: [
        {
          label: 'Babylon',
          detail: 'Imperial capital on the Euphrates where Judean exiles served in royal courts.',
          xPercent: 68,
          yPercent: 52,
        },
        {
          label: 'Jerusalem (Toward Home)',
          detail: 'Direction Daniel faced three times daily in prayer, recalling Solomon’s prayer in 1 Kings 8.',
          xPercent: 28,
          yPercent: 58,
        },
        {
          label: 'Susa / Elam (Persia)',
          detail: 'Eastern administrative center referenced later in Daniel 8:2 under Persian rule.',
          xPercent: 85,
          yPercent: 53,
        },
      ],
    },
    keyTerms: [
      {
        term: 'דְּתָא',
        language: 'Aramaic',
        transliteration: 'datha',
        meaning: 'Law or irreversible decree; contrasting rigid human edicts with the living God’s rule.',
      },
      {
        term: 'הֵימִן',
        language: 'Aramaic',
        transliteration: 'hemin',
        meaning: 'Trusted / believed steadfastly (Daniel 6:23)—the stated reason Daniel was delivered.',
      },
      {
        term: 'בְּרֵךְ',
        language: 'Aramaic',
        transliteration: 'berek',
        meaning: 'To kneel in reverence and thanksgiving (6:10).',
      },
    ],
    crossReferences: [
      { reference: '1 Kings 8:46–50', connection: 'Solomon’s promise when exiles pray toward Jerusalem.' },
      { reference: 'Psalm 55:17', connection: 'Evening, morning, and noon prayer rhythm.' },
      { reference: 'Hebrews 11:33', connection: 'Lists "shut the mouths of lions" among the victories of faith.' },
    ],
    secondaryDiagramKind: 'diagram-literary-structure',
    secondaryDiagramNote:
      'Daniel 2–7 forms an Aramaic chiasm: Chapters 2 & 7 reveal God’s eternal kingdom, Chapters 3 & 6 test exilic faithfulness (furnace & lions), and Chapters 4 & 5 humble proud emperors.',
    scholarlySources: [
      {
        sourceType: 'Academic Commentary',
        citation: 'John J. Collins, Daniel: A Commentary on the Book of Daniel (Hermeneia)',
        keyInsight: 'Analyzes Daniel 2–7’s bilingual Aramaic chiastic framework and Second Temple diaspora court-contest genre.',
      },
      {
        sourceType: 'Academic Commentary',
        citation: 'Carol A. Newsom, Daniel: A Commentary (Old Testament Library)',
        keyInsight: 'Explores how daily liturgical discipline and civic integrity construct moral resilience inside pluralistic empires.',
      },
      {
        sourceType: 'Peer-Reviewed Journal',
        citation: 'Vetus Testamentum & Bulletin for Biblical Research Studies on Daniel 6',
        keyInsight: 'Traces the intertextual link between Daniel 6:10 (praying toward Jerusalem) and Solomon’s exilic prayer in 1 Kings 8:46–50.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Believe?',
      scholarlyFocus: 'Civic Excellence, Conscience & Habitual Prayer Under Pressure (Dan 6)',
      promptText:
        'Daniel served a foreign empire with zero corruption (6:4) and prayed "as he had done previously" even after a royal ban passed. Where do you draw the line between faithful civic participation and compromised conscience—and what daily habits currently form your convictions before crisis hits?',
    },
    rabbitTrailStarters: [
      'Would you like to explore why Daniel 2:4b–7:28 was written in imperial Aramaic rather than Hebrew?',
      'Would you like to learn more about how praying toward Jerusalem connects Daniel 6:10 to Solomon’s temple prayer in 1 Kings 8?',
      'Would you like to explore the concentric mirror structure linking Daniel 3 (fiery furnace) and Daniel 6 (lions’ den)?',
    ],
  },
  'good-shepherd': {
    storyId: 'good-shepherd',
    expandedReadingByAge: {
      teens: [
        'In first-century Judea, shepherds didn’t wear spotless robes or hold golden staffs—they slept outdoors in rocky hills, smelled like sheep, and fought off wolves and thieves. Religious elites sometimes looked down on shepherds as rough outsiders, which makes it all the more shocking when Jesus claims that exact title for Himself.',
        'Notice the emotional shockwave of Luke 15:1–7: critics complain that Jesus actually eats with "tax collectors and sinners." In response, Jesus tells a story about leaving 99 safe sheep to track down one lost lamb—and throwing a party when it’s found. God isn’t annoyed by your struggle; He comes looking for you with joy.',
      ],
      'adult-beginner': [
        'Combining Luke 15:1–7 and John 10:11–14 reveals one of the Bible’s warmest portraits of Jesus. In Luke 15, religious leaders criticize Jesus for welcoming moral outsiders. Jesus answers with the Parable of the Lost Sheep: what shepherd wouldn’t leave the ninety-nine in open pasture to rescue one missing sheep—and carry it home on his shoulders?',
        'In John 10, Jesus expands that imagery during the winter Feast of Dedication in Jerusalem. Unlike a hired worker who runs away when danger approaches because the sheep aren’t his, the Good Shepherd stays and willingly lays down His life for the flock.',
        'Most movingly, Jesus highlights personal recognition: "I know my own and my own know me." Faith is not merely learning distant information about God; it is knowing the voice of a Shepherd who loves each person by name.',
      ],
      'adult-intermediate': [
        'To hear John 10 and Luke 15 through first-century Jewish ears, readers must read Ezekiel 34 right behind them. Through Ezekiel, God rebuked Israel’s corrupt leaders as "shepherds who feed themselves" instead of caring for the weak and lost—and promised, "I myself will search for my sheep and seek them out" (Ezekiel 34:11).',
        'When Jesus tells the Parable of the Lost Sheep in Luke 15 and declares "I am the good shepherd" (ego eimi ho poimen ho kalos) in John 10:11, He is stepping directly into Ezekiel 34’s divine promise. He is the promised Shepherd-King of David’s line who gathers, heals, and rescues the scattered flock.',
        'Notice also the cultural detail of the sheepfold in John 10: multiple families often penned flocks together overnight inside a stone enclosure guarded by a single gatekeeper. At dawn, each shepherd called his own distinct vocal call, and only his sheep separated out and followed his voice.',
      ],
      'adult-advanced': [
        'In John 10:11, the Greek adjective describing Jesus is not merely agathos (morally good) but kalos—connoting noble, model, authentic, and winsomely faithful. Repeatedly contrasting Himself with the misthotos ("hired hand" who flees), Jesus underscores voluntary self-giving: "No one takes [my life] from me, but I lay it down of my own accord" (10:18).',
        'Moreover, Jesus extends the flock beyond Israel’s immediate boundary: "I have other sheep that are not of this fold. I must bring them also... So there will be one flock, one shepherd" (10:16)—echoing Ezekiel 37:24 and anticipating the Gentile mission in John 12 and Acts.',
        'Meanwhile, Luke’s triad in Chapter 15 (lost sheep, lost coin, lost sons) moves numerically from 1-in-100 to 1-in-10 to 1-in-2, escalating the urgency of divine seeking and transforming Pharisee grumbling ("this man receives sinners") into heavenly joy over repentance.',
      ],
    },
    historicalTimes: {
      era: 'First-Century Judea & Galilee under Roman Rule (c. 28–30 CE)',
      paragraphs: [
        'Pastoral herding remained vital across Judea’s limestone wilderness and Galilee’s uplands, supplying wool, dairy, and temple offerings while exposing shepherds to rugged terrain and predators.',
        'Against social tensions between strict religious separatists and ordinary working people ("sinners" and tax collectors), Jesus reclaimed Israel’s prophetic Shepherd promise.',
      ],
    },
    authorshipAndGenre: {
      attribution: 'Gospels of Luke (traditionally companion of Paul) & John (the Beloved Disciple)',
      genre: 'Synoptic Parable (Luke 15) & Johannine "I Am" Discourse (John 10)',
      audience: 'Mixed Jewish and Gentile believers in the early Mediterranean churches',
      paragraphs: [
        'Luke preserves Jesus’ vivid storytelling responding to table-fellowship controversies in Judea/Perea.',
        'John pairs historical setting (Feast of Dedication in Solomon’s Colonnade, John 10:22–23) with rich theological "I am" disclosures.',
      ],
    },
    geographicalSetting: {
      region: 'Judean Wilderness Hills & Jerusalem Temple Porticoes',
      summary:
        'Jesus spoke the John 10 shepherd discourse in Jerusalem’s Temple courts (Solomon’s Colonnade) while Luke 15 unfolds along Jesus’ journey toward Jerusalem.',
      visualKind: 'map-galilee',
      mapCallouts: [
        {
          label: 'Jerusalem & Temple',
          detail: 'Setting of John 10:22–23 during the winter Feast of Dedication (Hanukkah).',
          xPercent: 43,
          yPercent: 72,
        },
        {
          label: 'Judean & Perean Roads',
          detail: 'Journey route through steep wilderness hills where shepherds searched rocky ravines.',
          xPercent: 52,
          yPercent: 66,
        },
      ],
    },
    keyTerms: [
      {
        term: 'ποιμὴν ὁ καλός',
        language: 'Greek',
        transliteration: 'poimen ho kalos',
        meaning: 'The noble/authentic Good Shepherd (John 10:11)—faithful unto death.',
      },
      {
        term: 'μισθωτός',
        language: 'Greek',
        transliteration: 'misthotos',
        meaning: 'Hired hand working only for wages, contrasted with the Shepherd who owns and loves the flock.',
      },
      {
        term: 'μετάνοια',
        language: 'Greek',
        transliteration: 'metanoia',
        meaning: 'Repentance—a joyful change of heart and direction celebrated in heaven (Luke 15:7).',
      },
    ],
    crossReferences: [
      { reference: 'Ezekiel 34:11–16', connection: 'God’s promise to personally seek and rescue His scattered sheep.' },
      { reference: 'Psalm 23:1–4', connection: 'The classic prayer of trusting the LORD as Shepherd.' },
      { reference: '1 Peter 5:4', connection: 'Calls Jesus the "Chief Shepherd" guiding church leaders.' },
    ],
    secondaryDiagramKind: 'diagram-covenant-timeline',
    secondaryDiagramNote:
      'Tracing the Shepherd thread from David’s pastures (c. 1000 BCE) through Ezekiel’s promise (6th century BCE) to Jesus in 1st-century Judea fulfills Israel’s covenant hope.',
    scholarlySources: [
      {
        sourceType: 'Academic Commentary',
        citation: 'Craig S. Keener, The Gospel of John: A Commentary (Baker Academic)',
        keyInsight: 'Documents 1st-century Judean pastoral practices, Ezekiel 34’s background, and the civic setting of Solomon’s Colonnade in John 10.',
      },
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'Kenneth E. Bailey, Jesus Through Middle Eastern Eyes (IVP Academic)',
        keyInsight: 'Illuminates Luke 15’s joyful restoration motif and the costly burden of carrying an exhausted sheep home.',
      },
      {
        sourceType: 'Peer-Reviewed Journal',
        citation: 'Richard Bauckham / New Testament Studies on Johannine "I Am" Christology',
        keyInsight: 'Shows how John 10:11–18 identifies Jesus directly with YHWH’s own self-seeking promise in Ezekiel 34:11–16.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'How would you Feel?',
      scholarlyFocus: 'Seeking the Outsider & Voluntary Self-Giving vs. Hired Convenience (Luke 15; John 10)',
      promptText:
        'In Luke 15, religious insiders resented whom Jesus welcomed at the table, while John 10 contrasts a loving Shepherd with a hired hand who flees danger. If you had been listening in Solomon’s Colonnade or at that meal, how would you have felt toward Jesus’ boundary-crossing welcome—and which impulse tempts you more today, critical distance or hurried convenience?',
    },
    rabbitTrailStarters: [
      'Would you like to explore how Ezekiel 34’s rebuke of Israel’s corrupt leaders sets up John 10’s "I am the good shepherd"?',
      'Would you like to learn more about 1st-century Judean stone sheepfolds and how shepherds separated flocks by voice?',
      'Would you like to explore why Jesus mentions "other sheep that are not of this fold" in John 10:16?',
    ],
  },
  'calms-storm': {
    storyId: 'calms-storm',
    expandedReadingByAge: {
      teens: [
        'Mark 4:35–41 feels intensely cinematic: night falls, cold waves crash over the gunwales of a 27-foot fishing boat, seasoned Galilean fishermen are screaming in panic—and Jesus is asleep on a cushion in the stern.',
        'Notice what happens next: the storm dies instantly at two short words ("Peace! Be still!"), yet the disciples aren’t suddenly calm. Mark says they were "filled with great fear" and whispered, "Who then is this, that even the wind and the sea obey him?" Sometimes the scariest thing isn’t the storm outside the boat—it’s realizing how huge Jesus actually is inside the boat.',
      ],
      'adult-beginner': [
        'The Sea of Galilee sits nearly 700 feet below sea level, ringed by steep hills and gorges. Cool Mediterranean air funneling down those valleys regularly collides with warm lake air, turning calm water into violent squalls within minutes—something veteran fishermen like Peter, Andrew, James, and John knew all too well.',
        'After a full day of teaching crowds from a boat, an exhausted Jesus rests on the stern cushion as the squall hits. When the disciples wake Him shouting, "Teacher, do you not care that we are perishing?", Jesus rises, rebukes the wind and waves, and brings immediate stillness.',
        'Rather than scolding them harshly for feeling afraid, Jesus gently asks, "Why are you so afraid? Have you still no faith?" His presence in the boat does not guarantee zero storms, but it guarantees that no storm has the final word over those who belong to Him.',
      ],
      'adult-intermediate': [
        'Mark places this crossing right after Jesus’ Kingdom parables (Mark 4:1–34). Throughout the Old Testament, only God commands the raging sea (Psalm 89:9; Psalm 107:23–30; Isaiah 51:9–10). Look especially at Psalm 107:28–29: sailors cry out in terror during a storm, and the LORD "made the storm be still, and the waves of the sea were hushed."',
        'Mark’s first readers immediately heard those Psalms echoing when Jesus stood up and rebuked the wind. Even the verb "rebuked" (epetimesen) and "Be muzzled!" (pephimoso) match the exact authoritative language Jesus used in Mark 1:25 when silencing an unclean spirit.',
        'Notice too the subtle contrast with Jonah 1: Jonah slept below deck running away from God’s mission while sailors feared; Jesus sleeps at peace inside God’s mission, then commands the sea Himself, revealing divine authority in human flesh.',
      ],
      'adult-advanced': [
        'Mark’s Greek wording—megale lailaps anemou ("a great windstorm") followed by galene megale ("a great calm") and ephobethesan phobon megan ("they feared a great fear," literally cognate accusative)—creates a deliberate threefold megas ("great") crescendo moving from natural chaos to supernatural stillness to reverent awe.',
        'In Second Temple Jewish cosmology, the sea (thalassa) functioned as a potent emblem of chaotic rebellion against God’s order (Job 38:8–11; Daniel 7:2–3). By exercising sovereign dominion over the waves without invoking an external prayer, Jesus displays the unique prerogative of YHWH (cf. Psalm 65:7; 89:9).',
        'Furthermore, Mark’s narrative leaves the disciples’ Christological question—"Who then is this?" (4:41)—hanging open for the reader, preparing the way for Peter’s confession (8:29) and the Roman centurion’s declaration at the cross (15:39).',
      ],
    },
    historicalTimes: {
      era: 'Galilean Ministry · c. 28–29 CE',
      paragraphs: [
        'Archaeologists excavated a well-preserved 1st-century wooden fishing boat from the mud of the Sea of Galilee in 1986 (the "Galilee Boat"), measuring roughly 27 feet long by 7.5 feet wide—matching the exact vessel Jesus and twelve disciples would have sailed.',
        'Because the Sea of Galilee lies in a deep Jordan Rift Valley basin bordered by the Golan Heights, sudden katabatic winds still stir dangerous 6-to-10-foot waves on short notice.',
      ],
    },
    authorshipAndGenre: {
      attribution: 'Gospel of Mark (earliest Gospel; tradition links John Mark with Peter’s eyewitness testimony)',
      genre: 'Nature Miracle & Christological Epiphany Narrative',
      audience: 'Early Christians—including believers in Rome facing pressure and persecution',
      paragraphs: [
        'Mark writes brisk, vivid eyewitness scenes ("cushion in the stern," "other boats were with him") that invite readers right into the storm.',
        'Reading Mark 4 alongside Psalm 107:23–30 reveals how Mark shapes historical memory to answer Jesus’ identity.',
      ],
    },
    geographicalSetting: {
      region: 'Sea of Galilee (Capernaum to the Eastern Shore / Gerasenes)',
      summary:
        'Crossing from the bustling fishing villages on the northwestern shore (Capernaum, Magdala) toward the Gentile hills east of the lake.',
      visualKind: 'map-galilee',
      mapCallouts: [
        {
          label: 'Capernaum & NW Shore',
          detail: 'Home base of Jesus’ Galilean teaching and the fishermen disciples.',
          xPercent: 56,
          yPercent: 20,
        },
        {
          label: 'Sea of Galilee (Lake Gennesaret)',
          detail: '700 ft below sea level; steep eastern cliffs trigger sudden violent windstorms.',
          xPercent: 58,
          yPercent: 24,
        },
        {
          label: 'Eastern Decapolis Shore',
          detail: 'Gentile shoreline across the lake where Jesus landed after calming the storm.',
          xPercent: 62,
          yPercent: 27,
        },
      ],
    },
    keyTerms: [
      {
        term: 'πεφίμωσο',
        language: 'Greek',
        transliteration: 'pephimoso',
        meaning: '"Be still / be muzzled!" (4:39)—an authoritative command to silence chaotic force.',
      },
      {
        term: 'γαλήνη',
        language: 'Greek',
        transliteration: 'galene',
        meaning: 'Mirror-like glassy calm after storm winds cease completely (4:39).',
      },
      {
        term: 'δειλοί',
        language: 'Greek',
        transliteration: 'deiloi',
        meaning: 'Timid or panic-stricken (4:40), contrasted with reverent awe (phobos) after seeing Jesus’ power.',
      },
    ],
    crossReferences: [
      { reference: 'Psalm 107:23–30', connection: 'Sailors cry out in a storm and the LORD stills the waves.' },
      { reference: 'Jonah 1:4–16', connection: 'A contrasting prophet asleep in a storm—yet Jesus is greater than Jonah.' },
      { reference: 'Psalm 56:3', connection: '"When I am afraid, I put my trust in you."' },
    ],
    secondaryDiagramKind: 'diagram-literary-structure',
    secondaryDiagramNote:
      'Mark 4:35–41 moves through three rising "great" moments: a great windstorm → a great calm → a great awe asking "Who then is this?"',
    scholarlySources: [
      {
        sourceType: 'Academic Commentary',
        citation: 'R.T. France, The Gospel of Mark (NIGTC, Eerdmans)',
        keyInsight: 'Analyzes Mark’s threefold megas crescendo and the Septuagint echoes of Psalm 107:23–30 in Jesus’ rebuke of wind and sea.',
      },
      {
        sourceType: 'Academic Commentary',
        citation: 'Joel Marcus, Mark 1–8 (Anchor Yale Bible Commentary)',
        keyInsight: 'Details Second Temple Jewish cosmology where mastery over chaotic waters signifies God’s exclusive cosmic sovereignty.',
      },
      {
        sourceType: 'Peer-Reviewed Journal',
        citation: 'Shelley Wachsmann, "The Sea of Galilee Boat," Biblical Archaeology Review / Israel Exploration Journal',
        keyInsight: 'Presents archaeological evidence from the 1986 Ginosar 1st-century hull matching Mark 4’s crew capacity and stern deck.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'How would you Feel?',
      scholarlyFocus: 'Fear vs. Reverent Awe & Christological Identity in Chaos (Mark 4:35–41)',
      promptText:
        'Even after the waves went completely glassy, Mark notes the disciples were "filled with great fear" and asked, "Who then is this?" How would you feel sitting in that soaked boat—and what happens inside your trust when God seems asleep during an ongoing storm in your own life?',
    },
    rabbitTrailStarters: [
      'Would you like to explore the 1986 archaeological discovery of the 1st-century Sea of Galilee fishing boat?',
      'Would you like to learn more about how Mark 4:35–41 echoes Psalm 107:23–30 and contrasts with Jonah 1?',
      'Would you like to explore why the Sea of Galilee sits 700 feet below sea level and triggers sudden violent squalls?',
    ],
  },
  'good-samaritan': {
    storyId: 'good-samaritan',
    expandedReadingByAge: {
      teens: [
        'Today "Good Samaritan" sounds like a polite word for someone who holds the door open or helps change a flat tire. To Jesus’ original listeners, those two words sounded like an impossible contradiction—almost a deliberate shock.',
        'Jews and Samaritans carried centuries of bitter religious, political, and ethnic hostility. Yet when a legal scholar asks "Who is my neighbor?"—hoping to draw a neat boundary around who he has to care about—Jesus makes the despised outsider the hero who bandages wounds, pays innkeeper bills, and crosses every social line.',
      ],
      'adult-beginner': [
        'In Luke 10:25–37, a lawyer expert in Israel’s Scripture tests Jesus by asking how to inherit eternal life. Jesus turns the question back to the scholar’s own Bible, and the scholar accurately summarizes the two greatest commands: love God wholeheartedly (Deuteronomy 6:5) and love your neighbor as yourself (Leviticus 19:18).',
        'Trying to narrow his obligation, the scholar asks, "And who is my neighbor?" Jesus responds with a gritty story set on the real 17-mile descent from Jerusalem (2,500 feet above sea level) down to Jericho (800 feet below sea level)—a winding desert canyon famous for robbers and ambush caves.',
        'Both a priest and a Levite pass by on the opposite side, leaving the beaten traveler bleeding. Then a Samaritan—someone despised by Judean religious insiders—stops, pours soothing oil and antiseptic wine on his wounds, lifts him onto his own animal, and pays two silver denarii (about two days’ wages, enough for weeks of lodging) with an open promise to cover any extra expenses.',
      ],
      'adult-intermediate': [
        'Look closely at how Jesus subtly flips the lawyer’s question between verse 29 and verse 36. The lawyer asked, "Who is my neighbor?" (looking for a rule dividing worthy neighbors from outsiders). At the end of the parable, Jesus asks, "Which of these three proved to be a neighbor to the man who fell among the robbers?" Love doesn’t ask who deserves my help; love becomes a neighbor to whoever lies bleeding in front of me.',
        'Historical context illuminates the priest and Levite’s hesitation without excusing it. Under Torah purity laws (Leviticus 21; Numbers 19), touching a corpse rendered a priest ritually unclean for seven days, interrupting temple duty or tithe distributions in Jericho. They placed ceremonial caution above mercy—violating Hosea 6:6 ("I desire steadfast love and not sacrifice").',
        'Even more pointedly, the priest, Levite, and Samaritan evoke a traditional threefold Jewish category—priests, Levites, and ordinary Israelites. Expecting an ordinary lay Israelite to step up third, Jesus’ audience instead hears "a Samaritan," shattering ethnic prejudice with radical kingdom hospitality.',
      ],
      'adult-advanced': [
        'Luke situates this parable at the opening of his central Travel Narrative (Luke 9:51–19:27), immediately following the Samaritan village’s rejection of Jesus in 9:52–56—where James and John had asked to call down fire from heaven! Against that backdrop, making a Samaritan the exemplar of Leviticus 19:18 ("neighbor-love") is profoundly ironic and self-corrective.',
        'The medical and economic details underscore extravagant solidarity: pouring olive oil (elaion) and wine (oinos) reflects standard Greco-Roman wound treatment (soothing + alcohol disinfectant), while two denarii (equivalent to ~24 days of basic inn subsistence at 1/12 denarius per day in 1st-century Judea) plus a pledge of unlimited reimbursement mirrors covenantal hesed.',
        'In Christian ethical tradition, Luke 10:25–37 anchors universal neighbor-love across ethnic and religious lines, while early church writers also read Christ Himself as the ultimate compassionate outsider who rescues wounded humanity at His own cost.',
      ],
    },
    historicalTimes: {
      era: 'First-Century Roman Judea · Jerusalem–Jericho Ascent (c. 29 CE)',
      paragraphs: [
        'The steep road connecting Jerusalem to Jericho dropped over 3,300 vertical feet through barren Judean limestone canyons (Wadi Qelt), earning the nickname "The Way of Blood" from frequent banditry.',
        'Priests and Levites frequently commuted along this exact route between temple rotations in Jerusalem and priestly residential towns around Jericho.',
      ],
    },
    authorshipAndGenre: {
      attribution: 'Gospel of Luke (unique to Luke’s Travel Narrative)',
      genre: 'Chreia Dialogue & Provocative Kingdom Parable',
      audience: 'Gentile and Jewish believers exploring the boundary-breaking scope of gospel love',
      paragraphs: [
        'Luke uniquely preserves this parable alongside other Samaritan narratives (Luke 9:51–56; 17:11–19), preparing readers for Acts 1:8 ("in Jerusalem, Judea and Samaria, and to the ends of the earth").',
        'Notice Jesus does not debate the definition of "neighbor" abstractly; He tells a concrete story that convicts the listener’s heart.',
      ],
    },
    geographicalSetting: {
      region: 'Jerusalem to Jericho Road & Samaria',
      summary:
        'A treacherous 17-mile desert descent dropping from Jerusalem’s Mount of Olives ridge down to the oasis city of Jericho near the Jordan Rift.',
      visualKind: 'map-galilee',
      mapCallouts: [
        {
          label: 'Jerusalem (2,500 ft)',
          detail: 'Starting elevation where priests served temple shifts before descending homeward.',
          xPercent: 43,
          yPercent: 72,
        },
        {
          label: 'The Jericho Road',
          detail: 'Steep, rocky 17-mile canyon descent notorious for robbers and ambush caves.',
          xPercent: 48,
          yPercent: 70,
        },
        {
          label: 'Samaria (Mount Gerizim)',
          detail: 'Northern highland region whose residents held centuries-old religious friction with Judea.',
          xPercent: 44,
          yPercent: 46,
        },
      ],
    },
    keyTerms: [
      {
        term: 'ἐσπλαγχνίσθη',
        language: 'Greek',
        transliteration: 'esplagchnisthe',
        meaning: 'Moved with deep, visceral compassion (10:33)—used elsewhere in Luke exclusively for Jesus and the prodigal’s father.',
      },
      {
        term: 'πλησίον',
        language: 'Greek',
        transliteration: 'plesion',
        meaning: 'Neighbor / the one near you (10:27, 29, 36).',
      },
      {
        term: 'ἔλεος',
        language: 'Greek',
        transliteration: 'eleos',
        meaning: 'Active, rescuing mercy—how the lawyer finally defines the Samaritan (10:37).',
      },
    ],
    crossReferences: [
      { reference: 'Leviticus 19:18, 33–34', connection: 'Commands loving both neighbor and resident foreigner as oneself.' },
      { reference: 'Hosea 6:6', connection: '"I desire steadfast love and not sacrifice."' },
      { reference: '1 John 3:17–18', connection: 'Urges loving not merely in word or speech, but in deed and truth.' },
    ],
    secondaryDiagramKind: 'diagram-literary-structure',
    secondaryDiagramNote:
      'Luke 10:25–37 pivots from a defensive legal question ("Who is my neighbor?") to an active commission ("Go and do likewise").',
    scholarlySources: [
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'Amy-Jill Levine, Short Stories by Jesus (HarperOne) & Jewish Annotated New Testament',
        keyInsight: 'Recovers the 1st-century shock of pairing Judean temple insiders with a Samaritan, challenging sanitized modern readings.',
      },
      {
        sourceType: 'Academic Commentary',
        citation: 'Joel B. Green, The Gospel of Luke (NICNT, Eerdmans)',
        keyInsight: 'Traces how purity boundaries (Leviticus 21; Numbers 19) clash with visceral compassion (esplagchnisthe) in Luke’s Travel Narrative.',
      },
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'Esau McCaulley, Reading While Black (IVP Academic) & Kenneth Bailey, Through Peasant Eyes',
        keyInsight: 'Connects 1st-century Judean economic realities (innkeeper credit vs. debt bondage) with contemporary Christian ethics of neighbor-love and justice.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Think?',
      scholarlyFocus: 'Purity Boundaries, Ethnic Prejudice & Neighbor-Making Mercy (Luke 10:25–37)',
      promptText:
        'The priest and Levite likely had defensible religious or safety reasons not to stop on the Jericho Road, yet Jesus turns "Who is my neighbor?" into "Which one proved to be a neighbor?" What respectable excuses keep people from crossing the road today—and who feels hardest for you to serve concretely?',
    },
    rabbitTrailStarters: [
      'Would you like to explore the historical hostility between Judea and Samaria going back to the Assyrian exile and Mount Gerizim?',
      'Would you like to learn more about Torah ritual purity rules (Leviticus 21; Numbers 19) on the Jericho commute?',
      'Would you like to explore why "two denarii" plus an open promise protected the injured traveler from debt slavery?',
    ],
  },
  'saved-by-grace': {
    storyId: 'saved-by-grace',
    expandedReadingByAge: {
      teens: [
        'Most advice says: work harder, prove yourself, earn your spot. Ephesians 2 flips that upside down: salvation is God’s gift ("by grace you have been saved through faith"), so nobody gets to brag—and nobody gets left out for not having it all together. Then verse 10 reveals why: you are God’s "workmanship" (poiema—like a poem or masterpiece!), crafted ahead of time to step into meaningful good works.',
        'By Chapter 6, Paul writes from prison chained beside Roman soldiers and turns their everyday gear into an unforgettable picture of spiritual resilience: truth as your belt, righteousness as body armor, gospel peace on your feet, faith as a shield blocking flaming arrows, salvation as your helmet, and God’s Word as your sword.',
      ],
      'adult-beginner': [
        'Paul’s letter to the Ephesians (c. 60–62 CE) reads like a sweeping panorama of the Christian life split into two clear halves. Chapters 1–3 describe who believers are in Christ—chosen, forgiven, brought near by grace, and united into one diverse family. Chapters 4–6 show how to walk in that grace at home, work, and community.',
        'Ephesians 2:8–10 stands at the heart of the first half: we are not saved by polishing our moral resume ("not a result of works"), but by receiving God’s undeserved generosity through faith. Yet grace never leads to passivity—verse 10 adds that God recreates us in Christ specifically "for good works, which God prepared beforehand, that we should walk in them."',
        'Then Ephesians 6:10–17 closes the letter with practical realism. Living out love and unity encounters real spiritual resistance. Paul reminds believers not to fight other people ("we do not wrestle against flesh and blood"), but to stand firm in the Lord’s strength, suited up daily in truth, peace, faith, and Scripture.',
      ],
      'adult-intermediate': [
        'Ephesians’ two-part structure—indicative (Chapters 1–3: what God has done in Christ) followed by imperative (Chapters 4–6: "walk in a manner worthy")—reveals an essential biblical principle: Christian action always flows out of received grace, never to earn it.',
        'Notice how Ephesians 2:10 connects directly with Genesis 1: Paul uses the phrase "created in Christ Jesus" (ktisthentes) and "workmanship" (poiema), echoing the Septuagint’s language for God’s first creation. Salvation is nothing less than new creation.',
        'Likewise, Ephesians 6:10–17 does not merely borrow Roman legionary gear (belt, breastplate, hobnailed caligae boots, scutum shield, helmet, gladius sword)—Paul draws directly on the Old Testament portrait of YHWH Himself wearing armor in Isaiah 59:17 ("He put on righteousness as a breastplate, and a helmet of salvation on his head") and Isaiah 11:5. Believers stand not in self-made armor, but in the Messiah’s own victory.',
      ],
      'adult-advanced': [
        'Textually, Ephesians 1:1 lacks "in Ephesus" in early manuscripts such as P46, Sinaiticus, and Vaticanus, leading many scholars to view Ephesians as a circular encyclical drafted by Paul (or within his prison circle around 60–62 CE) for churches across Asia Minor, with Ephesus as the primary hub.',
        'In 2:8, the feminine demonstrative pronoun touto ("and this is not your own doing") sits in the neuter singular, referring holistically to the entire preceding clause ("being saved by grace through faith") as God’s gift (doron). Verse 10’s poiema ("craftsmanship/poem") contrasts sharply with erga ("boasting-works" of 2:9), rooting ethics in teleological renewal ("that we should walk in them," peripatesomen).',
        'In 6:10–17, the fourfold repetition of histemi ("stand firm")—not marching to conquer new ground, but holding territory already won—frames the panoplia ("full armor of God") around Isaiah 52:7, 59:17, and 11:4–5, culminating in persevering prayer ("praying at all times in the Spirit," 6:18).',
      ],
    },
    historicalTimes: {
      era: 'Apostolic Era · Roman Imprisonment (c. 60–62 CE)',
      paragraphs: [
        'Ephesus was one of the Roman Empire’s largest Mediterranean port cities, famed for the Temple of Artemis, thriving trade guilds, and fascination with magical spells and spiritual powers (Acts 19).',
        'Writing under house arrest chained to Praetorian guards (Ephesians 6:20; Acts 28:16), Paul looked daily at Roman armor while instructing new Jewish and Gentile believers how to live with courage and unity.',
      ],
    },
    authorshipAndGenre: {
      attribution: 'Apostle Paul (Prison Epistle, alongside Colossians, Philippians, and Philemon)',
      genre: 'Circular Apostolic Epistle (Indicative Theology → Practical Exhortation)',
      audience: 'Churches in Ephesus and western Asia Minor (modern Turkey)',
      paragraphs: [
        'Ephesians divides cleanly into Doctrine/Identity (Chapters 1–3) and Practice/Vocation (Chapters 4–6), pivoted by "Therefore, walk worthy" in 4:1.',
        'Understanding that structure prevents turning Ephesians 6 into frantic self-effort; spiritual armor rests entirely on Ephesians 1–3’s gift of grace.',
      ],
    },
    geographicalSetting: {
      region: 'Roman Mediterranean World (Rome → Ephesus & Asia Minor)',
      summary:
        'Sent from Paul’s custody along Mediterranean trade routes to believers living in cosmopolitan cities across the eastern Roman provinces.',
      visualKind: 'diagram-sanctuary',
      mapCallouts: [
        {
          label: 'New Creation Temple (Eph 2:19–22)',
          detail: 'Paul describes Jewish and Gentile believers built together as God’s living temple.',
          xPercent: 50,
          yPercent: 34,
        },
        {
          label: 'Breaking the Dividing Wall (Eph 2:14)',
          detail: 'Echoes the temple courtyard wall dividing Gentiles from Israel—now torn down in Christ.',
          xPercent: 50,
          yPercent: 72,
        },
      ],
    },
    keyTerms: [
      {
        term: 'χάρις',
        language: 'Greek',
        transliteration: 'charis',
        meaning: 'Grace—God’s free, unmerited favor and empowering generosity (2:8).',
      },
      {
        term: 'ποίημα',
        language: 'Greek',
        transliteration: 'poiema',
        meaning: 'Workmanship, handiwork, or masterpiece ("we are his workmanship," 2:10).',
      },
      {
        term: 'πανοπλία',
        language: 'Greek',
        transliteration: 'panoplia',
        meaning: 'Full suit of armor (6:11, 13)—not partial protection, but complete readiness in Christ.',
      },
    ],
    crossReferences: [
      { reference: 'Isaiah 59:17', connection: 'The LORD Himself wears righteousness as a breastplate and salvation as a helmet.' },
      { reference: 'Romans 3:23–24', connection: 'Justified freely by His grace through redemption in Christ.' },
      { reference: 'Ephesians 2:19–22', connection: 'Believers built into a holy temple—connecting sanctuary imagery to the church.' },
    ],
    secondaryDiagramKind: 'diagram-covenant-timeline',
    secondaryDiagramNote:
      'In the Early Church Epistles era (c. 60–62 CE), Paul unpacks how Israel’s promises in the Old Testament blossom into one multi-ethnic family saved by grace.',
    scholarlySources: [
      {
        sourceType: 'Academic Commentary',
        citation: 'Lynn H. Cohick, The Letter to the Ephesians (NICNT, Eerdmans)',
        keyInsight: 'Details Roman Ephesian civic culture, P46 manuscript evidence, and how Ephesians 2 unites vertical grace with horizontal multi-ethnic reconciliation.',
      },
      {
        sourceType: 'Academic Commentary',
        citation: 'Frank Thielman, Ephesians (BECNT) & Clinton E. Arnold, Ephesians (ZECNT)',
        keyInsight: 'Traces Paul’s adaptation of Isaiah 59:17’s divine warrior armor alongside 1st-century Praetorian guard imagery.',
      },
      {
        sourceType: 'Peer-Reviewed Journal',
        citation: 'Michael J. Gorman / New Testament Studies on Pauline New Creation & Cruciformity',
        keyInsight: 'Demonstrates how Ephesians 2:10 (poiema) bridges unearned justification with Spirit-empowered ethical transformation.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Believe?',
      scholarlyFocus: 'Gift vs. Boasting, Multi-Ethnic Reconciliation & Spiritual Resilience (Eph 2 & 6)',
      promptText:
        'Ephesians 2:8–9 eliminates self-boasting ("by grace... not a result of works"), while 2:10 calls believers God’s poiema "created for good works" and 2:14 tears down ethnic dividing walls. Which temptation pulls harder at you—trying to earn acceptance through performance, or keeping grace private rather than letting it reconcile real relationships?',
    },
    rabbitTrailStarters: [
      'Would you like to explore the Jerusalem Temple balustrade inscription behind Paul’s "dividing wall of hostility" in Ephesians 2:14?',
      'Would you like to learn more about how Ephesians 6’s armor quotes Isaiah 59:17 and Isaiah 11 rather than just copying Roman gear?',
      'Would you like to explore why early manuscripts like P46 and Sinaiticus suggest Ephesians circulated across Asia Minor?',
    ],
  },
};

export const GUIDED_TOPICS: GuidedTopic[] = [
  {
    id: 'topic-grace-salvation',
    title: 'Grace vs. Earning: How Salvation Works',
    category: 'Theology & Doctrine',
    subtitle: 'Why Christianity rests on God’s gift rather than performance—and how grace transforms daily action.',
    estimatedMinutes: 7,
    keywords: ['grace', 'salvation', 'faith', 'works', 'ephesians', 'paul', 'gospel', 'mercy', 'saved', 'gift'],
    scriptureBooks: ['Ephesians 2:8–10', 'Romans 3:21–26', 'Titus 3:4–7'],
    anchorVerseRef: 'Ephesians 2:8–9',
    anchorText: {
      ESV: 'For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, not a result of works, so that no one may boast.',
      NIV: 'For it is by grace you have been saved, through faith—and this is not from yourselves, it is the gift of God—not by works, so that no one can boast.',
      NRSVUe: 'For by grace you have been saved through faith, and this is not your own doing; it is the gift of God—not the result of works, so that no one may boast.',
      NASB: 'For by grace you have been saved through faith; and this is not of yourselves, it is the gift of God; not a result of works, so that no one may boast.',
      MSG: 'Saving is all his idea, and all his work. All we do is trust him enough to let him do it. It’s God’s gift from start to finish! We don’t play the major role.',
    },
    visualKind: 'diagram-sanctuary',
    visualCaption:
      'In Ephesians 2:11–22, Paul links grace directly to the Jerusalem Temple—showing how Christ broke down the dividing wall so all peoples become God’s dwelling.',
    mapCallouts: [
      {
        label: 'Inner Sanctuary Access',
        detail: 'Through Christ, outsiders once barred from the inner courts now enter God’s presence boldly.',
        xPercent: 50,
        yPercent: 32,
      },
      {
        label: 'Outer Courtyard Wall',
        detail: 'Symbolic barrier between Jew and Gentile dismantled by grace (Ephesians 2:14).',
        xPercent: 50,
        yPercent: 74,
      },
    ],
    authorshipContext:
      'Written by the Apostle Paul around 60–62 CE while under Roman house arrest, addressing churches across Ephesus and Asia Minor.',
    stages: [
      {
        title: '1. Defining the Core Question',
        focusLabel: 'Why Grace Matters',
        paragraphsByAge: {
          teens: [
            'Almost every arena of teenage life grades you on performance—GPA, sports stats, friend groups, and follower counts. It’s natural to assume God works the same way: do enough good things and God accepts you; mess up and you’re disqualified.',
            'Scripture confronts that assumption head-on. In Ephesians 2:8–10, Paul says salvation isn’t a wage you earn for good behavior—it is charis (grace): unmerited generosity given to people who could never qualify on their own.',
          ],
          'adult-beginner': [
            'One of the clearest ways to understand the entire Bible is to ask: how do human beings stand right with God? Many worldviews operate like a cosmic scale—good deeds on one side, mistakes on the other, hoping the scale tips in your favor.',
            'Paul’s letter to the Ephesians flips that scale upside down. "By grace you have been saved through faith." Grace does not mean overlooking wrongdoing; it means God Himself absorbs the cost through Jesus and extends reconciliation as a gift.',
          ],
          'adult-intermediate': [
            'Ephesians 2 opens with a stark diagnosis ("dead in trespasses and sins," 2:1) before introducing one of the richest pivots in Scripture: "But God, being rich in mercy, because of the great love with which he loved us..." (2:4). Human rescue begins entirely with God’s initiative.',
            'Crucially, faith itself is not treated as a clever new "work" that earns merit; faith is the open hand that receives what Christ accomplished. That removes both crushing guilt (for those who fail) and spiritual pride (for those who succeed).',
          ],
          'adult-advanced': [
            'In Pauline soteriology, Ephesians 2:8–10 balances forensic justification with transformative new creation. Notice the neuter pronoun touto ("this is not your own doing") encompasses the whole saving event—grace, faith, and deliverance—as God’s doron (gift).',
            'Verses 8–9 exclude erga ("works") as the ground of salvation, while verse 10 immediately grounds ethical renewal: believers are God’s poiema ("workmanship"), created in Christ Jesus epi ergois agathois ("for good works").',
          ],
        },
        diveDeeperNote: 'Compare Ephesians 2:8–10 with Titus 3:4–7 to see how Paul repeatedly links mercy, rebirth, and good works.',
      },
      {
        title: '2. Grace Leads to Purpose, Not Passivity',
        focusLabel: 'Saved For Good Works',
        paragraphsByAge: {
          teens: [
            'Does "not by works" mean choices don’t matter? Look at verse 10: "For we are his workmanship, created in Christ Jesus for good works." You don’t serve others to earn God’s love—you serve others because you already have it.',
            'When acceptance is secure, generosity becomes joyful instead of anxious. You’re free to encourage struggling friends, apologize honestly, and stand up for people on the margins.',
          ],
          'adult-beginner': [
            'People sometimes worry that free grace encourages carelessness. Yet Paul answers that concern in the very next sentence: "For we are his workmanship, created in Christ Jesus for good works, which God prepared beforehand, that we should walk in them" (Ephesians 2:10).',
            'Notice the order: good works are not the root of salvation, they are the fruit. A healthy apple tree doesn’t strain to manufacture apples in order to become an apple tree; it bears apples because of what it already is.',
          ],
          'adult-intermediate': [
            'In Greek, "workmanship" is poiema—meaning crafted artwork or poetry. God is not merely pardoning sinners and leaving them unchanged; He is an Artist re-sculpting human lives to mirror Christ’s compassion in everyday work, family, and civic life.',
            'Furthermore, Ephesians 2:11–22 immediately turns personal salvation into social reconciliation: grace breaks down ethnic hostility between Jews and Gentiles, forming one unified household.',
          ],
          'adult-advanced': [
            'The temporal relationship between Ephesians 2:8–9 and 2:10 resolves centuries of misunderstanding between faith and works (cf. James 2:14–26). Salvation is never ex ergon ("out of works"), yet it is always epi ergois agathois ("unto good works").',
            'Paul’s architectural conclusion in 2:19–22 unites temple theology with ecclesiology: once-excluded Gentiles (cf. the Jerusalem soreg balustrade inscription warning foreigners on pain of death) are built together on Christ the cornerstone into God’s Spirit-indwelt sanctuary.',
          ],
        },
        diveDeeperNote: 'Notice the sequence: Root (Grace through Faith, vv. 8–9) → New Identity ("God’s Workmanship," v. 10) → Fruit (Good Works & Reconciled Community, vv. 10–22).',
      },
    ],
    keyTerms: [
      { term: 'χάρις', language: 'Greek', transliteration: 'charis', meaning: 'Free, unmerited favor and empowering love.' },
      { term: 'ποίημα', language: 'Greek', transliteration: 'poiema', meaning: 'Handiwork or crafted masterpiece (Ephesians 2:10).' },
    ],
    checkQuestion: {
      prompt: 'According to Ephesians 2:8–10, how do good works relate to God’s grace?',
      options: [
        'We are saved by grace through faith as God’s gift, and then created in Christ to walk in good works',
        'We earn enough good works first so God owes us grace',
        'Good works no longer matter once a person believes',
      ],
      correctIndex: 0,
      explanation: 'Ephesians 2:8–10 teaches salvation is God’s free gift—not earned by works—while also recreating us specifically for a life of good works.',
    },
    relatedStoryIds: ['saved-by-grace', 'good-samaritan'],
    scholarlySources: [
      {
        sourceType: 'Academic Commentary',
        citation: 'Lynn H. Cohick, The Letter to the Ephesians (NICNT)',
        keyInsight: 'Clarifies how Paul’s neuter pronoun touto encompasses both grace and faith as God’s unmerited gift in Ephesians 2:8.',
      },
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'N.T. Wright, Paul and the Faithfulness of God & Justification Studies',
        keyInsight: 'Unpacks how justification by faith removes ethnic and moral boasting while creating a transformed covenant family.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Believe?',
      scholarlyFocus: 'Unearned Grace (Charis) vs. Moral Accounting (Eph 2:8–10)',
      promptText:
        'If acceptance before God is genuinely a gift (charis) rather than a wage, why do so many believers still live under anxious performance pressure—and how do you reconcile Paul’s "not a result of works" (Eph 2:9) with "created in Christ Jesus for good works" (2:10)?',
    },
    rabbitTrailStarters: [
      'Would you like to explore how Paul’s word poiema ("workmanship/poem") links salvation back to Genesis 1’s creation language?',
      'Would you like to learn more about how Ephesians 2:8–10 and James 2:14–26 complement rather than contradict each other?',
      'Would you like to explore what first-century Ephesus’s patron-client economy makes Paul’s "gift" language mean?',
    ],
  },
  {
    id: 'topic-anxiety-courage',
    title: 'Anxiety, Fear & Courage in Scripture',
    category: 'Life & Discipleship',
    subtitle: 'How Psalms, Daniel, and the Gospels face real fear without pretending—and anchor courage in God’s presence.',
    estimatedMinutes: 7,
    keywords: ['anxiety', 'fear', 'worry', 'courage', 'storm', 'peace', 'mental health', 'trust', 'psalm 56', 'daniel', 'stress'],
    scriptureBooks: ['Psalm 56:3–4', 'Mark 4:35–41', 'Philippians 4:6–7'],
    anchorVerseRef: 'Psalm 56:3',
    anchorText: {
      ESV: 'When I am afraid, I put my trust in you.',
      NIV: 'When I am afraid, I put my trust in you.',
      NRSVUe: 'When I am afraid, I put my trust in you.',
      NASB: 'When I am afraid, I will put my trust in You.',
      MSG: 'When I get really afraid I come to you in trust.',
    },
    visualKind: 'map-galilee',
    visualCaption:
      'Sudden squalls sweeping down from eastern gorges onto the Sea of Galilee taught the disciples that peace isn’t the absence of storms—it is Jesus’ presence in the boat.',
    mapCallouts: [
      {
        label: 'Sea of Galilee Basin',
        detail: '700 ft below sea level—vulnerable to sudden violent storms (Mark 4:37).',
        xPercent: 58,
        yPercent: 24,
      },
      {
        label: 'Capernaum Shoreline',
        detail: 'Busy fishing town where ordinary disciples wrestled with fear and faith.',
        xPercent: 56,
        yPercent: 20,
      },
    ],
    authorshipContext:
      'Psalm 56 comes from David during exile/flight in Gath; Mark 4 preserves eyewitness Galilean memory; Philippians 4 was written by Paul from Roman imprisonment.',
    stages: [
      {
        title: '1. The Bible Doesn’t Shame Honest Fear',
        focusLabel: 'Psalm 56 & Lament',
        paragraphsByAge: {
          teens: [
            'Notice Psalm 56:3 doesn’t say, "Strong believers never feel afraid." David writes, "When I am afraid, I put my trust in you." Notice the word when, not if. Even Israel’s bravest warrior-poet felt cornered, exhausted, and afraid when hiding in enemy territory.',
            'Faith isn’t faking a smile when you feel overwhelmed. Biblical courage begins by naming what scares you honestly out loud to God.',
          ],
          'adult-beginner': [
            'Many people assume Christian faith requires suppressing fear or pretending anxiety doesn’t exist. Yet the Psalms are full of raw honesty: David counts his sleepless tears (Psalm 56:8), Elijah collapses exhausted in the desert (1 Kings 19), and Jesus’ disciples panic in a sinking boat (Mark 4:38).',
            'Psalm 56:3 offers a practical pattern: acknowledge the fear ("When I am afraid") and deliberately redirect your anchor ("I put my trust in you"). Trust is a choice made inside fear, not a feeling you wait to arrive first.',
          ],
          'adult-intermediate': [
            'The superscription of Psalm 56 places David in Gath—the very hometown of Goliath! Surrounded by enemies and uncertain of survival, David speaks truth to his own racing mind twice in the psalm: "In God, whose word I praise, in God I trust; I shall not be afraid. What can flesh do to me?" (56:4, 11).',
            'Similarly, in Philippians 4:6–7, Paul writes from prison chained to guards—hardly a stress-free vacation—yet counsels believers to trade spiraling anxiety for prayerful thanksgiving, promising a peace that "guards (phrouresei—a military garrison word!) your hearts and your minds."',
          ],
          'adult-advanced': [
            'Biblical psychology distinguishes sharply between prudent alarm and paralyzing dread (deilia in Mark 4:40). In Mark 4:35–41, Jesus does not condemn human frailty; He challenges their theological amnesia ("Have you still no faith?") by revealing YHWH’s sovereign calm over the primeval sea (cf. Psalm 107:29).',
            'In Philippians 4:6–7, merimnate ("be anxious") is countered not by stoic detachment, but by relational petition (proseuche + deesis) combined with eucharistia (thanksgiving), inviting God’s garrisoning shalom over heart and intellect.',
          ],
        },
        diveDeeperNote: 'Read Psalm 56:8 alongside Luke 12:7: God numbers both our wandering tears and the hairs on our head.',
      },
      {
        title: '2. Practical Anchors in Storms',
        focusLabel: 'From Panic to Presence',
        paragraphsByAge: {
          teens: [
            'When stress spikes before an exam, family conflict, or an uncertain future, try a two-step biblical rhythm: first, pray honestly like the disciples did (even "Don’t you care?" reached Jesus’ ears!); second, remember who is in the boat with you.',
            'Notice that Jesus didn’t throw the panicked disciples overboard—He stayed right with them and spoke peace over the storm.',
          ],
          'adult-beginner': [
            'Mark 4:38 reveals how patient Jesus is with anxious people. The disciples woke Him up with an accusation—"Teacher, do you not care that we are perishing?"—yet Jesus answered their cry before addressing their doubts.',
            'Peace in Scripture rarely means controlling every circumstance around us. Rather, it grows as we remember that the One who commands wind and waves has promised never to abandon us.',
          ],
          'adult-intermediate': [
            'Across Scripture, courageous figures built daily habits before crises hit: Daniel prayed three times daily long before the decree in Daniel 6; David meditated on God’s Shepherd care in Psalm 23 before facing valleys.',
            'Building quiet rhythms of Scripture memory, honest prayer, and community support equips the mind before sudden storms arrive.',
          ],
          'adult-advanced': [
            'Linking Psalm 23, Daniel 6, and Mark 4 highlights a recurring canonical theology of presence: God frequently preserves His people through the valley, furnace, and storm rather than removing all adversity beforehand (Isaiah 43:2; John 16:33).',
            'Christian peace is therefore eschatologically anchored yet immediately experiential, rooted in the resurrected Christ who holds cosmic authority.',
          ],
        },
        diveDeeperNote: 'Explore Mark 4:35–41 and Daniel 6 in the Interactive Storybook to see these principles in action.',
      },
    ],
    keyTerms: [
      { term: 'בָּטַח', language: 'Hebrew', transliteration: 'batach', meaning: 'To trust, lean your full weight upon, or feel safe in (Psalm 56:3).' },
      { term: 'φρουρέω', language: 'Greek', transliteration: 'phroureo', meaning: 'To stand watch like a military guard—how God’s peace protects anxious hearts (Phil 4:7).' },
    ],
    checkQuestion: {
      prompt: 'What does Psalm 56:3 teach about fear and faith?',
      options: [
        'Faith means turning to trust God honestly right in the middle of feeling afraid',
        'True believers never experience anxious or fearful moments',
        'You must solve your fear alone before praying to God',
      ],
      correctIndex: 0,
      explanation: 'Psalm 56:3 says "When I am afraid, I put my trust in you"—treating trust as a choice made inside real fear.',
    },
    relatedStoryIds: ['calms-storm', 'daniel-lions', 'david-shepherd'],
    scholarlySources: [
      {
        sourceType: 'Academic Commentary',
        citation: 'John Goldingay, Psalms 42–89 (Baker Commentary on the Old Testament)',
        keyInsight: 'Shows how lament psalms like Psalm 56 validate honest emotional fear as part of faithful covenant dialogue.',
      },
      {
        sourceType: 'Academic Commentary',
        citation: 'Gordon D. Fee, Paul’s Letter to the Philippians (NICNT)',
        keyInsight: 'Explains the Roman military metaphor behind phroureo ("garrison/guard") in Philippians 4:7 written from prison.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'How would you Feel?',
      scholarlyFocus: 'Honest Lament & Trust Inside Unresolved Anxiety (Ps 56:3; Mark 4; Phil 4:6–7)',
      promptText:
        'Psalm 56 says "When I am afraid, I put my trust in you"—not "If I am strong, I never fear"—and Paul writes Philippians 4:6–7 chained to Roman prison guards. How would you feel bringing unfiltered anxiety to God like David did, instead of pretending calm, and what keeps your heart guarded under real stress?',
    },
    rabbitTrailStarters: [
      'Would you like to explore the superscription of Psalm 56—set when David was hiding in Gath, Goliath’s hometown?',
      'Would you like to learn more about the Greek military metaphor phroureo ("guard/garrison") in Philippians 4:7?',
      'Would you like to explore how nearly a third of the Psalms are honest laments rather than cheerful praise songs?',
    ],
  },
  {
    id: 'topic-how-bible-came-together',
    title: 'How the Bible Was Written & Compiled',
    category: 'Biblical History & Context',
    subtitle: 'Languages, manuscripts, authorship, genres, and why Questament lets you compare 5 translations.',
    estimatedMinutes: 8,
    keywords: ['history', 'manuscripts', 'translations', 'authorship', 'bible', 'canon', 'hebrew', 'greek', 'esv', 'niv', 'nrsvue', 'nasb', 'msg'],
    scriptureBooks: ['Luke 1:1–4', '2 Timothy 3:16–17', 'Psalm 119:105'],
    anchorVerseRef: '2 Timothy 3:16',
    anchorText: {
      ESV: 'All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness.',
      NIV: 'All Scripture is God-breathed and is useful for teaching, rebuking, correcting and training in righteousness.',
      NRSVUe: 'All scripture is inspired by God and is useful for teaching, for reproof, for correction, and for training in righteousness.',
      NASB: 'All Scripture is inspired by God and beneficial for teaching, for rebuke, for correction, for training in righteousness.',
      MSG: 'Every part of Scripture is God-breathed and useful one way or another—showing us truth, exposing our rebellion, correcting our mistakes, training us to live God’s way.',
    },
    visualKind: 'diagram-covenant-timeline',
    visualCaption:
      'Spanning roughly 1,500 years across 40+ human authors and three ancient languages (Hebrew, Aramaic, Greek), Scripture tells one unified story of creation, covenant, Christ, and renewal.',
    authorshipContext:
      '66 books written across Israel, Egypt, Babylon, Judea, Greece, and Rome—preserved in Dead Sea Scrolls, Septuagint codices, and thousands of Greek New Testament manuscripts.',
    stages: [
      {
        title: '1. One Story Across 1,500 Years & 3 Languages',
        focusLabel: 'Hebrew, Aramaic & Greek',
        paragraphsByAge: {
          teens: [
            'The Bible isn’t a single book dropped out of the sky in leather binding—it’s a library of 66 books written over ~1,500 years by shepherds, kings, prophets, doctors, fishermen, and an apostle, unified around one central story culminating in Jesus.',
            'The Old Testament was written primarily in Hebrew (with small sections of Daniel and Ezra in Aramaic, the international trade language of Babylon and Persia). The New Testament was written in Koine Greek, the everyday street language of the Roman Mediterranean.',
          ],
          'adult-beginner': [
            'Think of the Bible as a curated library rather than one single-author volume. Its 39 Old Testament books and 27 New Testament books span roughly fifteen centuries, moving from Moses and Israel’s prophets to eyewitness accounts of Jesus and letters to early churches.',
            'Because ancient scribes copied scrolls carefully by hand—and later discoveries like the Dead Sea Scrolls confirmed remarkable preservation across a thousand years—modern scholars have thousands of ancient Hebrew and Greek manuscripts to translate faithfully into English.',
          ],
          'adult-intermediate': [
            'Understanding biblical authorship deepens how we read every chapter. Luke 1:1–4 shows Luke interviewing eyewitnesses and researching written accounts carefully so Theophilus can have certainty. Paul dictated letters like Ephesians and Romans to scribes (tertii) while traveling or imprisoned.',
            'Meanwhile, Israel’s canon reflects careful communal stewardship: the Torah (Law), Nevi’im (Prophets), and Ketuvim (Writings)—often abbreviated TaNaKh—shaped Jesus’ own Scriptures, which Luke 24:44 summarizes as "the Law of Moses and the Prophets and the Psalms."',
          ],
          'adult-advanced': [
            'Modern textual criticism compares thousands of Greek New Testament witnesses (papyri such as P46 and P52, great 4th-century uncial codices like Sinaiticus and Vaticanus, and later minuscules) alongside the Hebrew Masoretic Text, Qumran scrolls, and the Greek Septuagint (LXX).',
            'Because no theological doctrine hinges on a disputed variant, this extraordinary manuscript abundance gives readers high historical confidence while illuminating subtle stylistic choices across translations.',
          ],
        },
        diveDeeperNote: 'Fun fact: Parts of Daniel (2:4b–7:28) switch from Hebrew into Aramaic—reflecting Daniel’s life inside international courts.',
      },
      {
        title: '2. Why Compare 5 English Translations?',
        focusLabel: 'Word-for-Word vs. Thought-for-Thought',
        paragraphsByAge: {
          teens: [
            'Ever wondered why ESV, NIV, NRSVUe, NASB, and MSG sound slightly different for the same verse? Translators balance two goals: matching the exact structure of the original Hebrew/Greek words (literal fidelity) vs. capturing natural, crystal-clear English rhythm (idiom and flow).',
            'NASB and ESV lean closer to word-for-word structure; NRSVUe blends scholarly precision with modern inclusive clarity; NIV balances accuracy and readability; MSG paraphrases the original punch into everyday modern conversation.',
          ],
          'adult-beginner': [
            'No single English translation can capture every shade of meaning in ancient Hebrew or Greek all at once. That’s why Questament lets you tap between five trusted versions anytime you read.',
            'NASB and ESV follow original sentence structure closely for study; NIV offers warm, clear everyday reading; NRSVUe reflects broad academic manuscript research; and The Message (MSG) paraphrases vivid metaphors into contemporary speech.',
          ],
          'adult-intermediate': [
            'Translation theorists map versions along a spectrum from formal equivalence (preserving grammatical form, e.g., NASB, ESV, NRSVUe) toward functional or dynamic equivalence (translating sense-for-sense, e.g., NIV) and contemporary paraphrase (MSG).',
            'Comparing Genesis 1:1–2 across NRSVUe ("When God began to create...") and ESV ("In the beginning, God created...") shows how Hebrew temporal syntax invites thoughtful reflection rather than hasty assumptions.',
          ],
          'adult-advanced': [
            'Hebrew verbs prioritize aspect (completed vs. ongoing action) over strict English tense, and Greek employs nuanced participles, genitives, and mid-voice forms with no exact one-word English counterpart.',
            'Reading side by side across NASB/ESV (formal), NRSVUe (updated textual-critical apparatus), NIV (mediating), and MSG (idiomatic paraphrase) functions as a mini-commentary directly inside the text.',
          ],
        },
        diveDeeperNote: 'Try toggling "Compare All 5 Translations" inside any story or Memory Challenge to see this spectrum in action.',
      },
    ],
    keyTerms: [
      { term: 'θεόπνευστος', language: 'Greek', transliteration: 'theopneustos', meaning: '"God-breathed" (2 Tim 3:16)—Scripture carries God’s own life and authority.' },
      { term: 'תַּנַ״ךְ', language: 'Hebrew', transliteration: 'TaNaKh', meaning: 'Traditional threefold Hebrew Bible: Torah (Law), Nevi’im (Prophets), Ketuvim (Writings).' },
    ],
    checkQuestion: {
      prompt: 'Why is comparing multiple Bible translations (like NASB, ESV, NRSVUe, NIV, and MSG) helpful for study?',
      options: [
        'Because translations balance literal word-for-word structure with natural readability, revealing fuller shades of Hebrew and Greek meaning',
        'Because each translation uses a completely different set of Bible stories',
        'Because only one translation is historically accurate',
      ],
      correctIndex: 0,
      explanation: 'Comparing formal translations (NASB, ESV, NRSVUe) with mediating (NIV) and idiomatic (MSG) renderings helps illuminate original Hebrew and Greek nuances.',
    },
    relatedStoryIds: ['creation-garden', 'saved-by-grace'],
    scholarlySources: [
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'Emanuel Tov, Textual Criticism of the Hebrew Bible (Fortress Press)',
        keyInsight: 'Synthesizes Qumran Dead Sea Scrolls, Masoretic Text, and Septuagint witnesses for Old Testament textual history.',
      },
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'Bruce M. Metzger & Bart D. Ehrman, The Text of the New Testament (Oxford University Press)',
        keyInsight: 'Documents Greek papyri (P46, P52), uncial codices (Sinaiticus, Vaticanus), and the science of textual transmission.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Think?',
      scholarlyFocus: 'Manuscript Preservation, Canon Formation & Translation Philosophy (Luke 1:1–4; 2 Tim 3:16)',
      promptText:
        'Knowing Scripture traveled through thousands of hand-copied Hebrew, Aramaic, and Greek manuscripts rather than arriving pre-printed in English, how does that shape your confidence when reading the Bible—and why can comparing NASB, ESV, NRSVUe, NIV, and MSG deepen rather than unsettle mature study?',
    },
    rabbitTrailStarters: [
      'Would you like to explore how the 1947 Dead Sea Scrolls discovery at Qumran tested a thousand years of Old Testament copying?',
      'Would you like to learn more about why Luke 1:1–4 describes interviewing eyewitnesses and researching earlier written accounts?',
      'Would you like to explore why Genesis 1:1 reads "In the beginning..." in ESV/NIV yet "When God began to create..." in NRSVUe?',
    ],
  },
  {
    id: 'topic-neighbor-justice',
    title: 'Who Is My Neighbor? Compassion & Justice',
    category: 'Life & Discipleship',
    subtitle: 'Unpacking the Good Samaritan, ancient purity barriers, and practical love across social divides.',
    estimatedMinutes: 6,
    keywords: ['neighbor', 'justice', 'compassion', 'samaritan', 'luke', 'racism', 'mercy', 'love', 'helping', 'poor'],
    scriptureBooks: ['Luke 10:25–37', 'Leviticus 19:18', 'Micah 6:8'],
    anchorVerseRef: 'Luke 10:27',
    anchorText: {
      ESV: 'You shall love the Lord your God with all your heart and with all your soul and with all your strength and with all your mind, and your neighbor as yourself.',
      NIV: 'Love the Lord your God with all your heart and with all your soul and with all your strength and with all your mind; and, Love your neighbor as yourself.',
      NRSVUe: 'You shall love the Lord your God with all your heart and with all your soul and with all your strength and with all your mind and your neighbor as yourself.',
      NASB: 'YOU SHALL LOVE THE LORD YOUR GOD WITH ALL YOUR HEART, AND WITH ALL YOUR SOUL, AND WITH ALL YOUR STRENGTH, AND WITH ALL YOUR MIND; AND YOUR NEIGHBOR AS YOURSELF.',
      MSG: 'Love the Lord your God with all your passion and prayer and muscle and intelligence—and that you love your neighbor as well as you do yourself.',
    },
    visualKind: 'map-galilee',
    visualCaption:
      'Set on the steep 17-mile desert descent from Jerusalem to Jericho—and contrasting Judean temple insiders with a despised Samaritan traveler.',
    mapCallouts: [
      { label: 'Jerusalem', detail: 'Highland religious center (2,500 ft above sea level).', xPercent: 43, yPercent: 72 },
      { label: 'Jericho Road', detail: 'Rocky canyon pass notorious for ambush caves.', xPercent: 48, yPercent: 70 },
      { label: 'Samaria', detail: 'Home of the Samaritans—historically estranged from Judean worship.', xPercent: 44, yPercent: 46 },
    ],
    authorshipContext:
      'Preserved uniquely in Luke’s Gospel (Luke 10:25–37), reflecting Jesus’ ministry along the Judean/Perean borderlands.',
    stages: [
      {
        title: '1. Turning "Who Counts?" Inside Out',
        focusLabel: 'Boundary-Breaking Mercy',
        paragraphsByAge: {
          teens: [
            'When the scholar asks, "Who is my neighbor?", he’s really asking, "Where can I draw the line so I don’t have to care about everyone?" Jesus refuses to draw that line. Instead, He flips the question: "Which person acted like a neighbor?"',
            'Making a Samaritan the hero blew up centuries of prejudice. Love isn’t measured by how warm your opinions feel—it’s measured by stopping for someone nobody else wants to cross the road for.',
          ],
          'adult-beginner': [
            'In Jesus’ day, Jews and Samaritans avoided traveling together, sharing dishes, or worshiping in each other’s towns. So when a priest and Levite—men devoted to worship—walk around a wounded stranger, the crowd likely braced for an ordinary Israelite layperson to show up third.',
            'Instead, Jesus introduces a Samaritan who risks ambush, uses his own expensive oil and wine as medicine, puts the stranger on his own donkey while walking beside him, and pays the innkeeper generously. Mercy crosses every cultural fence.',
          ],
          'adult-intermediate': [
            'Notice how Luke 10 pairs the Shema (Deuteronomy 6:5—loving God wholly) inseparably with Leviticus 19:18 (loving neighbor). Later in Leviticus 19:33–34, Israel’s law explicitly commands extending that same neighbor-love to the resident foreigner.',
            'The priest and Levite likely feared ritual defilement (Numbers 19:11) if the unconscious traveler turned out to be dead. Jesus exposes a timeless religious temptation: protecting ceremonial convenience at the expense of human life.',
          ],
          'adult-advanced': [
            'Luke’s verb for the Samaritan’s response—esplagchnisthe ("he was moved with visceral compassion," 10:33)—appears only three times in Luke’s Gospel: for Jesus raising the widow’s son (7:13), the prodigal’s father (15:20), and this Samaritan.',
            'The Samaritan thus embodies divine hesed (covenant mercy), turning the lawyer’s casuistic boundary-question into an open-ended ethical imperative: "Go, and do likewise" (10:37).',
          ],
        },
        diveDeeperNote: 'Read Micah 6:8 alongside Luke 10: God connects doing justice and loving mercy directly with walking humbly with Him.',
      },
      {
        title: '2. Costly Care vs. Quick Sympathy',
        focusLabel: 'Practicing Neighbor Love',
        paragraphsByAge: {
          teens: [
            'Real compassion costs time, comfort, and sometimes money. The Samaritan didn’t just throw a coin from across the street; he stayed overnight, got dirty, and followed up on the return trip.',
            'Who is lying unnoticed in your school hallway, neighborhood, or group chat? Neighbor-love starts when we stop hurrying past.',
          ],
          'adult-beginner': [
            'Notice the Samaritan did not solve the entire world’s problems in one afternoon—he simply met the immediate, concrete need right in front of him and arranged ongoing care with an innkeeper.',
            'Good citizenship and everyday Christian love begin with attentive eyes, unhurried schedules, and practical generosity toward neighbors right along our daily path.',
          ],
          'adult-intermediate': [
            'Two silver denarii represented two days’ labor for an ordinary worker—yet first-century Roman inn receipts suggest that sum covered weeks of basic lodging and food. Combined with an open-ended credit promise, the Samaritan protected the victim from debt slavery.',
            'Christian compassion therefore works both personally (bandaging wounds) and structurally (protecting dignity and provision).',
          ],
          'adult-advanced': [
            'Historically, early Christian care during urban plagues (e.g., the 2nd- and 3rd-century epidemics noted by Dionysius of Alexandria) drew directly on Luke 10’s ethic—tending both neighbors and estranged strangers at personal peril.',
            'In Luke-Acts, Jesus’ command ("Go and do likewise") bridges individual mercy with the early church’s shared economic care in Acts 2 and 4.',
          ],
        },
        diveDeeperNote: 'Open "The Good Samaritan" story in the Library to inspect the Jericho Road map hotspots.',
      },
    ],
    keyTerms: [
      { term: 'ἐσπλαγχνίσθη', language: 'Greek', transliteration: 'esplagchnisthe', meaning: 'Deep gut-level compassion (Luke 10:33).' },
      { term: 'חֶסֶד', language: 'Hebrew', transliteration: 'hesed', meaning: 'Steadfast covenant love, loyalty, and active kindness.' },
    ],
    checkQuestion: {
      prompt: 'How did Jesus answer the lawyer’s question, "And who is my neighbor?"',
      options: [
        'By telling a story showing that we become a neighbor to anyone in need, regardless of social or cultural boundaries',
        'By listing the exact neighborhood boundaries around Jerusalem',
        'By explaining that only priests and Levites count as neighbors',
      ],
      correctIndex: 0,
      explanation: 'Jesus shifted the focus from "Who qualifies as my neighbor?" to "Go and act as a merciful neighbor to whoever needs help."',
    },
    relatedStoryIds: ['good-samaritan', 'good-shepherd'],
    scholarlySources: [
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'Amy-Jill Levine, Short Stories by Jesus (HarperOne)',
        keyInsight: 'Contextualizes 1st-century Jewish-Samaritan antagonism so modern readers feel the parable’s original ethical disruption.',
      },
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'Esau McCaulley, Reading While Black (IVP Academic)',
        keyInsight: 'Examines how biblical neighbor-love and Micah 6:8 justice speak directly to racial, social, and economic exclusion.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Think?',
      scholarlyFocus: 'Boundary-Breaking Compassion & Social Ethics (Luke 10:25–37; Lev 19:18, 33–34)',
      promptText:
        'Luke 10 pairs the Shema (loving God completely) with Leviticus 19’s command to love neighbor and resident foreigner alike. What separates feeling sympathetic from a distance from becoming a neighbor whose compassion costs time, comfort, or social standing?',
    },
    rabbitTrailStarters: [
      'Would you like to explore how Leviticus 19:33–34 extends neighbor-love explicitly to immigrants and outsiders?',
      'Would you like to learn more about how Micah 6:8 ("do justice, love mercy, walk humbly") weaves into Jesus’ teaching?',
      'Would you like to explore how 2nd- and 3rd-century urban plagues tested early Christian neighbor-love in Roman cities?',
    ],
  },
  {
    id: 'topic-covenant-promises',
    title: 'Covenant & Why God Keeps Promises',
    category: 'Theology & Doctrine',
    subtitle: 'Tracing the golden thread of covenant from Noah, Abraham, and David through the New Covenant in Christ.',
    estimatedMinutes: 7,
    keywords: ['covenant', 'promise', 'noah', 'abraham', 'david', 'old testament', 'new testament', 'faithful', 'rainbow'],
    scriptureBooks: ['Genesis 9:12–16', '2 Samuel 7:12–16', 'Luke 22:20'],
    anchorVerseRef: 'Genesis 9:13',
    anchorText: {
      ESV: 'I have set my bow in the cloud, and it shall be a sign of the covenant between me and the earth.',
      NIV: 'I have set my rainbow in the clouds, and it will be the sign of the covenant between me and the earth.',
      NRSVUe: 'I have set my bow in the clouds, and it shall be a sign of the covenant between me and the earth.',
      NASB: 'I set My rainbow in the cloud, and it shall serve as a sign of a covenant between Me and the earth.',
      MSG: 'I’m putting my rainbow in the clouds, a sign of the covenant between me and the Earth.',
    },
    visualKind: 'diagram-covenant-timeline',
    visualCaption:
      'Covenants link the entire Bible into one coherent story: Creation & Noah → Abraham → Sinai & David → Jesus’ New Covenant.',
    authorshipContext:
      'Spans the Pentateuch (Genesis/Exodus), Historical Books (Samuel), Prophets (Jeremiah 31), and Gospels/Epistles.',
    stages: [
      {
        title: '1. What Is a Biblical Covenant (Berit)?',
        focusLabel: 'More Than a Contract',
        paragraphsByAge: {
          teens: [
            'A modern contract protects two strangers with fine print ("if you don’t deliver, I quit"). A biblical covenant (Hebrew: berit) is a solemn, lifelong bond of loyalty—more like marriage or adoption—where God pledges Himself to His people.',
            'The whole Bible is literally divided into two parts named after it: Old Testament (Old Covenant) and New Testament (New Covenant). Understanding covenant unlocks why every Bible book fits together.',
          ],
          'adult-beginner': [
            'People sometimes wonder how the Old Testament and New Testament connect. The bridge word is covenant (meaning a binding relationship sealed by promise).',
            'God makes covenants step by step across history: promising Noah never to destroy the earth by flood (Genesis 9), promising Abraham a family to bless all nations (Genesis 12), giving Israel Torah at Sinai, promising David an eternal kingdom (2 Samuel 7), and fulfilling every promise through Jesus’ New Covenant (Luke 22:20).',
          ],
          'adult-intermediate': [
            'Ancient Near Eastern treaties fell into two main categories: royal grants (unconditional promises given by a sovereign king, like God’s covenants with Noah, Abraham, and David) and suzerain-vassal treaties (conditional loyalty agreements like Mount Sinai).',
            'When Israel repeatedly broke the Sinai terms, prophets like Jeremiah (31:31–34) and Ezekiel (36:25–27) announced a New Covenant where God would write His law directly on human hearts by His Spirit.',
          ],
          'adult-advanced': [
            'Biblical theology traces progressive covenantal unity across five canonical administrations: Creation/Noahic preservation (common grace), Abrahamic promise (Genesis 12, 15, 17), Mosaic Sinai administration (Exodus 19–24), Davidic royal covenant (2 Samuel 7), and the New Covenant inaugurated in Christ’s blood (Luke 22:20; Hebrews 8–9).',
            'Notably, in Genesis 15:17, God alone passes between the severed animal pieces in the smoking firepot—accepting the covenant curse upon Himself, foreshadowing Calvary.',
          ],
        },
        diveDeeperNote: 'Explore our interactive Covenant Timeline diagram in the visual panel to inspect each era’s dates and key passages.',
      },
      {
        title: '2. Why Covenant Anchors Hope Today',
        focusLabel: 'Unshakable Steadfastness',
        paragraphsByAge: {
          teens: [
            'Feelings fluctuate daily, and human promises get broken. Covenant hope means your security rests on God’s character—not on having a flawless week.',
            'Just as God hung His bow in the clouds as a visual guarantee to Noah, Christ gives believers the Lord’s Table as a tangible reminder: "This cup is the new covenant in my blood."',
          ],
          'adult-beginner': [
            'Because God’s covenant faithfulness depends on His unchanging character, seasons of confusion or personal failure do not erase His promises.',
            'Reading Scripture with covenant lenses helps connect Genesis and Noah directly to the Gospels and Paul’s letters.',
          ],
          'adult-intermediate': [
            'Notice how Isaiah 54:9–10 cites the "days of Noah" to comfort exiles fearing God had abandoned them: "Though the mountains be shaken... my covenant of peace shall not be removed."',
            'Every Old Testament covenant finds its "Yes" and "Amen" in Jesus Christ (2 Corinthians 1:20).',
          ],
          'adult-advanced': [
            'Hebrews 8:6–13 demonstrates that the New Covenant does not discard the Old Testament’s moral telos; rather, Christ’s high-priestly mediation accomplishes the inward transformation and definitive forgiveness Jeremiah 31 foresaw.',
          ],
        },
        diveDeeperNote: 'Pair this lesson with Genesis 9:13 and Ephesians 2:8 in the Memory Arena.',
      },
    ],
    keyTerms: [
      { term: 'בְּרִית', language: 'Hebrew', transliteration: 'berit', meaning: 'Covenant—a binding relational oath of faithfulness.' },
      { term: 'διαθήκη', language: 'Greek', transliteration: 'diatheke', meaning: 'Covenant or testament; used in the Septuagint and New Testament.' },
    ],
    checkQuestion: {
      prompt: 'How do biblical covenants connect the Old and New Testaments?',
      options: [
        'God’s progressive covenants with Noah, Abraham, Israel, and David lead forward and find fulfillment in Jesus’ New Covenant',
        'Each covenant cancels and forgets everything that happened before it',
        'Covenants appear only in the Book of Genesis',
      ],
      correctIndex: 0,
      explanation: 'Covenants form the continuous backbone of Scripture, advancing God’s redemptive promise from Genesis through Jesus Christ.',
    },
    relatedStoryIds: ['noahs-ark', 'david-goliath', 'armor-of-grace'],
    scholarlySources: [
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'Sandra L. Richter, The Epic of Eden (IVP Academic)',
        keyInsight: 'Maps Ancient Near Eastern suzerain-vassal and royal-grant treaty structures across Noah, Abraham, Sinai, David, and Christ.',
      },
      {
        sourceType: 'Peer-Reviewed Journal',
        citation: 'Richard B. Hays / Journal of Biblical Literature Studies on New Covenant Fulfillment',
        keyInsight: 'Traces how Jeremiah 31 and Isaiah 54 anchor New Testament confidence in God’s irrevocable covenant fidelity.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Believe?',
      scholarlyFocus: 'Unconditional Royal Grants vs. Conditional Covenants Across Scripture (Gen 9; Gen 15; Jer 31)',
      promptText:
        'Biblical covenants are lifelong bonds of loyalty—not consumer contracts with exit clauses—and in Genesis 15 God alone walks between the severed pieces, absorbing the oath Himself. How does grounding hope in God’s covenant character reshape how you respond when trust is strained or human promises fail?',
    },
    rabbitTrailStarters: [
      'Would you like to explore the ancient Near Eastern treaty ceremony behind Genesis 15’s smoking firepot and flaming torch?',
      'Would you like to learn more about the contrast between Sinai’s conditional treaty and Jeremiah 31’s "law written on the heart"?',
      'Would you like to explore how 2 Samuel 7’s promise to David connects to Jesus in Luke 1 and Luke 22:20?',
    ],
  },
  {
    id: 'topic-creation-human-dignity',
    title: 'Creation, Science & Human Dignity',
    category: 'Scripture & Hermeneutics',
    subtitle: 'Reading Genesis 1 carefully in its ancient context—and what "Image of God" means for humanity and creation.',
    estimatedMinutes: 7,
    keywords: ['creation', 'genesis', 'science', 'image of god', 'dignity', 'stewardship', 'environment', 'day', 'cosmos'],
    scriptureBooks: ['Genesis 1:1–31', 'Psalm 19:1–4', 'Psalm 8:3–6'],
    anchorVerseRef: 'Genesis 1:1',
    anchorText: {
      ESV: 'In the beginning, God created the heavens and the earth.',
      NIV: 'In the beginning God created the heavens and the earth.',
      NRSVUe: 'When God began to create the heavens and the earth, the earth was complete chaos, and darkness covered the face of the deep, while a wind from God swept over the face of the waters.',
      NASB: 'In the beginning God created the heavens and the earth.',
      MSG: 'First this: God created the Heavens and Earth—all you see, all you don’t see.',
    },
    visualKind: 'diagram-sanctuary',
    visualCaption:
      'Genesis 1 depicts the cosmos as God’s ordered, good sanctuary—culminating in seventh-day Sabbath rest where Creator dwells with creation.',
    authorshipContext:
      'Genesis 1:1–2:3 opens the Torah, contrasting Ancient Near Eastern creation myths with monotheistic creation and human dignity.',
    stages: [
      {
        title: '1. Asking the Questions Genesis 1 Actually Asks',
        focusLabel: 'Who & Why Before How',
        paragraphsByAge: {
          teens: [
            'Sometimes people treat Genesis 1 and science textbooks as enemies fighting over the exact same question. Yet ancient Israelites weren’t asking about chemical formulas or telescope wavelengths—they were surrounded by empires claiming the world was made by warring gods and humans were disposable slaves.',
            'Genesis 1 answers the ultimate questions of Who and Why: One good God created everything deliberately, nothing in nature is a rival deity, and every person carries royal dignity as God’s image-bearer.',
          ],
          'adult-beginner': [
            'Approaching Genesis 1 thoughtfully starts by asking what the original writer intended to teach. Rather than modern engineering blueprints, Genesis 1 gives us an awe-filled proclamation of God’s sovereignty, order, and generosity.',
            'Notice how Psalm 19 celebrates creation too: "The heavens declare the glory of God." Studying nature carefully and reading Scripture humbly both honor the same Creator.',
          ],
          'adult-intermediate': [
            'Throughout church history—long before modern scientific debates—thinkers like Augustine and Basil noted the literary and theological artistry of Genesis 1’s six-day framework leading to Sabbath rest.',
            'Recognizing the cosmic sanctuary motif (Days 1–3 forming sacred spaces; Days 4–6 placing rulers and inhabitants; Day 7 divine enthronement and rest) keeps readers anchored in the chapter’s primary message: creation belongs to God and is made for worship and stewardship.',
          ],
          'adult-advanced': [
            'Linguistically, Genesis 1:1–3 allows both an absolute beginning ("In the beginning, God created...") and a dependent temporal clause (NRSVUe: "When God began to create..."), while affirming elsewhere unambiguous creatio ex nihilo (John 1:3; Hebrews 11:3).',
            'Crucially, the Hebrew word yom ("day") participates in a structured six-plus-one liturgical pattern contrasting Marduk’s cosmic slaughter in Enuma Elish with peaceful spoken order.',
          ],
        },
        diveDeeperNote: 'Compare Genesis 1 with Job 38–39 and Psalm 104 to see Israel’s poetic wonder at zoology, meteorology, and creation.',
      },
      {
        title: '2. Imago Dei & Care for Creation',
        focusLabel: 'Stewardship, Not Exploitation',
        paragraphsByAge: {
          teens: [
            'Being made in God’s image means two huge things at once: first, every person you meet—regardless of background, disability, or popularity—carries sacred worth. Second, caring for the earth, animals, and communities is part of honoring the Artist who made them.',
          ],
          'adult-beginner': [
            'In Genesis 1:26–28, "dominion" means responsible caretaking on God’s behalf—like a faithful gardener tending a king’s estate (expanded in Genesis 2:15: "to work it and keep it").',
            'Because God called the physical world "very good," Christian faith values human bodies, daily work, art, and care for the environment.',
          ],
          'adult-intermediate': [
            'In the Ancient Near East, only the pharaoh or emperor was called the "image of god." Genesis 1 democratizes royal dignity across all humanity—male and female alike—founding biblical ethics for protecting the vulnerable (Genesis 9:6; James 3:9).',
          ],
          'adult-advanced': [
            'Reformed and classical theology identifies the Imago Dei not merely in a single human faculty (reason alone), but holistically as structural, relational, and functional representation—fulfilled perfectly in Christ, "the image of the invisible God" (Colossians 1:15).',
          ],
        },
        diveDeeperNote: 'Open Story 1 ("In the Beginning") to compare all 5 translations of Genesis 1:1.',
      },
    ],
    keyTerms: [
      { term: 'צֶלֶם', language: 'Hebrew', transliteration: 'tselem', meaning: 'Image or royal representative statue (Genesis 1:27).' },
      { term: 'טוֹב מְאֹד', language: 'Hebrew', transliteration: 'tov me’od', meaning: '"Very good"—affirming the goodness of material creation (1:31).' },
    ],
    checkQuestion: {
      prompt: 'In Genesis 1, what does being made in the "image of God" teach?',
      options: [
        'Every human being carries God-given dignity and a calling to care wisely for creation',
        'Only ancient kings and priests bear God’s image',
        'The physical world has no value to God',
      ],
      correctIndex: 0,
      explanation: 'Genesis 1:27–28 gives every man and woman shared dignity as God’s image-bearers and stewards of a "very good" world.',
    },
    relatedStoryIds: ['creation-garden'],
    scholarlySources: [
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'John H. Walton, The Lost World of Genesis One & Genesis (NIVAC)',
        keyInsight: 'Distinguishes ancient cosmic-temple functional questions ("Who and Why") from modern material-mechanism questions.',
      },
      {
        sourceType: 'Academic Commentary',
        citation: 'Gordon J. Wenham, Genesis 1–15 (Word Biblical Commentary)',
        keyInsight: 'Clarifies how radah ("rule") and Genesis 2:15 ("work and keep") define human dominion as priestly-royal caretaking, not exploitation.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Think?',
      scholarlyFocus: 'Ancient Near Eastern Cosmology, Science Dialogue & Human Dignity (Gen 1–2; Ps 8)',
      promptText:
        'If Genesis 1 addresses Who created the cosmos and Why all humanity carries royal dignity rather than acting as a modern physics manual, which unnecessary conflicts fall away—and what deeper moral claims about human equality and creation care become harder to ignore?',
    },
    rabbitTrailStarters: [
      'Would you like to explore how early church thinkers like Augustine of Hippo read Genesis 1 long before Darwin?',
      'Would you like to learn more about the Hebrew verbs "work" (abad) and "keep" (shamar) in Genesis 2:15’s caretaking mandate?',
      'Would you like to explore how Psalm 104 turns Genesis 1’s six creation days into worship poetry about animals and oceans?',
    ],
  },
  {
    id: 'topic-prayer-pressure',
    title: 'Prayer, Rhythms & Faith Under Pressure',
    category: 'Life & Discipleship',
    subtitle: 'Learning from Daniel’s daily prayer habit and Jesus’ steady rhythms when culture pushes back.',
    estimatedMinutes: 6,
    keywords: ['prayer', 'daniel', 'lions', 'habits', 'pressure', 'peer pressure', 'work', 'integrity', 'worship'],
    scriptureBooks: ['Daniel 6:1–23', 'Luke 5:16', 'Psalm 55:17'],
    anchorVerseRef: 'Proverbs 3:5',
    anchorText: {
      ESV: 'Trust in the LORD with all your heart, and do not lean on your own understanding.',
      NIV: 'Trust in the LORD with all your heart and lean not on your own understanding.',
      NRSVUe: 'Trust in the LORD with all your heart, and do not rely on your own insight.',
      NASB: 'Trust in the LORD with all your heart And do not lean on your own understanding.',
      MSG: 'Trust GOD from the bottom of your heart; don’t try to figure out everything on your own.',
    },
    visualKind: 'map-ane',
    visualCaption:
      'Nearly 900 miles east of Jerusalem in Babylon, Daniel anchored his exile in three-times-daily prayer facing home—building integrity before crisis struck.',
    mapCallouts: [
      { label: 'Babylon', detail: 'Daniel’s administrative post under Babylonian and Persian kings.', xPercent: 68, yPercent: 52 },
      { label: 'Jerusalem', detail: 'Direction Daniel faced when praying (1 Kings 8:48; Daniel 6:10).', xPercent: 28, yPercent: 58 },
    ],
    authorshipContext:
      'Daniel 6 (written in Aramaic) shows how Jewish exiles maintained faithful prayer and civic excellence under foreign empires.',
    stages: [
      {
        title: '1. Crisis Reveals Pre-Built Habits',
        focusLabel: '"As He Had Done Previously"',
        paragraphsByAge: {
          teens: [
            'Look at four crucial words in Daniel 6:10: "as he had done previously." Daniel didn’t scramble to start praying when the royal ban hit—he already had a steady, unshakeable rhythm with God three times a day.',
            'Faith under pressure isn’t built in the middle of an emergency; it’s built in quiet ordinary Tuesdays.',
          ],
          'adult-beginner': [
            'When Daniel learned that praying to God now carried a death sentence, he didn’t hold a loud protest or invent a new stunt. He went home, knelt by his upstairs window as usual, and gave thanks to God.',
            'Notice that Daniel gave thanks even on the day a trap was signed against him. Daily prayer trains our hearts to remember who is truly on the throne before headlines or workplace pressures hit.',
          ],
          'adult-intermediate': [
            'Daniel 6 models two complementary virtues for believers in pluralistic workplaces: first, unimpeachable civic excellence (his rivals found "no ground for complaint or any corruption," 6:4); second, clear moral boundaries when human decrees conflict with loyalty to God.',
            'Notice too how the Gospels mirror this rhythm: Luke 5:16 notes Jesus "would withdraw to desolate places and pray" even when crowds pressed around Him.',
          ],
          'adult-advanced': [
            'Daniel’s threefold daily posture (facing Jerusalem, giving thanks, petitioning) bridges Solomon’s temple theology (1 Kings 8:46–50) with post-exilic synagogue prayer (cf. Psalm 55:17; Didache 8).',
            'When earthly power demands ultimate worship (Daniel 3 and 6), faithful obedience takes the form of nonviolent, prayerful perseverance rather than armed rebellion—entrusting vindication to God.',
          ],
        },
        diveDeeperNote: 'Compare Daniel 6:4–10 with Acts 5:29 ("We must obey God rather than men").',
      },
      {
        title: '2. Building a Sustainable Rhythm',
        focusLabel: 'Simple Daily Anchors',
        paragraphsByAge: {
          teens: [
            'You don’t need a complicated two-hour routine. Try anchoring three brief pauses to things you already do: a morning prayer before checking your phone, a midday pause at lunch, and an evening gratitude reflection before sleep.',
          ],
          'adult-beginner': [
            'Consistent spiritual habits thrive on simplicity rather than intensity. A short Psalm at breakfast, a quiet prayer commute, or thanking God before dinner steadily re-centers an anxious week.',
          ],
          'adult-intermediate': [
            'Ancient believers used structured prayer rhythms ("Fixed-Hour Prayer") not as rigid legalism, but as scaffolding freeing the mind from constant distraction—a practice still deeply restorative in busy modern workweeks.',
          ],
          'adult-advanced': [
            'Integrating Scripture meditation (lectio), thanksgiving (eucharistia), and intercession aligns daily habit formation with Paul’s exhortation to "pray without ceasing" (1 Thessalonians 5:17).',
          ],
        },
        diveDeeperNote: 'Open "Daniel Prays With Bold Faith" to inspect the Babylonian court context and Aramaic terms.',
      },
    ],
    keyTerms: [
      { term: 'מְהֵימַן', language: 'Aramaic', transliteration: 'meheman', meaning: 'Trustworthy and faithful in public duty (Daniel 6:4).' },
      { term: 'הוֹדָה', language: 'Aramaic', transliteration: 'hodah', meaning: 'Giving thanks and praise—Daniel’s very first response to crisis (6:10).' },
    ],
    checkQuestion: {
      prompt: 'What phrase in Daniel 6:10 reveals the secret to Daniel’s courage under pressure?',
      options: [
        'He prayed and gave thanks "as he had done previously," showing lifelong daily faithfulness',
        'He hid in a cave until the 30-day law expired',
        'He debated the king’s advisors until midnight',
      ],
      correctIndex: 0,
      explanation: 'Daniel’s steady habit of praying three times daily long before the crisis equipped him to stand firm without panic.',
    },
    relatedStoryIds: ['daniel-lions', 'david-goliath'],
    scholarlySources: [
      {
        sourceType: 'Academic Commentary',
        citation: 'Carol A. Newsom, Daniel: A Commentary (Old Testament Library)',
        keyInsight: 'Examines exilic liturgical habits in Daniel 6:10 as a form of peaceful spiritual resistance inside imperial power.',
      },
      {
        sourceType: 'Academic Commentary',
        citation: 'Tremper Longman III, Daniel (NIV Application Commentary)',
        keyInsight: 'Connects Daniel’s public integrity (6:4) and three-times-daily prayer with Christian ethics in pluralistic workplaces.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Think?',
      scholarlyFocus: 'Formative Habits Before Crisis & Nonviolent Fidelity (Dan 6:4–10; Luke 5:16)',
      promptText:
        'Daniel gave thanks by his window "as he had done previously" on the very day a death decree passed, and Luke 5:16 notes Jesus regularly withdrew to quiet places to pray. What daily rhythms actually anchor your inner life before pressure hits, and where does modern busyness quietly crowd them out?',
    },
    rabbitTrailStarters: [
      'Would you like to explore how fixed-hour prayer (morning, noon, evening) developed from Psalms and Daniel into the early church?',
      'Would you like to learn more about Luke’s pattern of Jesus withdrawing to "desolate places" right before major decisions?',
      'Would you like to explore why Daniel began with thanksgiving (hodah) even before petitioning for rescue?',
    ],
  },
  {
    id: 'topic-good-shepherd-leadership',
    title: 'The Good Shepherd & Servant Leadership',
    category: 'Theology & Doctrine',
    subtitle: 'How Israel’s shepherd kingship and Jesus’ "I Am" teaching redefine leadership, belonging, and care.',
    estimatedMinutes: 6,
    keywords: ['shepherd', 'leadership', 'jesus', 'psalm 23', 'john 10', 'ezekiel 34', 'david', 'belonging', 'care'],
    scriptureBooks: ['Psalm 23:1–6', 'Ezekiel 34:11–16', 'John 10:11–18'],
    anchorVerseRef: 'John 10:11',
    anchorText: {
      ESV: 'I am the good shepherd. The good shepherd lays down his life for the sheep.',
      NIV: 'I am the good shepherd. The good shepherd lays down his life for the sheep.',
      NRSVUe: 'I am the good shepherd. The good shepherd lays down his life for the sheep.',
      NASB: 'I am the good shepherd; the good shepherd lays down His life for the sheep.',
      MSG: 'I am the Good Shepherd. The Good Shepherd puts the sheep before himself, sacrifices himself if necessary.',
    },
    visualKind: 'map-galilee',
    visualCaption:
      'From Bethlehem’s Judean hills to Jerusalem’s Temple courts, Scripture contrasts selfish rulers with the Shepherd-King who knows His flock by name.',
    authorshipContext:
      'Connects David’s royal Psalms, Ezekiel’s exilic prophecy (6th century BCE), and John’s Gospel (late 1st century CE).',
    stages: [
      {
        title: '1. From Ezekiel 34 to John 10',
        focusLabel: 'Prophetic Fulfillment',
        paragraphsByAge: {
          teens: [
            'Most leaders in power use people to protect themselves; Jesus lays down His life to protect people. When Jesus says, "I am the good shepherd," He isn’t painting a soft greeting-card image—He’s claiming an Old Testament prophecy where God promised to personally rescue people let down by corrupt leaders.',
          ],
          'adult-beginner': [
            'Long before Jesus walked in Jerusalem, Israel’s prophets pictured good leaders as caring shepherds and selfish rulers as harsh hirelings. In Ezekiel 34, God promised to step in personally: "I myself will be the shepherd of my sheep."',
            'When Jesus declares in John 10:11, "I am the good shepherd," He reveals that God’s promised rescue has arrived in person—one who knows each sheep individually and refuses to flee when danger comes.',
          ],
          'adult-intermediate': [
            'Tracing the shepherd motif across the canon reveals profound unity: Moses was called from tending flocks in Midian; David was anointed straight from Bethlehem’s sheepfolds; Psalm 23 prayed that YHWH Himself is Israel’s true Shepherd; and Jesus unites divine shepherdship with Davidic kingship.',
          ],
          'adult-advanced': [
            'John 10:11–18 weaves two distinct Greek concepts: the voluntary self-sacrifice of the poimen ho kalos (vv. 11, 15, 17–18) and mutual intimate knowledge ("I know my own and my own know me, just as the Father knows me," vv. 14–15)—grounding pastoral care in the inner love of the Trinity.',
          ],
        },
        diveDeeperNote: 'Read Ezekiel 34:11–16 right before John 10:1–18 to hear every Old Testament echo.',
      },
      {
        title: '2. Leadership as Sacrificial Care',
        focusLabel: 'Mark 10:45 & 1 Peter 5',
        paragraphsByAge: {
          teens: [
            'Whether you’re a team captain, older sibling, club officer, or friend, Jesus’ leadership style flips clout-chasing upside down: real authority serves, protects, and knows people’s names.',
          ],
          'adult-beginner': [
            'Jesus tells His disciples that great leaders don’t boss people around—they serve like a shepherd who protects the vulnerable and seeks anyone drifting away.',
          ],
          'adult-intermediate': [
            'First Peter 5:2–4 applies Jesus’ "Chief Shepherd" model directly to elders and mentors: "shepherd the flock... not domineering over those in your charge, but being examples."',
          ],
          'adult-advanced': [
            'Biblical leadership replaces Greco-Roman honor-shame patronage with cruciform stewardship, where authority is authenticated exclusively through self-giving love (Mark 10:42–45).',
          ],
        },
        diveDeeperNote: 'Explore "Jesus the Good Shepherd & Lost Lamb" in Stories for audio narration and quiz.',
      },
    ],
    keyTerms: [
      { term: 'ποιμήν', language: 'Greek', transliteration: 'poimen', meaning: 'Shepherd, pastor, and guardian of the flock (John 10:11).' },
      { term: 'רָעָה', language: 'Hebrew', transliteration: 'ra’ah', meaning: 'To shepherd, pasture, tend, or befriend (Psalm 23:1).' },
    ],
    checkQuestion: {
      prompt: 'In John 10:11–14, how does Jesus contrast the Good Shepherd with a hired hand?',
      options: [
        'The Good Shepherd knows His sheep personally and lays down His life for them, whereas a hired hand flees when danger arrives',
        'The Good Shepherd stays inside the city while hirelings watch the hills',
        'The hired hand owns the sheep permanently',
      ],
      correctIndex: 0,
      explanation: 'Jesus stresses personal, sacrificial love—willingly giving His life rather than abandoning the flock under threat.',
    },
    relatedStoryIds: ['good-shepherd', 'david-goliath'],
    scholarlySources: [
      {
        sourceType: 'Academic Commentary',
        citation: 'Craig S. Keener, The Gospel of John: A Commentary (Baker Academic)',
        keyInsight: 'Establishes the Old Testament shepherd-king backdrop (Ezekiel 34; Psalm 23) behind John 10:11–18.',
      },
      {
        sourceType: 'Academic Commentary',
        citation: 'Karen H. Jobes, 1 Peter (Baker Exegetical Commentary on the New Testament)',
        keyInsight: 'Applies Jesus’ "Chief Shepherd" self-giving model to humble, non-domineering servant leadership in 1 Peter 5:1–4.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Believe?',
      scholarlyFocus: 'Cruciform Leadership vs. Domineering Authority (Ezek 34; John 10; 1 Pet 5)',
      promptText:
        'Compare Ezekiel 34’s critique of self-feeding leaders with John 10 and 1 Peter 5:2–4 ("not domineering over those in your charge"). In the spaces where you hold influence—family, work, church, or community—what would leading like an owner-shepherd rather than a hired hand actually cost you?',
    },
    rabbitTrailStarters: [
      'Would you like to explore how Moses, David, and Amos all moved directly from literal shepherding into spiritual leadership?',
      'Would you like to learn more about Mark 10:42–45 where Jesus turns Roman power hierarchies upside down?',
      'Would you like to explore the mutual-knowledge wording of John 10:14–15 ("just as the Father knows me")?',
    ],
  },
  {
    id: 'topic-reading-genres',
    title: 'Reading Biblical Genres: Story, Poetry & Letters',
    category: 'Scripture & Hermeneutics',
    subtitle: 'Why reading a Psalm differently from a Gospel or Epistle prevents confusion and deepens understanding.',
    estimatedMinutes: 7,
    keywords: ['genres', 'hermeneutics', 'poetry', 'psalms', 'parables', 'letters', 'epistles', 'narrative', 'interpret', 'context'],
    scriptureBooks: ['Psalm 23:1–4', 'Luke 10:25–37', 'Ephesians 4:1'],
    anchorVerseRef: '2 Timothy 2:15',
    anchorText: {
      ESV: 'Do your best to present yourself to God as one approved, a worker who has no need to be ashamed, rightly handling the word of truth.',
      NIV: 'Do your best to present yourself to God as one approved, a worker who does not need to be ashamed and who correctly handles the word of truth.',
      NRSVUe: 'Do your best to present yourself to God as one approved by him, a worker who has no need to be ashamed, rightly explaining the word of truth.',
      NASB: 'Be diligent to present yourself approved to God as a worker who does not need to be ashamed, accurately handling the word of truth.',
      MSG: 'Concentrate on doing your best for God, work you won’t be ashamed of, laying out the truth plain and simple.',
    },
    visualKind: 'diagram-literary-structure',
    visualCaption:
      'Every literary genre in Scripture communicates truth differently—Narrative reports history, Poetry sings imagery and parallelism, Parables provoke conscience, and Epistles argue doctrine into practice.',
    authorshipContext:
      'Covers the main literary forms across all 66 books of Scripture—essential tools for independent adult and teen Bible reading.',
    stages: [
      {
        title: '1. Context & Genre Prevent Misreading',
        focusLabel: 'Rightly Handling the Word',
        paragraphsByAge: {
          teens: [
            'You wouldn’t read a text message from a friend the same way you read song lyrics or a history textbook. The Bible is a library containing historical stories, ancient songs (Psalms), pithy proverbs (general wisdom, not magic guarantees), parables, and personal letters.',
            'Asking three quick questions before reading any passage—Who wrote this? Who received it? And what type of writing is it?—instantly clears up half the confusion people have with Scripture.',
          ],
          'adult-beginner': [
            'Many Bible misunderstandings happen when readers treat poetry like a legal contract or pull one single sentence out of a letter without reading the paragraph around it.',
            'When reading Narrative (like Genesis or Mark), ask what the story reveals about God’s character rather than assuming every human character’s mistake is approved. When reading Poetry (Psalms), savor imagery and emotional honesty. When reading Letters (Ephesians), trace the author’s "therefore" to see how theology drives daily life.',
          ],
          'adult-intermediate': [
            'Hebrew poetry relies not on rhyme at the end of lines, but on parallelism—echoing, sharpening, or contrasting ideas across two half-lines (e.g., Psalm 23:1–2). Understanding parallelism stops us from pressing poetic metaphors into wooden literalism.',
            'Likewise, New Testament Epistles are occasional documents addressing real church situations (Galatia, Corinth, Ephesus). Tracing the overarching flow—especially Paul’s indicative-to-imperative hinge ("Therefore...")—unlocks the letter’s intended meaning.',
          ],
          'adult-advanced': [
            'Sound grammatical-historical hermeneutics honors both literary genre and canonical context. Proverbs represent wisdom principles (general patterns of moral order, not unconditional promises); Parables typically pivot on one or two sharp narrative contrasts designed to unsettle audience assumptions; Apocalyptic (Daniel 7–12; Revelation) employs symbolic visions drawn from Old Testament prophets to unveil heavenly perspective on earthly crises.',
          ],
        },
        diveDeeperNote: 'Whenever you see "Therefore" in Paul’s letters (e.g., Romans 12:1 or Ephesians 4:1), look backward at the previous chapters to see why!',
      },
      {
        title: '2. Three Questions for Any Passage',
        focusLabel: 'Observation → Context → Application',
        paragraphsByAge: {
          teens: [
            'Next time you open any chapter of the Bible, run a quick 3-step scan: (1) What does it literally say? (2) What did it mean to the original audience back then? (3) How does that truth speak into my world today?',
          ],
          'adult-beginner': [
            'Try reading a full paragraph or chapter rather than isolated single verses. Notice who is speaking, what problem they are facing, and how the passage points toward God’s grace and character.',
          ],
          'adult-intermediate': [
            'Inductive study pairs careful observation (repeated words, connectors like "but," "for," "so that"), historical-cultural interpretation, and faithful contemporary application across your household and vocation.',
          ],
          'adult-advanced': [
            'Integrating literary micro-analysis (syntax, discourse markers, chiasm) with redemptive-historical macro-context ensures every passage is read faithfully on its own terms and within the unified witness of Scripture.',
          ],
        },
        diveDeeperNote: 'Use the "Dive Deeper" button inside any Bible story to practice these exact observation tools.',
      },
    ],
    keyTerms: [
      { term: 'ὀρθοτομέω', language: 'Greek', transliteration: 'orthotomeo', meaning: '"Rightly handling / cutting straight" (2 Tim 2:15)—careful, faithful interpretation.' },
      { term: 'מָשָׁל', language: 'Hebrew', transliteration: 'mashal', meaning: 'Proverb, parable, or evocative wisdom comparison.' },
    ],
    checkQuestion: {
      prompt: 'Why is identifying a passage’s literary genre (such as narrative, poetry, proverb, or letter) important?',
      options: [
        'It helps readers honor how the original author communicated—reading imagery as poetry, arguments as letters, and history as narrative',
        'It lets readers skip half the Old Testament',
        'It means every chapter has no historical context',
      ],
      correctIndex: 0,
      explanation: 'Recognizing genre prevents misreading poetic imagery, wisdom proverbs, or situational epistles out of context.',
    },
    relatedStoryIds: ['good-samaritan', 'armor-of-grace', 'creation-garden'],
    scholarlySources: [
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'Gordon D. Fee & Douglas Stuart, How to Read the Bible for All Its Worth (Zondervan Academic)',
        keyInsight: 'Articulates standard grammatical-historical hermeneutics across Narrative, Poetry, Wisdom, Parables, and Epistles.',
      },
      {
        sourceType: 'Contemporary Scholarship',
        citation: 'Kevin J. Vanhoozer, Is There a Meaning in This Text? & Robert Alter, The Art of Biblical Poetry',
        keyInsight: 'Demonstrates how honoring Hebrew parallelism and authorial communicative intent prevents flattening Scripture into proof-texts.',
      },
    ],
    openEndedPrompt: {
      headingQuestion: 'What do you Think?',
      scholarlyFocus: 'Literary Genre, Authorial Intent & Honest Self-Scrutiny (2 Tim 2:15)',
      promptText:
        'It is surprisingly easy to hunt for isolated proof-texts that confirm what we already prefer instead of reading whole chapters within their literary genre and setting. When have you seen a passage come alive—or challenge an old assumption—once you read its surrounding context and genre?',
    },
    rabbitTrailStarters: [
      'Would you like to explore how Hebrew poetry’s "parallelism" (echoing and sharpening two half-lines) shapes the Psalms?',
      'Would you like to learn more about how Proverbs teach general wisdom patterns rather than mechanical guarantees?',
      'Would you like to explore Paul’s indicative-to-imperative "Therefore" structure in Romans 12:1 and Ephesians 4:1?',
    ],
  },
];
