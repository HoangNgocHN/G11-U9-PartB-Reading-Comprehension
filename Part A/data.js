// =============================================================================
//TODO     data.js — Du lieu bai doc va cau hinh
// =============================================================================
//
// PASSAGE: Social Problems Facing Teens in the US Today
// Grade 11 — Unit 9: Social Issues
// =============================================================================

var PASSAGE = {
  meta: {
    passageId: "g11-u9-social-problems",
    title: "Social Problems Facing Teens in the US Today",
    subtitle: "Grade 11 – Unit 9: Social Issues",
    unit: "G11 · Unit 9",
    grade: "Reading",
    audioFile: "Part A/Para-1.mp3",
    estimatedDuration: null,
    imageFile: "Part A/Image-A.jpg",
  },

  // ─── Mang tu ─────────────────────────────────────────────────────────────
  words: [
    // ── Title ────────────────────────────────────────────────────────────
    // indices 0–7
    { w: "SOCIAL", hl: "header" },
    { w: "PROBLEMS", hl: "header" },
    { w: "FACING", hl: "header" },
    { w: "TEENS", hl: "header" },
    { w: "IN", hl: "header" },
    { w: "THE", hl: "header" },
    { w: "US", hl: "header" },
    { w: "TODAY", hl: "header" },

    // ── Subtitle ─────────────────────────────────────────────────────────
    // indices 8–15
    { w: "Top", p: "soft", hl: "subtitle" },
    { w: "problems", hl: "subtitle" },
    { w: "teens", hl: "subtitle" },
    { w: "see", hl: "subtitle" },
    { w: "among", hl: "subtitle" },
    { w: "their", hl: "subtitle" },
    { w: "peers", hl: "subtitle" },
    { w: "(%)", hl: "subtitle" },

    // ── Intro paragraph ──────────────────────────────────────────────────

    // Sentence 1: indices 16–35
    { w: "In", p: true },
    { w: "many" },
    { w: "countries", hl: "noun" },
    { w: "around" },
    { w: "the" },
    { w: "world," },
    { w: "it" },
    { w: "is" },
    { w: "not" },
    { w: "easy", hl: "adj" },
    { w: "growing", hl: "verb" },
    { w: "up" },
    { w: "because" },
    { w: "teens" },
    { w: "are" },
    { w: "dealing", hl: "verb" },
    { w: "with" },
    { w: "many" },
    { w: "social", hl: "adj" },
    { w: "issues." },

    // Sentence 2: indices 36–58
    { w: "A" },
    { w: "study", hl: "noun" },
    { w: "carried", hl: "verb" },
    { w: "out" },
    { w: "by" },
    { w: "a" },
    { w: "famous", hl: "adj" },
    { w: "research" },
    { w: "centre", hl: "noun" },
    { w: "in" },
    { w: "the" },
    { w: "US" },
    { w: "found", hl: "verb" },
    { w: "out" },
    { w: "that" },
    { w: "the" },
    { w: "following" },
    { w: "were" },
    { w: "among" },
    { w: "the" },
    { w: "most" },
    { w: "serious", hl: "adj" },
    { w: "ones." },

    // ── Anxiety and depression section ───────────────────────────────────

    // Header: indices 59–61
    { w: "Anxiety", hl: "header", p: true },
    { w: "and", hl: "header" },
    { w: "depression:", hl: "header" },

    // Sentence 3: indices 62–73
    { w: "Seven", hl: "stat" },
    { w: "in", hl: "stat" },
    { w: "ten", hl: "stat" },
    { w: "teenagers", hl: "noun" },
    { w: "considered", hl: "verb" },
    { w: "them" },
    { w: "a" },
    { w: "serious", hl: "adj" },
    { w: "problem", hl: "noun" },
    { w: "among" },
    { w: "their" },
    { w: "peers." },

    // Sentence 4: indices 74–102
    { w: "The" },
    { w: "main", hl: "adj" },
    { w: "source", hl: "noun" },
    { w: "of" },
    { w: "teenagers'" },
    { w: "anxiety" },
    { w: "and" },
    { w: "depression" },
    { w: "was" },
    { w: "social", hl: "adj" },
    { w: "pressure,", hl: "noun" },
    { w: "such" },
    { w: "as" },
    { w: "the" },
    { w: "pressure" },
    { w: "to" },
    { w: "look" },
    { w: "good," },
    { w: "to" },
    { w: "fit", hl: "verb" },
    { w: "in" },
    { w: "social" },
    { w: "groups,", hl: "noun" },
    { w: "and" },
    { w: "to" },
    { w: "be" },
    { w: "good" },
    { w: "at" },
    { w: "sport." },

    // ── Bullying section ─────────────────────────────────────────────────

    // Header: index 103
    { w: "Bullying:", hl: "header", p: true },

    // Sentence 5: indices 104–125
    { w: "55%", hl: "stat" },
    { w: "said" },
    { w: "that" },
    { w: "bullying", hl: "noun" },
    { w: "was" },
    { w: "a" },
    { w: "major", hl: "adj" },
    { w: "problem" },
    { w: "for" },
    { w: "teenagers," },
    { w: "and" },
    { w: "around" },
    { w: "15%", hl: "stat" },
    { w: "admitted", hl: "verb" },
    { w: "that" },
    { w: "they" },
    { w: "had" },
    { w: "experienced", hl: "verb" },
    { w: "some" },
    { w: "form" },
    { w: "of" },
    { w: "cyberbullying.", hl: "noun" },

    // Sentence 6: indices 126–137
    { w: "Girls" },
    { w: "or" },
    { w: "younger", hl: "adj" },
    { w: "students", hl: "noun" },
    { w: "were" },
    { w: "more" },
    { w: "likely" },
    { w: "to" },
    { w: "be" },
    { w: "victims", hl: "noun" },
    { w: "of" },
    { w: "bullying." },

    // ── Poverty section ──────────────────────────────────────────────────

    // Header: index 138
    { w: "Poverty:", hl: "header", p: true },

    // Sentence 7: indices 139–153
    { w: "Four", hl: "stat" },
    { w: "out", hl: "stat" },
    { w: "of", hl: "stat" },
    { w: "10", hl: "stat" },
    { w: "teens" },
    { w: "said" },
    { w: "that" },
    { w: "poverty", hl: "noun" },
    { w: "was" },
    { w: "also" },
    { w: "a" },
    { w: "major", hl: "adj" },
    { w: "problem" },
    { w: "for" },
    { w: "them." },

    // Sentence 8: indices 154–172
    { w: "In" },
    { w: "fact," },
    { w: "about" },
    { w: "20%", hl: "stat" },
    { w: "of" },
    { w: "the" },
    { w: "teens" },
    { w: "in" },
    { w: "the" },
    { w: "survey", hl: "noun" },
    { w: "struggled", hl: "verb" },
    { w: "to" },
    { w: "live" },
    { w: "below" },
    { w: "the" },
    { w: "poverty" },
    { w: "line" },
    { w: "every" },
    { w: "day." },

    // Sentence 9: indices 173–194
    { w: "The" },
    { w: "survey" },
    { w: "results", hl: "noun" },
    { w: "suggest", hl: "verb" },
    { w: "that" },
    { w: "more" },
    { w: "support", hl: "noun" },
    { w: "should" },
    { w: "be" },
    { w: "provided", hl: "verb" },
    { w: "to" },
    { w: "help" },
    { w: "teenagers" },
    { w: "avoid", hl: "verb" },
    { w: "serious", hl: "adj" },
    { w: "social" },
    { w: "issues" },
    { w: "and" },
    { w: "enjoy" },
    { w: "a" },
    { w: "happier", hl: "adj" },
    { w: "life." },
  ],

  // ─── Timestamps thu cong (tuy chon) ──────────────────────────────────────
  manualTimestamps: [],

  // ─── Sentences ────────────────────────────────────────────────────────────
  sentences: [
    { start: 0,   end: 7   },  // SOCIAL PROBLEMS FACING TEENS IN THE US TODAY (title)
    { start: 8,   end: 15  },  // Top problems teens see among their peers (%) (subtitle)
    { start: 16,  end: 35  },  // In many countries… issues.
    { start: 36,  end: 58  },  // A study carried out… ones.
    { start: 59,  end: 61  },  // Anxiety and depression: (header)
    { start: 62,  end: 73  },  // Seven in ten… peers.
    { start: 74,  end: 102 },  // The main source… sport.
    { start: 103, end: 103 },  // Bullying: (header)
    { start: 104, end: 125 },  // 55% said… cyberbullying.
    { start: 126, end: 137 },  // Girls or younger… bullying.
    { start: 138, end: 138 },  // Poverty: (header)
    { start: 139, end: 153 },  // Four out of 10… them.
    { start: 154, end: 172 },  // In fact… day.
    { start: 173, end: 194 },  // The survey results… life.
  ],

  // ─── Calibration anchors ──────────────────────────────────────────────────
  calibrationAnchors: [
    { idx: 0,   label: "SOCIAL PROBLEMS FACING TEENS..." },
    { idx: 8,   label: "Top problems teens see..." },
    { idx: 16,  label: "In many countries around the world..." },
    { idx: 36,  label: "A study carried out..." },
    { idx: 59,  label: "Anxiety and depression..." },
    { idx: 62,  label: "Seven in ten teenagers..." },
    { idx: 103, label: "Bullying..." },
    { idx: 104, label: "55% said that bullying..." },
    { idx: 138, label: "Poverty..." },
    { idx: 139, label: "Four out of 10 teens..." },
    { idx: 173, label: "The survey results suggest..." },
  ],
};


