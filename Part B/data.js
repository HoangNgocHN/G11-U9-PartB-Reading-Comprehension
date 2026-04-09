// =============================================================================
//     data.js — Para B
// =============================================================================
// PASSAGE: Teen's Life — I Don't Want to Be the Odd One Out
// Grade 11 — Unit 9: Social Issues
// =============================================================================

var PASSAGE = {
  meta: {
    passageId: "g11-u9-para-b",
    title: "Teen's Life — I Don't Want to Be the Odd One Out",
    subtitle: "Grade 11 – Unit 9: Social Issues",
    unit: "G11 · Unit 9",
    grade: "Para B",
    audioFile: "Part B/Para-B.mp3",
    estimatedDuration: null,
    imageFile: null,
  },

  // ─── Mang tu ─────────────────────────────────────────────────────────────
  words: [
    // ── Title ────────────────────────────────────────────────────────────
    // indices 0–1
    { w: "TEEN'S", hl: "header" },
    { w: "LIFE", hl: "header" },

    // ── Subtitle ─────────────────────────────────────────────────────────
    // indices 2–11
    { w: "I", p: "soft", hl: "subtitle" },
    { w: "DON'T", hl: "subtitle" },
    { w: "WANT", hl: "subtitle" },
    { w: "TO", hl: "subtitle" },
    { w: "BE", hl: "subtitle" },
    { w: "THE", hl: "subtitle" },
    { w: "ODD", hl: "subtitle" },
    { w: "ONE", hl: "subtitle" },
    { w: "OUT", hl: "subtitle" },

    // ── Quote 1 — Thanh, 17 ─────────────────────────────────────────────

    // Sentence 1 (indices 11–34): 'My parents don't want me to hang out with my friends from school.
    { w: "\u2018My", p: true },             // 11
    { w: "parents", hl: "noun" },           // 12
    { w: "don't" },                          // 13
    { w: "want", hl: "verb" },              // 14
    { w: "me" },                             // 15
    { w: "to" },                             // 16
    { w: "hang", hl: "verb" },              // 17
    { w: "out" },                            // 18
    { w: "with" },                           // 19
    { w: "my" },                             // 20
    { w: "friends", hl: "noun" },           // 21
    { w: "from" },                           // 22
    { w: "school." },                        // 23

    // Sentence 2 (indices 24–33): They think those friends have a bad influence on me.
    { w: "They" },                           // 24
    { w: "think", hl: "verb" },             // 25
    { w: "those" },                          // 26
    { w: "friends" },                        // 27
    { w: "have" },                           // 28
    { w: "a" },                              // 29
    { w: "bad", hl: "adj" },                // 30
    { w: "influence", hl: "noun" },         // 31
    { w: "on" },                             // 32
    { w: "me." },                            // 33

    // Sentence 3 (indices 34–51): They aren't happy that instead of going home after school, we go to games centres to play video games.
    { w: "They" },                           // 34
    { w: "aren't" },                         // 35
    { w: "happy", hl: "adj" },              // 36
    { w: "that" },                           // 37
    { w: "instead" },                        // 38
    { w: "of" },                             // 39
    { w: "going" },                          // 40
    { w: "home" },                           // 41
    { w: "after" },                          // 42
    { w: "school," },                        // 43
    { w: "we" },                             // 44
    { w: "go" },                             // 45
    { w: "to" },                             // 46
    { w: "games" },                          // 47
    { w: "centres", hl: "noun" },           // 48
    { w: "to" },                             // 49
    { w: "play", hl: "verb" },              // 50
    { w: "video" },                          // 51
    { w: "games." },                         // 52

    // Sentence 4 (indices 53–63): But I think it's fun, and I don't want to lose my friends,' Thanh, 17.
    { w: "But" },                            // 53
    { w: "I" },                              // 54
    { w: "think" },                          // 55
    { w: "it's" },                           // 56
    { w: "fun," },                           // 57
    { w: "and" },                            // 58
    { w: "I" },                              // 59
    { w: "don't" },                          // 60
    { w: "want" },                           // 61
    { w: "to" },                             // 62
    { w: "lose", hl: "verb" },              // 63
    { w: "my" },                             // 64
    { w: "friends,\u2019", hl: "noun" },    // 65
    { w: "Thanh,", hl: "stat" },            // 66
    { w: "17.", hl: "stat" },               // 67

    // ── Quote 2 — Van, 16 ──────────────────────────────────────────────

    // Sentence 5 (indices 68–78): "One day I coloured my hair and painted my nails.
    { w: "\u201COne", p: true },             // 68
    { w: "day" },                            // 69
    { w: "I" },                              // 70
    { w: "coloured", hl: "verb" },          // 71
    { w: "my" },                             // 72
    { w: "hair", hl: "noun" },              // 73
    { w: "and" },                            // 74
    { w: "painted", hl: "verb" },           // 75
    { w: "my" },                             // 76
    { w: "nails." },                         // 77

    // Sentence 6 (indices 78–85): My parents got so angry with me.
    { w: "My" },                             // 78
    { w: "parents" },                        // 79
    { w: "got" },                            // 80
    { w: "so" },                             // 81
    { w: "angry", hl: "adj" },              // 82
    { w: "with" },                           // 83
    { w: "me." },                            // 84

    // Sentence 7 (indices 85–97): I know that this is not allowed at school, but all the girls in my group of friends did the same.
    { w: "I" },                              // 85
    { w: "know" },                           // 86
    { w: "that" },                           // 87
    { w: "this" },                           // 88
    { w: "is" },                             // 89
    { w: "not" },                            // 90
    { w: "allowed", hl: "verb" },           // 91
    { w: "at" },                             // 92
    { w: "school," },                        // 93
    { w: "but" },                            // 94
    { w: "all" },                            // 95
    { w: "the" },                            // 96
    { w: "girls" },                          // 97
    { w: "in" },                             // 98
    { w: "my" },                             // 99
    { w: "group", hl: "noun" },             // 100
    { w: "of" },                             // 101
    { w: "friends" },                        // 102
    { w: "did" },                            // 103
    { w: "the" },                            // 104
    { w: "same." },                          // 105

    // Sentence 8 (indices 106–117): I don't want to be the odd one out," Van, 16.
    { w: "I" },                              // 106
    { w: "don't" },                          // 107
    { w: "want" },                           // 108
    { w: "to" },                             // 109
    { w: "be" },                             // 110
    { w: "the" },                            // 111
    { w: "odd", hl: "adj" },                // 112
    { w: "one" },                            // 113
    { w: "out,\u201D" },                     // 114
    { w: "Van,", hl: "stat" },              // 115
    { w: "16.", hl: "stat" },               // 116

    // ── Paragraph [A] ───────────────────────────────────────────────────

    // Label: index 117
    { w: "[A]", hl: "header", p: true },     // 117

    // Sentence 9 (indices 118–149): The emails we have received from teenagers this week point to the effects of peer pressure, which is when you do things because you want to be accepted or valued by your friends.
    { w: "The" },                            // 118
    { w: "emails", hl: "noun" },            // 119
    { w: "we" },                             // 120
    { w: "have" },                           // 121
    { w: "received", hl: "verb" },          // 122
    { w: "from" },                           // 123
    { w: "teenagers" },                      // 124
    { w: "this" },                           // 125
    { w: "week" },                           // 126
    { w: "point", hl: "verb" },             // 127
    { w: "to" },                             // 128
    { w: "the" },                            // 129
    { w: "effects", hl: "noun" },           // 130
    { w: "of" },                             // 131
    { w: "peer", hl: "adj" },               // 132
    { w: "pressure,", hl: "noun" },         // 133
    { w: "which" },                          // 134
    { w: "is" },                             // 135
    { w: "when" },                           // 136
    { w: "you" },                            // 137
    { w: "do" },                             // 138
    { w: "things" },                         // 139
    { w: "because" },                        // 140
    { w: "you" },                            // 141
    { w: "want" },                           // 142
    { w: "to" },                             // 143
    { w: "be" },                             // 144
    { w: "accepted", hl: "verb" },          // 145
    { w: "or" },                             // 146
    { w: "valued", hl: "verb" },            // 147
    { w: "by" },                             // 148
    { w: "your" },                           // 149
    { w: "friends." },                       // 150

    // Sentence 10 (indices 151–170): If teens fail to do what their group of friends want them to do, they may not be accepted or may even be bullied.
    { w: "If" },                             // 151
    { w: "teens" },                          // 152
    { w: "fail", hl: "verb" },              // 153
    { w: "to" },                             // 154
    { w: "do" },                             // 155
    { w: "what" },                           // 156
    { w: "their" },                          // 157
    { w: "group" },                          // 158
    { w: "of" },                             // 159
    { w: "friends" },                        // 160
    { w: "want" },                           // 161
    { w: "them" },                           // 162
    { w: "to" },                             // 163
    { w: "do," },                            // 164
    { w: "they" },                           // 165
    { w: "may" },                            // 166
    { w: "not" },                            // 167
    { w: "be" },                             // 168
    { w: "accepted" },                       // 169
    { w: "or" },                             // 170
    { w: "may" },                            // 171
    { w: "even" },                           // 172
    { w: "be" },                             // 173
    { w: "bullied.", hl: "verb" },          // 174

    // ── Paragraph [B] ───────────────────────────────────────────────────

    // Label: index 175
    { w: "[B]", hl: "header", p: true },     // 175

    // Sentence 11 (indices 176–196): In many cases, peer pressure can lead to depression, low self-confidence, distance from family and poor school performance.
    { w: "In" },                             // 176
    { w: "many" },                           // 177
    { w: "cases," },                         // 178
    { w: "peer" },                           // 179
    { w: "pressure", hl: "noun" },          // 180
    { w: "can" },                            // 181
    { w: "lead", hl: "verb" },              // 182
    { w: "to" },                             // 183
    { w: "depression,", hl: "noun" },       // 184
    { w: "low", hl: "adj" },                // 185
    { w: "self-confidence,", hl: "noun" },  // 186
    { w: "distance", hl: "noun" },          // 187
    { w: "from" },                           // 188
    { w: "family" },                         // 189
    { w: "and" },                            // 190
    { w: "poor", hl: "adj" },               // 191
    { w: "school" },                         // 192
    { w: "performance.", hl: "noun" },      // 193

    // Sentence 12 (indices 194–210): It can also lead to bigger social issues.
    { w: "It" },                             // 194
    { w: "can" },                            // 195
    { w: "also" },                           // 196
    { w: "lead" },                           // 197
    { w: "to" },                             // 198
    { w: "bigger", hl: "adj" },             // 199
    { w: "social", hl: "adj" },             // 200
    { w: "issues.", hl: "noun" },           // 201

    // Sentence 13 (indices 202–219): It was reported that 70% of teenage smokers surveyed in the US said that they started smoking because they had friends who were smoking.
    { w: "It" },                             // 202
    { w: "was" },                            // 203
    { w: "reported", hl: "verb" },          // 204
    { w: "that" },                           // 205
    { w: "70%", hl: "stat" },               // 206
    { w: "of" },                             // 207
    { w: "teenage", hl: "adj" },            // 208
    { w: "smokers", hl: "noun" },           // 209
    { w: "surveyed", hl: "verb" },          // 210
    { w: "in" },                             // 211
    { w: "the" },                            // 212
    { w: "US" },                             // 213
    { w: "said" },                           // 214
    { w: "that" },                           // 215
    { w: "they" },                           // 216
    { w: "started", hl: "verb" },           // 217
    { w: "smoking", hl: "noun" },           // 218
    { w: "because" },                        // 219
    { w: "they" },                           // 220
    { w: "had" },                            // 221
    { w: "friends" },                        // 222
    { w: "who" },                            // 223
    { w: "were" },                           // 224
    { w: "smoking." },                       // 225

    // ── Paragraph [C] ───────────────────────────────────────────────────

    // Label: index 226
    { w: "[C]", hl: "header", p: true },     // 226

    // Sentence 14 (indices 227–242): It is not always easy to stand up to peer pressure, but sooner or later you need to decide what is best for you.
    { w: "It" },                             // 227
    { w: "is" },                             // 228
    { w: "not" },                            // 229
    { w: "always" },                         // 230
    { w: "easy", hl: "adj" },               // 231
    { w: "to" },                             // 232
    { w: "stand", hl: "verb" },             // 233
    { w: "up" },                             // 234
    { w: "to" },                             // 235
    { w: "peer" },                           // 236
    { w: "pressure," },                      // 237
    { w: "but" },                            // 238
    { w: "sooner" },                         // 239
    { w: "or" },                             // 240
    { w: "later" },                          // 241
    { w: "you" },                            // 242
    { w: "need" },                           // 243
    { w: "to" },                             // 244
    { w: "decide", hl: "verb" },            // 245
    { w: "what" },                           // 246
    { w: "is" },                             // 247
    { w: "best" },                           // 248
    { w: "for" },                            // 249
    { w: "you." },                           // 250

    // Sentence 15 (indices 251–266): Choose the right friends, learn to say no when you don't feel comfortable, and don't hesitate to talk to an adult when the situation looks dangerous.
    { w: "Choose", hl: "verb" },            // 251
    { w: "the" },                            // 252
    { w: "right", hl: "adj" },              // 253
    { w: "friends," },                       // 254
    { w: "learn", hl: "verb" },             // 255
    { w: "to" },                             // 256
    { w: "say" },                            // 257
    { w: "no" },                             // 258
    { w: "when" },                           // 259
    { w: "you" },                            // 260
    { w: "don't" },                          // 261
    { w: "feel", hl: "verb" },              // 262
    { w: "comfortable,", hl: "adj" },       // 263
    { w: "and" },                            // 264
    { w: "don't" },                          // 265
    { w: "hesitate", hl: "verb" },          // 266
    { w: "to" },                             // 267
    { w: "talk" },                           // 268
    { w: "to" },                             // 269
    { w: "an" },                             // 270
    { w: "adult", hl: "noun" },             // 271
    { w: "when" },                           // 272
    { w: "the" },                            // 273
    { w: "situation", hl: "noun" },         // 274
    { w: "looks" },                          // 275
    { w: "dangerous.", hl: "adj" },         // 276

    // Sentence 16 (indices 277–286): And remember it's sometimes OK to be 'the odd one out'.
    { w: "And" },                            // 277
    { w: "remember", hl: "verb" },          // 278
    { w: "it's" },                           // 279
    { w: "sometimes" },                      // 280
    { w: "OK" },                             // 281
    { w: "to" },                             // 282
    { w: "be" },                             // 283
    { w: "\u2018the" },                      // 284
    { w: "odd" },                            // 285
    { w: "one" },                            // 286
    { w: "out\u2019." },                     // 287
  ],

  // ─── Timestamps thu cong (tuy chon) ──────────────────────────────────────
  manualTimestamps: [],

  // ─── Sentences ────────────────────────────────────────────────────────────
  sentences: [
    { start: 0,   end: 1   },   // TEEN'S LIFE (title)
    { start: 2,   end: 10  },   // I DON'T WANT TO BE THE ODD ONE OUT (subtitle)
    { start: 11,  end: 23  },   // 'My parents don't want me to hang out with my friends from school.
    { start: 24,  end: 33  },   // They think those friends have a bad influence on me.
    { start: 34,  end: 52  },   // They aren't happy... video games.
    { start: 53,  end: 67  },   // But I think it's fun... Thanh, 17.
    { start: 68,  end: 77  },   // "One day I coloured my hair and painted my nails.
    { start: 78,  end: 84  },   // My parents got so angry with me.
    { start: 85,  end: 105 },   // I know that this is not allowed... did the same.
    { start: 106, end: 116 },   // I don't want to be the odd one out," Van, 16.
    { start: 117, end: 117 },   // [A] (label)
    { start: 118, end: 150 },   // The emails we have received... friends.
    { start: 151, end: 174 },   // If teens fail to do... bullied.
    { start: 175, end: 175 },   // [B] (label)
    { start: 176, end: 193 },   // In many cases... performance.
    { start: 194, end: 201 },   // It can also lead to bigger social issues.
    { start: 202, end: 225 },   // It was reported that 70%... smoking.
    { start: 226, end: 226 },   // [C] (label)
    { start: 227, end: 250 },   // It is not always easy... for you.
    { start: 251, end: 276 },   // Choose the right friends... dangerous.
    { start: 277, end: 287 },   // And remember... 'the odd one out'.
  ],

  // ─── Calibration anchors ──────────────────────────────────────────────────
  calibrationAnchors: [
    { idx: 0,   label: "TEEN'S LIFE..." },
    { idx: 2,   label: "I DON'T WANT TO BE..." },
    { idx: 11,  label: "'My parents don't want me..." },
    { idx: 24,  label: "They think those friends..." },
    { idx: 34,  label: "They aren't happy that..." },
    { idx: 53,  label: "But I think it's fun..." },
    { idx: 68,  label: "\"One day I coloured my hair..." },
    { idx: 78,  label: "My parents got so angry..." },
    { idx: 85,  label: "I know that this is not allowed..." },
    { idx: 106, label: "I don't want to be the odd one out..." },
    { idx: 117, label: "[A]" },
    { idx: 118, label: "The emails we have received..." },
    { idx: 151, label: "If teens fail to do..." },
    { idx: 175, label: "[B]" },
    { idx: 176, label: "In many cases, peer pressure..." },
    { idx: 194, label: "It can also lead to..." },
    { idx: 202, label: "It was reported that 70%..." },
    { idx: 226, label: "[C]" },
    { idx: 227, label: "It is not always easy..." },
    { idx: 251, label: "Choose the right friends..." },
    { idx: 277, label: "And remember it's sometimes..." },
  ],
};


