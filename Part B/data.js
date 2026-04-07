// =============================================================================
//TODO     data.js — Para B
// =============================================================================
// HUONG DAN: Thay noi dung placeholder bang bai doc thuc te
//   1. Sua PASSAGE.meta (title, audioFile, passageId)
//   2. Thay PASSAGE.words (tung tu + highlight)
//   3. Cap nhat sentences, calibrationAnchors
//   4. Thay cau hoi trong MODE_DATA (tfng, gapfill, mcq, scanning)
// =============================================================================

var PASSAGE = {
  meta: {
    passageId: "g11-u9-para-b",
    title: "THAY TIEU DE PARA B",
    subtitle: "Grade 11 – Unit 9: Social Issues",
    unit: "G11 · Unit 9",
    grade: "Para B",
    audioFile: "Para-B.mp3",
    estimatedDuration: null,
    imageFile: null,
  },

  words: [
    // ── Title (thay bang tieu de thuc te) ─────────────────────────────────
    // indices 0–2
    { w: "TIEU", hl: "header" },
    { w: "DE", hl: "header" },
    { w: "PARA-B", hl: "header" },

    // ── Subtitle (tuy chon — xoa neu khong can) ──────────────────────────
    // indices 3–5
    { w: "Phu", p: "soft", hl: "subtitle" },
    { w: "de", hl: "subtitle" },
    { w: "day", hl: "subtitle" },

    // ── Sentence 1 ───────────────────────────────────────────────────────
    // indices 6–...
    { w: "Thay", p: true },
    { w: "noi" },
    { w: "dung" },
    { w: "cau", hl: "noun" },
    { w: "1", hl: "stat" },
    { w: "o" },
    { w: "day." },

    // ── Sentence 2 ───────────────────────────────────────────────────────
    { w: "Thay" },
    { w: "noi" },
    { w: "dung" },
    { w: "cau", hl: "verb" },
    { w: "2", hl: "stat" },
    { w: "o" },
    { w: "day." },

    // ── Sentence 3 ───────────────────────────────────────────────────────
    { w: "Thay" },
    { w: "noi" },
    { w: "dung" },
    { w: "cau", hl: "adj" },
    { w: "3", hl: "stat" },
    { w: "o" },
    { w: "day." },
  ],

  manualTimestamps: [],

  sentences: [
    { start: 0,  end: 2  },   // Title
    { start: 3,  end: 5  },   // Subtitle
    { start: 6,  end: 12 },   // Sentence 1
    { start: 13, end: 19 },   // Sentence 2
    { start: 20, end: 26 },   // Sentence 3
  ],

  calibrationAnchors: [
    { idx: 0,  label: "Title..." },
    { idx: 6,  label: "Sentence 1..." },
    { idx: 13, label: "Sentence 2..." },
    { idx: 20, label: "Sentence 3..." },
  ],
};


// =============================================================================
//TODO    MODE_DATA
// =============================================================================