// =============================================================================
//TODO    MODE_DATA — Data cho cac mode khac
// =============================================================================

var MODE_DATA = {

  // ─── Fill in the Blank ─────────────────────────────────────────────────────
  fillBlank: {
    levels: {
      1: {
        variants: {
          vocab: { label: '📝 Verbs only', gapTypes: ['verb'] },
          stats: { label: '📊 Statistics', gapTypes: ['stat'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
      2: {
        variants: {
          vocab: { label: '📝 Verbs + Adjectives', gapTypes: ['verb', 'adj'] },
          stats: { label: '📊 Statistics', gapTypes: ['stat'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
      3: {
        variants: {
          vocab: { label: '📝 All vocabulary', gapTypes: ['verb', 'noun', 'adj'] },
          stats: { label: '📊 Statistics', gapTypes: ['stat'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
      'hw': {
        variants: {
          vocab: { label: '📝 All vocabulary', gapTypes: ['verb', 'noun', 'adj'] },
          stats: { label: '📊 Statistics', gapTypes: ['stat'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
    },
  },



  //TODO ─── True / False / Not Given ──────────────────────────────────────────────
  tfng: {
    levels: {

      //* ── Level 1 — Basic recall ────────────────────────────────────────────
      1: {
        questions: [
          {
            id: 1,
            text: "Teens in all countries find it easy to grow up.",
            answer: "FALSE",
            explanation: "The text says 'it is not easy growing up because teens are dealing with many social issues.'",
            highlight: [22, 35],
          },
          {
            id: 2,
            text: "A research centre in the US conducted the study.",
            answer: "TRUE",
            explanation: "The text says 'A study carried out by a famous research centre in the US.'",
            highlight: [36, 47],
          },
          {
            id: 3,
            text: "Seven in ten teenagers thought anxiety and depression were serious.",
            answer: "TRUE",
            explanation: "'Seven in ten teenagers considered them a serious problem among their peers.'",
            highlight: [62, 73],
          },
          {
            id: 4,
            text: "More than half of teens said bullying was a major problem.",
            answer: "TRUE",
            explanation: "'55% said that bullying was a major problem for teenagers.'",
            highlight: [104, 111],
          },
          {
            id: 5,
            text: "Boys were more likely to be victims of bullying than girls.",
            answer: "NOT GIVEN",
            explanation: "The text says girls or younger students were more likely to be victims, but says nothing about boys specifically.",
            highlight: [126, 137],
          },
        ],
      },

      //* ── Level 2 — Inference & paraphrase ─────────────────────────────────
      2: {
        questions: [
          {
            id: 1,
            text: "Social pressure includes the need to look good and fit in social groups.",
            answer: "TRUE",
            explanation: "'the pressure to look good, to fit in social groups, and to be good at sport.'",
            highlight: [83, 102],
          },
          {
            id: 2,
            text: "Around 15% of teens had been cyberbullied.",
            answer: "TRUE",
            explanation: "'around 15% admitted that they had experienced some form of cyberbullying.'",
            highlight: [115, 125],
          },
          {
            id: 3,
            text: "The study was carried out by a university.",
            answer: "NOT GIVEN",
            explanation: "The text says 'a famous research centre' but does not say it was a university.",
            highlight: [36, 47],
          },
          {
            id: 4,
            text: "About 20% of the teens lived below the poverty line.",
            answer: "TRUE",
            explanation: "'about 20% of the teens in the survey struggled to live below the poverty line every day.'",
            highlight: [154, 172],
          },
          {
            id: 5,
            text: "The survey suggests that teenagers do not need more support.",
            answer: "FALSE",
            explanation: "'more support should be provided to help teenagers avoid serious social issues.'",
            highlight: [173, 194],
          },
        ],
      },

      //* ── Level 3 — Close reading & traps ──────────────────────────────────
      3: {
        questions: [
          {
            id: 1,
            text: "Anxiety and depression were the only problems that the study found.",
            answer: "FALSE",
            explanation: "The study also found bullying and poverty as serious problems.",
            highlight: [59, 61],
          },
          {
            id: 2,
            text: "The pressure to be good at sport was one source of teenagers' anxiety.",
            answer: "TRUE",
            explanation: "'the pressure to look good, to fit in social groups, and to be good at sport.'",
            highlight: [83, 102],
          },
          {
            id: 3,
            text: "All forms of bullying affected 55% of teenagers.",
            answer: "NOT GIVEN",
            explanation: "55% said bullying was a major problem, but the text doesn't say 55% experienced it.",
            highlight: [104, 111],
          },
          {
            id: 4,
            text: "Older students were more likely to be victims of bullying than younger ones.",
            answer: "FALSE",
            explanation: "The text says 'younger students were more likely to be victims of bullying.'",
            highlight: [126, 137],
          },
          {
            id: 5,
            text: "The survey was conducted in several countries around the world.",
            answer: "NOT GIVEN",
            explanation: "The text says 'a famous research centre in the US' but doesn't specify the countries surveyed.",
            highlight: [36, 47],
          },
        ],
      },

      // ── Homework — Micro-unit T/F from slides 39-42 ─────────────────────
      'hw': {
        questions: [
          // Slide 39 — Anxiety & Depression
          {
            id: 1,
            text: "Anxiety and depression are serious problems for teenagers.",
            answer: "TRUE",
            explanation: "'Seven in ten teenagers considered them a serious problem among their peers.'",
            highlight: [62, 73],
          },
          {
            id: 2,
            text: "Only a few teenagers think anxiety is a problem.",
            answer: "FALSE",
            explanation: "Seven in ten (70%) teenagers considered it serious — that is most, not a few.",
            highlight: [62, 65],
          },
          {
            id: 3,
            text: "Social pressure can cause anxiety.",
            answer: "TRUE",
            explanation: "'The main source of teenagers' anxiety and depression was social pressure.'",
            highlight: [74, 84],
          },
          {
            id: 4,
            text: "Teenagers do not care about social groups.",
            answer: "FALSE",
            explanation: "The text says the pressure 'to fit in social groups' is a source of anxiety — so they do care.",
            highlight: [93, 96],
          },
          // Slide 40 — Bullying
          {
            id: 5,
            text: "Bullying is a major problem for teenagers.",
            answer: "TRUE",
            explanation: "'55% said that bullying was a major problem for teenagers.'",
            highlight: [104, 111],
          },
          {
            id: 6,
            text: "No students experience cyberbullying.",
            answer: "FALSE",
            explanation: "'around 15% admitted that they had experienced some form of cyberbullying.'",
            highlight: [116, 125],
          },
          {
            id: 7,
            text: "Some students say they have experienced cyberbullying.",
            answer: "TRUE",
            explanation: "'around 15% admitted that they had experienced some form of cyberbullying.'",
            highlight: [116, 125],
          },
          {
            id: 8,
            text: "Boys are always the main victims of bullying.",
            answer: "FALSE",
            explanation: "'Girls or younger students were more likely to be victims of bullying.'",
            highlight: [126, 137],
          },
          // Slide 41 — Poverty
          {
            id: 9,
            text: "Poverty is a problem for many teenagers.",
            answer: "TRUE",
            explanation: "'Four out of 10 teens said that poverty was also a major problem.'",
            highlight: [139, 153],
          },
          {
            id: 10,
            text: "All teenagers are rich.",
            answer: "FALSE",
            explanation: "'about 20% of the teens in the survey struggled to live below the poverty line.'",
            highlight: [154, 172],
          },
          {
            id: 11,
            text: "Some teenagers struggle to live every day.",
            answer: "TRUE",
            explanation: "'about 20% of the teens in the survey struggled to live below the poverty line every day.'",
            highlight: [154, 172],
          },
          {
            id: 12,
            text: "Poverty does not affect teenagers' lives.",
            answer: "FALSE",
            explanation: "Four out of 10 said poverty was a major problem, and 20% struggled daily.",
            highlight: [139, 172],
          },
          // Slide 42 — General
          {
            id: 13,
            text: "The study was carried out in the US.",
            answer: "TRUE",
            explanation: "'A study carried out by a famous research centre in the US.'",
            highlight: [36, 47],
          },
          {
            id: 14,
            text: "The research centre is not famous.",
            answer: "FALSE",
            explanation: "The text says 'a famous research centre.'",
            highlight: [42, 44],
          },
          {
            id: 15,
            text: "The survey suggests helping teenagers.",
            answer: "TRUE",
            explanation: "'more support should be provided to help teenagers avoid serious social issues.'",
            highlight: [173, 194],
          },
          {
            id: 16,
            text: "Teenagers have no social problems today.",
            answer: "FALSE",
            explanation: "The entire passage describes multiple social problems facing teens.",
            highlight: [16, 35],
          },
        ],
      },
    },
  },



  //TODO  ─── Gap-Fill ──────────────────────────────────────────────────────────────
  gapfill: {
    levels: {

      //* ── Level 1 — Key content words ───────────────────────────────────────
      1: {
        instruction: "Complete each sentence with NO MORE THAN TWO WORDS from the passage.",
        items: [
          { sentence: "Teens are dealing with many social", blank: "issues", after: ".", highlight: [34, 35] },
          { sentence: "A study was carried out by a famous research", blank: "centre", after: "in the US.", highlight: [44, 44] },
          { sentence: "The main source of anxiety was social", blank: "pressure", after: ".", highlight: [84, 84] },
          { sentence: "55% said that bullying was a", blank: "major problem", after: "for teenagers.", highlight: [110, 111] },
          { sentence: "The survey results suggest that more", blank: "support", after: "should be provided.", highlight: [179, 179] },
        ],
      },

      //* ── Level 2 — Different words, more variety ───────────────────────────
      2: {
        instruction: "Complete each sentence with NO MORE THAN TWO WORDS from the passage.",
        items: [
          { sentence: "It is not easy", blank: "growing up", after: "because teens face social issues.", highlight: [26, 27] },
          { sentence: "Seven in ten teenagers", blank: "considered", after: "anxiety a serious problem.", highlight: [66, 66] },
          { sentence: "Around 15% admitted they had", blank: "experienced", after: "cyberbullying.", highlight: [121, 121] },
          { sentence: "About 20% of teens", blank: "struggled", after: "to live below the poverty line.", highlight: [164, 164] },
          { sentence: "More support should be", blank: "provided", after: "to help teenagers.", highlight: [182, 182] },
        ],
      },

      //* ── Level 3 — Harder words, less obvious context ──────────────────────
      3: {
        instruction: "Complete each sentence with ONE WORD ONLY from the passage.",
        items: [
          { sentence: "A study was", blank: "carried", after: "out by a research centre.", highlight: [38, 38] },
          { sentence: "Girls or younger students were more likely to be", blank: "victims", after: "of bullying.", highlight: [135, 135] },
          { sentence: "About 20% of the teens in the", blank: "survey", after: "struggled to live below the poverty line.", highlight: [163, 163] },
          { sentence: "Teenagers should", blank: "avoid", after: "serious social issues.", highlight: [186, 186] },
          { sentence: "More support would help teenagers enjoy a", blank: "happier", after: "life.", highlight: [193, 193] },
        ],
      },

      // ── Homework — Micro-unit Gap-Fill from slides 46-47 ──────────────
      'hw': {
        instruction: "Complete each sentence with ONE WORD from the passage.",
        items: [
          { sentence: "Teens are dealing with many ______ problems.", blank: "social", after: "", highlight: [34, 34] },
          { sentence: "A study was carried out by a famous ______ centre.", blank: "research", after: "", highlight: [43, 43] },
          { sentence: "Anxiety and depression are serious problems among their ______.", blank: "peers", after: "", highlight: [73, 73] },
          { sentence: "Some students ______ that they experienced cyberbullying.", blank: "admitted", after: "", highlight: [117, 117] },
          { sentence: "Girls are more likely to be ______ of bullying.", blank: "victims", after: "", highlight: [135, 135] },
          { sentence: "The main ______ of anxiety is social pressure.", blank: "source", after: "", highlight: [76, 76] },
          { sentence: "Teenagers should ______ serious social problems.", blank: "avoid", after: "", highlight: [186, 186] },
        ],
      },
    },
  },



  //TODO ─── Multiple Choice ───────────────────────────────────────────────────────
  mcq: {
    levels: {

      //* ── Level 1 — Basic comprehension ─────────────────────────────────────
      1: {
        questions: [
          {
            text: "What is the main topic of the passage?",
            options: ["How teens can make friends", "Social problems facing teens in the US", "The best schools in the US", "How to be good at sport"],
            correct: 1,
          },
          {
            text: "Which problem did most teenagers consider serious?",
            options: ["Bullying", "Poverty", "Anxiety and depression", "Cyberbullying"],
            correct: 2,
          },
          {
            text: "What percentage said bullying was a major problem?",
            options: ["70%", "55%", "15%", "20%"],
            correct: 1,
          },
          {
            text: "Who were more likely to be victims of bullying?",
            options: ["Older students", "Boys", "Teachers", "Girls or younger students"],
            correct: 3,
          },
          {
            text: "What does the word 'dealing' mean in this passage?",
            options: ["Playing", "Coping or handling", "Selling", "Ignoring"],
            correct: 1,
          },
          {
            text: "How many teens said poverty was a major problem?",
            options: ["Seven in ten", "55%", "Four out of 10", "20%"],
            correct: 2,
          },
          {
            text: "What does the survey suggest should happen?",
            options: ["Teens should study harder", "More support should be provided", "Schools should close", "Parents should be stricter"],
            correct: 1,
          },
        ],
      },

      //* ── Level 2 — Vocabulary & usage ──────────────────────────────────────
      2: {
        questions: [
          {
            text: "What does 'growing up' mean in this passage?",
            options: ["Getting taller", "Becoming an adult", "Eating more food", "Going to school"],
            correct: 1,
          },
          {
            text: "The word 'admitted' in the passage is closest in meaning to:",
            options: ["Denied", "Acknowledged or confessed", "Forgot", "Celebrated"],
            correct: 1,
          },
          {
            text: "What does 'social pressure' refer to?",
            options: ["Physical force", "Expectations from peers and society", "Government rules", "School homework"],
            correct: 1,
          },
          {
            text: "The word 'victims' in the passage means:",
            options: ["Winners", "People who are harmed", "Teachers", "Friends"],
            correct: 1,
          },
          {
            text: "What does 'struggled' mean in the context of poverty?",
            options: ["Found it easy", "Had difficulty", "Celebrated", "Ignored the problem"],
            correct: 1,
          },
          {
            text: "The phrase 'poverty line' refers to:",
            options: ["A queue of poor people", "The minimum income needed to live", "A line on a map", "A school rule"],
            correct: 1,
          },
          {
            text: "What does 'cyberbullying' mean?",
            options: ["Bullying at school", "Bullying on the internet", "Bullying by teachers", "Bullying in sports"],
            correct: 1,
          },
        ],
      },

      //* ── Level 3 — Analysis & inference ────────────────────────────────────
      3: {
        questions: [
          {
            text: "What is the author's purpose in writing this passage?",
            options: ["To entertain readers with funny stories", "To inform readers about teen social problems", "To advertise a research centre", "To compare US and UK teens"],
            correct: 1,
          },
          {
            text: "Why does the author include statistics like '55%' and '20%'?",
            options: ["To confuse readers", "To make the passage longer", "To provide evidence for the claims", "To show math skills"],
            correct: 2,
          },
          {
            text: "From the passage, which conclusion can be drawn?",
            options: ["All teens are depressed", "Social problems affect a significant number of teens", "Poverty is not a real issue", "Bullying has been eliminated"],
            correct: 1,
          },
          {
            text: "The passage implies that social pressure can lead to:",
            options: ["Better grades", "Anxiety and depression in teenagers", "Stronger friendships", "More money"],
            correct: 1,
          },
          {
            text: "What is the relationship between the last sentence and the rest of the passage?",
            options: ["It contradicts the findings", "It summarises and suggests a solution", "It introduces a new topic", "It repeats the first sentence"],
            correct: 1,
          },
          {
            text: "The passage structure (intro, then three problems) suggests the author wants to:",
            options: ["Tell a personal story", "Present the problems in an organised way", "Argue that teens are lazy", "Compare different countries"],
            correct: 1,
          },
        ],
      },

      // ── Homework — Gap-fill MCQ + Word Meaning + Paraphrase (slides 48-62) ─
      'hw': {
        questions: [
          // Gap-fill MCQ (slides 48-51)
          {
            text: "Teens are dealing with many ______ problems.",
            options: ["school", "social", "personal", "small"],
            correct: 1,
          },
          {
            text: "Anxiety is a serious problem among their ______.",
            options: ["friends", "teachers", "parents", "peers"],
            correct: 3,
          },
          {
            text: "Younger students are more likely to be ______ of bullying.",
            options: ["victims", "targets", "people", "users"],
            correct: 0,
          },
          {
            text: "Schools should ______ support for teenagers.",
            options: ["create", "provide", "make", "take"],
            correct: 1,
          },
          // Word Meaning (slides 52-55)
          {
            text: "'Peers' means:",
            options: ["teachers", "parents", "people the same age", "young children"],
            correct: 2,
          },
          {
            text: "'Survey' means:",
            options: ["a test for students to do at home", "a lesson created by peers", "a report created by teachers", "a list of questions for many people"],
            correct: 3,
          },
          {
            text: "'Victim' means:",
            options: ["a person who hurts others", "a person who is hurt", "a strong person", "a teacher"],
            correct: 1,
          },
          {
            text: "'Bullying' means:",
            options: ["helping others", "hurting others repeatedly", "supporting others", "playing sports"],
            correct: 1,
          },
          {
            text: "'Poverty' means:",
            options: ["having a lot of money", "working hard", "having no money", "living in a city"],
            correct: 2,
          },
          {
            text: "'Struggle' means:",
            options: ["live easily", "have no problems", "have a difficult life", "relax"],
            correct: 2,
          },
          {
            text: "'Avoid' means:",
            options: ["go to something", "stay away from something", "like something", "find something"],
            correct: 1,
          },
          {
            text: "'Major problem' means:",
            options: ["an important big problem", "a small but important problem", "an easy and small problem", "a new and big problem"],
            correct: 0,
          },
          // Paraphrase (slides 56-62)
          {
            text: "'A study was carried out in the US' means:",
            options: ["A study was stopped in the US", "A study was done in the US", "A study was changed in the US", "A study was lost in the US"],
            correct: 1,
          },
          {
            text: "'Many teens considered it a serious problem' means:",
            options: ["Many teens forgot the problem", "Many teens solved the problem", "Many teens thought it was serious", "Many teens avoided the problem"],
            correct: 2,
          },
          {
            text: "'Social pressure is the main source of anxiety' means:",
            options: ["Social pressure is the result of anxiety", "Social pressure causes anxiety", "Social pressure stops anxiety", "Social pressure hides anxiety"],
            correct: 1,
          },
          {
            text: "'Teens want to fit in social groups' means:",
            options: ["Teens want to leave groups", "Teens want to be different", "Teens want to lead groups", "Teens want to be part of groups"],
            correct: 3,
          },
          {
            text: "'Many teens struggle to live every day' means:",
            options: ["Many teens live easily", "Many teens have a difficult life", "Many teens enjoy life", "Many teens change life"],
            correct: 1,
          },
          {
            text: "'The survey suggests more support' means:",
            options: ["The survey asks for more help", "The survey removes support", "The survey ignores help", "The survey hides support"],
            correct: 0,
          },
          {
            text: "'Teenagers should avoid serious problems' means:",
            options: ["Teenagers should face problems", "Teenagers should create problems", "Teenagers should forget problems", "Teenagers should stay away from problems"],
            correct: 3,
          },
        ],
      },
    },
  },



  //TODO ─── Information Scanning ──────────────────────────────────────────────────
  scanning: {
    levels: {

      //* ── Level 1 — Direct retrieval ────────────────────────────────────────
      1: {
        instruction: "Find the answer in the passage. Write it, then click 'Reveal' to check.",
        questions: [
          {
            text: "What are the three main social problems mentioned in the passage?",
            answer: "Anxiety and depression, bullying, and poverty",
          },
          {
            text: "What percentage of teens said bullying was a major problem?",
            answer: "55%",
          },
          {
            text: "Who were more likely to be victims of bullying?",
            answer: "Girls or younger students",
          },
        ],
      },

      //* ── Level 2 — Word-level scanning ─────────────────────────────────────
      2: {
        instruction: "Find the exact word or phrase in the passage. Write it, then click 'Reveal' to check.",
        questions: [
          {
            text: "Find the phrase that describes where the study was done.",
            answer: "a famous research centre in the US",
          },
          {
            text: "What word describes the type of pressure that causes anxiety?",
            answer: "social (pressure)",
          },
          {
            text: "What percentage of teens had experienced cyberbullying?",
            answer: "around 15%",
          },
        ],
      },

      //* ── Level 3 — Phrase retrieval & paraphrase ───────────────────────────
      3: {
        instruction: "Find the answer in the passage using your own words where needed. Write it, then click 'Reveal' to check.",
        questions: [
          {
            text: "What three types of social pressure are mentioned for teens?",
            answer: "The pressure to look good, to fit in social groups, and to be good at sport.",
          },
          {
            text: "What does the passage say about the proportion of teens affected by poverty?",
            answer: "Four out of 10 teens said poverty was a major problem; about 20% struggled to live below the poverty line.",
          },
          {
            text: "What solution does the survey suggest?",
            answer: "More support should be provided to help teenagers avoid serious social issues and enjoy a happier life.",
          },
        ],
      },

      // ── Homework — Info Scanning + Locate Keyword (slides 63-69) ──────
      'hw': {
        instruction: "Find the answer in the passage. Write it, then click 'Reveal' to check.",
        questions: [
          {
            text: "How many teenagers think anxiety and depression are serious problems?",
            answer: "70% (seven in ten)",
          },
          {
            text: "How many teens say bullying is a major problem?",
            answer: "55%",
          },
          {
            text: "How many teens live below the poverty line?",
            answer: "about 20%",
          },
          {
            text: "Who carried out the study?",
            answer: "a famous research centre in the US",
          },
          {
            text: "Who are more likely to be victims of bullying?",
            answer: "girls or younger students",
          },
          {
            text: "Find a word in the text that means 'very important problem'.",
            answer: "major problem",
          },
          {
            text: "Find a word that means 'people the same age'.",
            answer: "peers",
          },
        ],
      },
    },
  },

};
