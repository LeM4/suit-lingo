export type Phrase = { vn: string; en: string; note?: string };

/*
  Words and sentences come from the Vietnamese tailoring and language references listed in the
  page footer, plus plain dictionary words (len, lanh). Nothing here is machine-translated.
  Where a word differs by region, both forms are given.
*/
export const WORD_GROUPS: { title: string; words: Phrase[] }[] = [
  {
    title: "The shop and the garments",
    words: [
      { vn: "tiệm may", en: "tailor shop" },
      { vn: "thợ may", en: "tailor" },
      { vn: "may đo", en: "made to measure" },
      { vn: "bộ vest / com-lê", en: "suit" },
      { vn: "áo vest", en: "suit jacket" },
      { vn: "quần tây / quần âu", en: "suit trousers", note: "south / north" },
      { vn: "gile / ghi lê", en: "waistcoat" },
      { vn: "áo sơ mi", en: "shirt" },
      { vn: "cà vạt", en: "tie" },
      { vn: "nơ cổ", en: "bow tie" },
    ],
  },
  {
    title: "Cloth and inside",
    words: [
      { vn: "vải", en: "fabric" },
      { vn: "len", en: "wool" },
      { vn: "lanh", en: "linen" },
      { vn: "lụa", en: "silk" },
      { vn: "lót áo", en: "lining" },
      { vn: "túi trong", en: "inside pocket" },
      { vn: "thêu tên", en: "embroidered name" },
      { vn: "dán keo", en: "fused (glued)" },
      { vn: "số đo", en: "measurements" },
      { vn: "phân", en: "centimetre", note: "everyday word" },
    ],
  },
  {
    title: "Jacket",
    words: [
      { vn: "ve áo", en: "lapel" },
      { vn: "ve lụa", en: "silk-faced lapel" },
      { vn: "cổ áo", en: "collar" },
      { vn: "cổ tàu / cổ trụ", en: "mandarin collar" },
      { vn: "viền", en: "piping" },
      { vn: "vai", en: "shoulder" },
      { vn: "ngực", en: "chest" },
      { vn: "eo", en: "waist" },
      { vn: "tay áo", en: "sleeve" },
      { vn: "túi", en: "pocket" },
      { vn: "cúc / nút", en: "button", note: "north / south" },
      { vn: "xẻ sau", en: "vent" },
    ],
  },
  {
    title: "Trousers",
    words: [
      { vn: "cạp quần", en: "waistband" },
      { vn: "mông", en: "seat, hips" },
      { vn: "đùi", en: "thigh" },
      { vn: "đũng quần", en: "crotch" },
      { vn: "ống quần", en: "trouser leg" },
      { vn: "ly quần", en: "pleat" },
      { vn: "gấu / lai", en: "hem", note: "north / south" },
      { vn: "khoá kéo / dây kéo", en: "zip", note: "north / south" },
    ],
  },
];

export const SENTENCES: { title: string; phrases: Phrase[] }[] = [
  {
    title: "Ordering and timing",
    phrases: [
      { vn: "Em muốn may một bộ vest.", en: "I would like a suit made." },
      { vn: "Bao giờ thì lấy được ạ?", en: "When can I collect it?" },
      { vn: "Mai em qua thử lại được không?", en: "Can I come back tomorrow to try it again?" },
      { vn: "Em đi chiều thứ Bảy, kịp không chị?", en: "I leave on Saturday afternoon. Will it be ready in time?" },
    ],
  },
  {
    title: "Asking for a change",
    phrases: [
      { vn: "Bóp eo vào hai phân.", en: "Take the waist in two centimetres." },
      { vn: "Nới vai ra một chút.", en: "Let the shoulders out a little." },
      { vn: "Cắt tay ngắn đi.", en: "Make the sleeves shorter." },
      { vn: "Lên lai ba phân.", en: "Take the hem up three centimetres.", note: "north: Lên gấu ba phân." },
      { vn: "Còn vải để thả gấu không?", en: "Is there cloth left to let the hem down?" },
      { vn: "Chị sửa lại giúp em chỗ này.", en: "Please fix this part again." },
    ],
  },
  {
    title: "When it is right",
    phrases: [
      { vn: "Vừa rồi.", en: "It fits now." },
      { vn: "Vừa lắm, đẹp rồi chị ạ.", en: "It fits very well, it looks good." },
    ],
  },
];

/* Fit builder: garment part + degree + problem, in the order tailors say it ("Tay dài quá"). */
export const FIT_PARTS = [
  { vn: "Vai", en: "the shoulders", length: false },
  { vn: "Cổ", en: "the collar", length: false },
  { vn: "Ngực", en: "the chest", length: false },
  { vn: "Eo", en: "the waist", length: false },
  { vn: "Tay", en: "the sleeves", length: true },
  { vn: "Mông", en: "the seat", length: false },
  { vn: "Đùi", en: "the thighs", length: false },
  { vn: "Ống", en: "the trouser legs", length: true },
];

export const FIT_PROBLEMS = [
  { vn: "chật", en: "tight", length: false },
  { vn: "rộng", en: "loose", length: false },
  { vn: "dài", en: "long", length: true },
  { vn: "ngắn", en: "short", length: true },
];

export const FIT_DEGREES = [
  { id: "bit", label: "A little", build: (part: string, problem: string) => `${part} hơi ${problem}.`, en: (part: string, problem: string) => `${cap(part)} ${be(part)} a little ${problem}.` },
  { id: "too", label: "Too", build: (part: string, problem: string) => `${part} ${problem} quá.`, en: (part: string, problem: string) => `${cap(part)} ${be(part)} too ${problem}.` },
];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const be = (part: string) => (part.endsWith("s") ? "are" : "is");
