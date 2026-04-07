// =============================================================================
// paragraphs.js — Danh sach cac paragraph cua bai doc
// =============================================================================
//
// DE THEM PARAGRAPH MOI:
//   1. Tao file data.js trong folder /Part X/
//   2. Them entry vao mang PARAGRAPHS ben duoi
//
// CAU TRUC MOI ENTRY:
//   id       → chu cai (A, B, C…) — dung lam key
//   label    → hien thi tren tab header
//   dataUrl  → duong dan tuyet doi tu goc server
// =============================================================================

const PARAGRAPHS = [
  { id: 'A', label: 'Para A', dataUrl: '/Part A/data.js' },
  { id: 'B', label: 'Para B', dataUrl: '/Part B/data.js' },
  { id: 'C', label: 'Para C', dataUrl: '/Part C/data.js' },
  { id: 'D', label: 'Para D', dataUrl: '/Part D/data.js' },
  { id: 'E', label: 'Para E', dataUrl: '/Part E/data.js' },
  { id: 'actual-test', label: '📋 Actual Test', special: true },
];