var MODE_DATA = {

  // ─── Fill in the Blank ─────────────────────────────────────────────────────
  // Tu dong tao gap tu cac tu co hl (verb/noun/adj/stat) trong PASSAGE.words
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
    },
  },


  // ─── True / False / Not Given ──────────────────────────────────────────────
  tfng: {
    levels: {

      // Level 1 — Basic recall
      1: {
        questions: [
          {
            id: 1,
            text: "THAY CAU HOI TFNG L1-Q1",
            answer: "TRUE",       // TRUE | FALSE | NOT GIVEN
            explanation: "Giai thich...",
            highlight: [6, 12],   // [startIdx, endIdx] trong words array
          },
          {
            id: 2,
            text: "THAY CAU HOI TFNG L1-Q2",
            answer: "FALSE",
            explanation: "Giai thich...",
            highlight: [13, 19],
          },
          {
            id: 3,
            text: "THAY CAU HOI TFNG L1-Q3",
            answer: "NOT GIVEN",
            explanation: "Giai thich...",
            highlight: [20, 26],
          },
          {
            id: 4,
            text: "THAY CAU HOI TFNG L1-Q4",
            answer: "TRUE",
            explanation: "Giai thich...",
            highlight: [6, 12],
          },
          {
            id: 5,
            text: "THAY CAU HOI TFNG L1-Q5",
            answer: "FALSE",
            explanation: "Giai thich...",
            highlight: [13, 19],
          },
        ],
      },

      // Level 2 — Inference & paraphrase
      2: {
        questions: [
          {
            id: 1,
            text: "THAY CAU HOI TFNG L2-Q1",
            answer: "TRUE",
            explanation: "Giai thich...",
            highlight: [6, 12],
          },
          {
            id: 2,
            text: "THAY CAU HOI TFNG L2-Q2",
            answer: "FALSE",
            explanation: "Giai thich...",
            highlight: [13, 19],
          },
          {
            id: 3,
            text: "THAY CAU HOI TFNG L2-Q3",
            answer: "NOT GIVEN",
            explanation: "Giai thich...",
            highlight: [20, 26],
          },
          {
            id: 4,
            text: "THAY CAU HOI TFNG L2-Q4",
            answer: "TRUE",
            explanation: "Giai thich...",
            highlight: [6, 12],
          },
          {
            id: 5,
            text: "THAY CAU HOI TFNG L2-Q5",
            answer: "FALSE",
            explanation: "Giai thich...",
            highlight: [13, 19],
          },
        ],
      },

      // Level 3 — Close reading & traps
      3: {
        questions: [
          {
            id: 1,
            text: "THAY CAU HOI TFNG L3-Q1",
            answer: "FALSE",
            explanation: "Giai thich...",
            highlight: [6, 12],
          },
          {
            id: 2,
            text: "THAY CAU HOI TFNG L3-Q2",
            answer: "TRUE",
            explanation: "Giai thich...",
            highlight: [13, 19],
          },
          {
            id: 3,
            text: "THAY CAU HOI TFNG L3-Q3",
            answer: "NOT GIVEN",
            explanation: "Giai thich...",
            highlight: [20, 26],
          },
          {
            id: 4,
            text: "THAY CAU HOI TFNG L3-Q4",
            answer: "FALSE",
            explanation: "Giai thich...",
            highlight: [6, 12],
          },
          {
            id: 5,
            text: "THAY CAU HOI TFNG L3-Q5",
            answer: "NOT GIVEN",
            explanation: "Giai thich...",
            highlight: [13, 19],
          },
        ],
      },
    },
  },


  // ─── Gap-Fill ──────────────────────────────────────────────────────────────
  gapfill: {
    levels: {

      // Level 1 — Key content words
      1: {
        instruction: "Complete each sentence with NO MORE THAN TWO WORDS from the passage.",
        items: [
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [6, 6] },
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [9, 9] },
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [13, 13] },
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [16, 16] },
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [20, 20] },
        ],
      },

      // Level 2 — Different words, more variety
      2: {
        instruction: "Complete each sentence with NO MORE THAN TWO WORDS from the passage.",
        items: [
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [6, 6] },
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [9, 9] },
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [13, 13] },
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [16, 16] },
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [20, 20] },
        ],
      },

      // Level 3 — Harder words
      3: {
        instruction: "Complete each sentence with ONE WORD ONLY from the passage.",
        items: [
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [6, 6] },
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [9, 9] },
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [13, 13] },
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [16, 16] },
          { sentence: "THAY CAU TRUOC GAP", blank: "dap-an", after: "CAU SAU GAP.", highlight: [20, 20] },
        ],
      },
    },
  },


  // ─── Multiple Choice ───────────────────────────────────────────────────────
  mcq: {
    levels: {

      // Level 1 — Basic comprehension
      1: {
        questions: [
          {
            text: "THAY CAU HOI MCQ L1-Q1?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 1,   // 0-indexed: 0=A, 1=B, 2=C, 3=D
          },
          {
            text: "THAY CAU HOI MCQ L1-Q2?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 0,
          },
          {
            text: "THAY CAU HOI MCQ L1-Q3?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 2,
          },
          {
            text: "THAY CAU HOI MCQ L1-Q4?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 1,
          },
          {
            text: "THAY CAU HOI MCQ L1-Q5?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 3,
          },
          {
            text: "THAY CAU HOI MCQ L1-Q6?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 0,
          },
          {
            text: "THAY CAU HOI MCQ L1-Q7?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 1,
          },
        ],
      },

      // Level 2 — Vocabulary & usage
      2: {
        questions: [
          {
            text: "THAY CAU HOI MCQ L2-Q1?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 1,
          },
          {
            text: "THAY CAU HOI MCQ L2-Q2?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 0,
          },
          {
            text: "THAY CAU HOI MCQ L2-Q3?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 2,
          },
          {
            text: "THAY CAU HOI MCQ L2-Q4?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 1,
          },
          {
            text: "THAY CAU HOI MCQ L2-Q5?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 3,
          },
          {
            text: "THAY CAU HOI MCQ L2-Q6?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 0,
          },
          {
            text: "THAY CAU HOI MCQ L2-Q7?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 1,
          },
        ],
      },

      // Level 3 — Analysis & inference
      3: {
        questions: [
          {
            text: "THAY CAU HOI MCQ L3-Q1?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 1,
          },
          {
            text: "THAY CAU HOI MCQ L3-Q2?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 2,
          },
          {
            text: "THAY CAU HOI MCQ L3-Q3?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 1,
          },
          {
            text: "THAY CAU HOI MCQ L3-Q4?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 0,
          },
          {
            text: "THAY CAU HOI MCQ L3-Q5?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 1,
          },
          {
            text: "THAY CAU HOI MCQ L3-Q6?",
            options: ["Lua chon A", "Lua chon B", "Lua chon C", "Lua chon D"],
            correct: 2,
          },
        ],
      },
    },
  },


  // ─── Information Scanning ──────────────────────────────────────────────────
  scanning: {
    levels: {

      // Level 1 — Direct retrieval
      1: {
        instruction: "Find the answer in the passage. Write it, then click 'Reveal' to check.",
        questions: [
          { text: "THAY CAU HOI SCANNING L1-Q1?", answer: "Dap an..." },
          { text: "THAY CAU HOI SCANNING L1-Q2?", answer: "Dap an..." },
          { text: "THAY CAU HOI SCANNING L1-Q3?", answer: "Dap an..." },
        ],
      },

      // Level 2 — Word-level scanning
      2: {
        instruction: "Find the exact word or phrase in the passage. Write it, then click 'Reveal' to check.",
        questions: [
          { text: "THAY CAU HOI SCANNING L2-Q1?", answer: "Dap an..." },
          { text: "THAY CAU HOI SCANNING L2-Q2?", answer: "Dap an..." },
          { text: "THAY CAU HOI SCANNING L2-Q3?", answer: "Dap an..." },
        ],
      },

      // Level 3 — Phrase retrieval & paraphrase
      3: {
        instruction: "Find the answer in the passage using your own words where needed. Write it, then click 'Reveal' to check.",
        questions: [
          { text: "THAY CAU HOI SCANNING L3-Q1?", answer: "Dap an..." },
          { text: "THAY CAU HOI SCANNING L3-Q2?", answer: "Dap an..." },
          { text: "THAY CAU HOI SCANNING L3-Q3?", answer: "Dap an..." },
        ],
      },
    },
  },

};