// =============================================================================
//    MODE_DATA — Data cho cac mode khac
// =============================================================================

var MODE_DATA = {

  // ─── Fill in the Blank ─────────────────────────────────────────────────────
  // Tu dong tao gap tu cac tu co hl (verb/noun/adj/stat) trong PASSAGE.words
  fillBlank: {
    levels: {
      1: {
        variants: {
          vocab: { label: '\ud83d\udcdd Verbs only', gapTypes: ['verb'] },
          stats: { label: '\ud83d\udcca Statistics', gapTypes: ['stat'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
      2: {
        variants: {
          vocab: { label: '\ud83d\udcdd Verbs + Adjectives', gapTypes: ['verb', 'adj'] },
          stats: { label: '\ud83d\udcca Statistics', gapTypes: ['stat'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
      3: {
        variants: {
          vocab: { label: '\ud83d\udcdd All vocabulary', gapTypes: ['verb', 'noun', 'adj'] },
          stats: { label: '\ud83d\udcca Statistics', gapTypes: ['stat'] },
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
            text: "Thanh's parents are happy for him to go to games centres after school.",
            answer: "FALSE",
            explanation: "The passage says 'They aren't happy that instead of going home after school, we go to games centres to play video games.'",
            highlight: [34, 52],
          },
          {
            id: 2,
            text: "Thanh enjoys playing video games with his friends.",
            answer: "TRUE",
            explanation: "Thanh says 'I think it's fun, and I don't want to lose my friends.'",
            highlight: [53, 67],
          },
          {
            id: 3,
            text: "Van coloured her hair because her parents told her to.",
            answer: "FALSE",
            explanation: "Van says 'all the girls in my group of friends did the same' — she did it because of peer pressure, not her parents.",
            highlight: [68, 105],
          },
          {
            id: 4,
            text: "Peer pressure is when you do things to be accepted by your friends.",
            answer: "TRUE",
            explanation: "Paragraph [A] defines peer pressure as 'when you do things because you want to be accepted or valued by your friends.'",
            highlight: [118, 150],
          },
          {
            id: 5,
            text: "70% of teenage smokers in the US started smoking because of peer pressure.",
            answer: "TRUE",
            explanation: "Paragraph [B] states that '70% of teenage smokers surveyed in the US said that they started smoking because they had friends who were smoking.'",
            highlight: [202, 225],
          },
        ],
      },

      // Level 2 — Inference & paraphrase
      2: {
        questions: [
          {
            id: 1,
            text: "Thanh's parents believe his school friends are a positive influence.",
            answer: "FALSE",
            explanation: "The passage says 'They think those friends have a bad influence on me.'",
            highlight: [24, 33],
          },
          {
            id: 2,
            text: "Van was not aware that colouring hair was against school rules.",
            answer: "FALSE",
            explanation: "Van says 'I know that this is not allowed at school.'",
            highlight: [85, 105],
          },
          {
            id: 3,
            text: "The article suggests that peer pressure only affects teenagers' school results.",
            answer: "FALSE",
            explanation: "Paragraph [B] mentions depression, low self-confidence, distance from family AND poor school performance — not only school results.",
            highlight: [176, 193],
          },
          {
            id: 4,
            text: "Teenagers who do not follow their group may face bullying.",
            answer: "TRUE",
            explanation: "Paragraph [A] states 'If teens fail to do what their group of friends want them to do, they may not be accepted or may even be bullied.'",
            highlight: [151, 174],
          },
          {
            id: 5,
            text: "The author advises teenagers to always follow what their friends do.",
            answer: "FALSE",
            explanation: "Paragraph [C] advises teens to 'learn to say no when you don't feel comfortable' and that 'it's sometimes OK to be the odd one out.'",
            highlight: [251, 287],
          },
        ],
      },

      // Level 3 — Close reading & traps
      3: {
        questions: [
          {
            id: 1,
            text: "Both Thanh and Van gave in to peer pressure from their school friends.",
            answer: "TRUE",
            explanation: "Thanh goes to games centres with friends instead of going home; Van coloured her hair because 'all the girls in my group of friends did the same.'",
            highlight: [11, 116],
          },
          {
            id: 2,
            text: "The survey on teenage smokers was conducted in Viet Nam.",
            answer: "FALSE",
            explanation: "The passage says the survey was conducted 'in the US.'",
            highlight: [202, 225],
          },
          {
            id: 3,
            text: "The article mentions the exact number of emails received from teenagers.",
            answer: "NOT GIVEN",
            explanation: "The passage mentions 'The emails we have received from teenagers this week' but does not give an exact number.",
            highlight: [118, 150],
          },
          {
            id: 4,
            text: "Peer pressure can lead to problems within the family.",
            answer: "TRUE",
            explanation: "Paragraph [B] mentions 'distance from family' as one of the effects of peer pressure.",
            highlight: [176, 193],
          },
          {
            id: 5,
            text: "The author recommends talking to a teacher specifically when facing peer pressure.",
            answer: "NOT GIVEN",
            explanation: "The passage says 'don't hesitate to talk to an adult' — it does not specifically mention a teacher.",
            highlight: [251, 276],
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
          { sentence: "Thanh's parents think his friends have a bad", blank: "influence", after: "on him.", highlight: [31, 31] },
          { sentence: "Instead of going home, Thanh goes to", blank: "games centres", after: "to play video games.", highlight: [47, 48] },
          { sentence: "Van coloured her hair and painted her", blank: "nails", after: ".", highlight: [77, 77] },
          { sentence: "Peer pressure can lead to depression, low", blank: "self-confidence", after: ", distance from family and poor school performance.", highlight: [186, 186] },
          { sentence: "The author advises teens to choose the right", blank: "friends", after: ".", highlight: [254, 254] },
        ],
      },

      // Level 2 — Different words, more variety
      2: {
        instruction: "Complete each sentence with NO MORE THAN TWO WORDS from the passage.",
        items: [
          { sentence: "Peer pressure is when you do things because you want to be", blank: "accepted or valued", after: "by your friends.", highlight: [145, 147] },
          { sentence: "If teens fail to follow their group, they may not be accepted or may even be", blank: "bullied", after: ".", highlight: [174, 174] },
          { sentence: "70% of teenage smokers surveyed in the US started smoking because of their", blank: "friends", after: ".", highlight: [222, 222] },
          { sentence: "The author says it is not always easy to", blank: "stand up", after: "to peer pressure.", highlight: [233, 234] },
          { sentence: "Don't hesitate to talk to an adult when the situation looks", blank: "dangerous", after: ".", highlight: [276, 276] },
        ],
      },

      // Level 3 — Harder words
      3: {
        instruction: "Complete each sentence with ONE WORD ONLY from the passage.",
        items: [
          { sentence: "The emails point to the effects of peer", blank: "pressure", after: ".", highlight: [133, 133] },
          { sentence: "Peer pressure can also lead to bigger social", blank: "issues", after: ".", highlight: [201, 201] },
          { sentence: "It was", blank: "reported", after: "that 70% of teenage smokers started smoking because of friends.", highlight: [204, 204] },
          { sentence: "Sooner or later you need to", blank: "decide", after: "what is best for you.", highlight: [245, 245] },
          { sentence: "Don't", blank: "hesitate", after: "to talk to an adult when the situation looks dangerous.", highlight: [266, 266] },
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
            text: "Why don't Thanh's parents want him to hang out with his school friends?",
            options: [
              "Because they think the friends are a bad influence",
              "Because Thanh doesn't do well at school",
              "Because the friends live too far away",
              "Because Thanh spends too much money"
            ],
            correct: 0,
          },
          {
            text: "What did Van do that made her parents angry?",
            options: [
              "She skipped school",
              "She coloured her hair and painted her nails",
              "She got into a fight at school",
              "She failed her exams"
            ],
            correct: 1,
          },
          {
            text: "What is peer pressure according to paragraph [A]?",
            options: [
              "Pressure from parents to study harder",
              "Pressure from teachers to follow school rules",
              "Doing things because you want to be accepted by your friends",
              "Pressure to get good exam results"
            ],
            correct: 2,
          },
          {
            text: "What percentage of teenage smokers in the US started smoking because of friends?",
            options: [
              "55%",
              "60%",
              "70%",
              "80%"
            ],
            correct: 2,
          },
          {
            text: "What does paragraph [C] advise teenagers to do?",
            options: [
              "Follow their friends in everything",
              "Choose the right friends and learn to say no",
              "Stop going to school",
              "Never talk to adults about their problems"
            ],
            correct: 1,
          },
        ],
      },

      // Level 2 — Vocabulary & usage
      2: {
        questions: [
          {
            text: "What does 'the odd one out' mean in this context?",
            options: [
              "The person who is different from the rest of the group",
              "The person who is the most intelligent",
              "The person who always arrives late",
              "The person who causes trouble"
            ],
            correct: 0,
          },
          {
            text: "The word 'influence' in the passage is closest in meaning to ___.",
            options: [
              "effect or impact on someone's behaviour",
              "a type of illness",
              "friendship",
              "entertainment"
            ],
            correct: 0,
          },
          {
            text: "Which of the following is NOT mentioned as an effect of peer pressure?",
            options: [
              "Depression",
              "Low self-confidence",
              "Weight gain",
              "Distance from family"
            ],
            correct: 2,
          },
          {
            text: "The phrase 'stand up to' in paragraph [C] means ___.",
            options: [
              "stand on your feet",
              "resist or oppose",
              "support or agree with",
              "run away from"
            ],
            correct: 1,
          },
          {
            text: "Why does the author mention the statistic about teenage smokers?",
            options: [
              "To promote anti-smoking campaigns",
              "To show that smoking is healthy",
              "To give an example of how peer pressure leads to bigger social issues",
              "To compare US teens with Vietnamese teens"
            ],
            correct: 2,
          },
        ],
      },

      // Level 3 — Analysis & inference
      3: {
        questions: [
          {
            text: "What can be inferred about the relationship between Thanh and his parents?",
            options: [
              "They have the same hobbies",
              "They have different views on his friendships",
              "They always agree with each other",
              "They never talk to each other"
            ],
            correct: 1,
          },
          {
            text: "The article is most likely from ___.",
            options: [
              "a textbook about history",
              "a cooking magazine",
              "a teen advice column or website",
              "a scientific journal"
            ],
            correct: 2,
          },
          {
            text: "What is the overall tone of paragraph [C]?",
            options: [
              "Critical and angry",
              "Sad and hopeless",
              "Encouraging and supportive",
              "Neutral and indifferent"
            ],
            correct: 2,
          },
          {
            text: "The author's main purpose in writing this article is to ___.",
            options: [
              "help teenagers understand and deal with peer pressure",
              "blame parents for not understanding their children",
              "encourage teenagers to follow their friends",
              "discuss the benefits of peer pressure"
            ],
            correct: 0,
          },
          {
            text: "Which statement best summarises the article?",
            options: [
              "Teenagers should always listen to their parents",
              "Peer pressure is a common issue for teenagers, but they can learn to handle it",
              "All teenagers smoke because of their friends",
              "Video games are the biggest problem for teenagers"
            ],
            correct: 1,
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
          { text: "How old is Thanh?", answer: "17" },
          { text: "What does Van not want to be?", answer: "the odd one out" },
          { text: "What percentage of teenage smokers started smoking because of friends?", answer: "70%" },
        ],
      },

      // Level 2 — Word-level scanning
      2: {
        instruction: "Find the exact word or phrase in the passage. Write it, then click 'Reveal' to check.",
        questions: [
          { text: "Find the phrase that means 'accepted or respected' by friends.", answer: "accepted or valued" },
          { text: "What word describes the type of pressure from friends?", answer: "peer pressure" },
          { text: "What negative effects can peer pressure lead to, apart from depression?", answer: "low self-confidence, distance from family and poor school performance" },
        ],
      },

      // Level 3 — Phrase retrieval & paraphrase
      3: {
        instruction: "Find the answer in the passage using your own words where needed. Write it, then click 'Reveal' to check.",
        questions: [
          { text: "What advice does the author give about situations that seem dangerous?", answer: "Don't hesitate to talk to an adult" },
          { text: "Why might teens who don't follow their group face problems?", answer: "They may not be accepted or may even be bullied" },
          { text: "According to the article, what should you decide sooner or later?", answer: "What is best for you" },
        ],
      },
    },
  },

};
