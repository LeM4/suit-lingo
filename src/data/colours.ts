import { isFaced, type Picks } from "./options";
import type { WeaveKind } from "../sketches/Weave";

/*
  Colour advice. The occasion, shirt, tie, shoe and lining pairings follow the Vietnamese
  tailoring references in the page footer; pattern suggestions are standard menswear practice.
  Screen colours are approximations: always judge the real cloth in daylight.
*/

export type Swatch = { id: string; name: string; hex: string; vn?: string };

export type StyleTag = "classic" | "db" | "stand" | "evening" | "soft";

export const STYLE_LABEL: Record<StyleTag, string> = {
  classic: "a classic single-breasted suit",
  db: "a double-breasted suit",
  stand: "a mandarin-collar jacket",
  evening: "an evening jacket",
  soft: "a soft, unpadded suit",
};

/** Reads the builder picks and names the family of suit they describe. */
export function styleOf(picks: Picks): StyleTag {
  if (picks.lapel === "mandarin") return "stand";
  if (picks.lapel === "shawl" || isFaced(picks)) return "evening";
  if (picks.front === "db") return "db";
  if (picks.pockets === "patch" || picks.lining === "unlined") return "soft";
  return "classic";
}

export const LININGS: Swatch[] = [
  { id: "tonal", name: "Tonal", hex: "" },
  { id: "burgundy", name: "Burgundy", hex: "#5c1f2b" },
  { id: "navy", name: "Navy", hex: "#1f2a44" },
  { id: "gold", name: "Old gold", hex: "#b58a2c" },
  { id: "ivory", name: "Champagne", hex: "#ddd3bd" },
  { id: "teal", name: "Petrol teal", hex: "#1d4f55" },
  { id: "forest", name: "Forest green", hex: "#26432f" },
  { id: "purple", name: "Aubergine", hex: "#3f2b5e" },
  { id: "silver", name: "Silver grey", hex: "#9ea4ab" },
  { id: "rust", name: "Rust", hex: "#a2522b" },
  { id: "sky", name: "Sky blue", hex: "#8fb0cf" },
  { id: "scarlet", name: "Scarlet", hex: "#99202a" },
  { id: "black", name: "Black", hex: "#18181b" },
];

export const BUTTONS: Swatch[] = [
  { id: "horn-dark", name: "Dark horn", hex: "#2b211b", vn: "nút sừng" },
  { id: "horn-brown", name: "Brown horn", hex: "#6a4a32", vn: "nút sừng" },
  { id: "black", name: "Black", hex: "#121214" },
  { id: "corozo", name: "Cream corozo", hex: "#d7cdb6", vn: "nút corozo" },
  { id: "pearl", name: "Mother-of-pearl", hex: "#cdd1d6", vn: "nút xà cừ" },
  { id: "gunmetal", name: "Gunmetal", hex: "#50545a", vn: "nút kim loại" },
  { id: "brass", name: "Antique brass", hex: "#9b7d3f", vn: "nút kim loại" },
  { id: "covered", name: "Cloth-covered", hex: "", vn: "cúc bọc vải" },
];

export const TRIMS: Swatch[] = [
  { id: "bronze", name: "Antique bronze", hex: "#8f6c3a" },
  { id: "gold", name: "Old gold", hex: "#b8963e" },
  { id: "silver", name: "Silver", hex: "#a7abb0" },
  { id: "ivory", name: "Ivory", hex: "#e3dccb" },
  { id: "burgundy", name: "Burgundy", hex: "#6a2431" },
  { id: "black", name: "Black", hex: "#151517" },
];

/* ---------- What is worn with the suit ---------- */

export const SHIRTS = [
  { id: "white", name: "White", hex: "#f5f5f2" },
  { id: "ivory", name: "Ivory", hex: "#efe9da" },
  { id: "blue", name: "Light blue", hex: "#c9d8ea" },
  { id: "pink", name: "Pale pink", hex: "#edd5d8" },
  { id: "lavender", name: "Lavender", hex: "#ddd5ea" },
  { id: "black", name: "Black", hex: "#1c1c1f" },
] as const satisfies readonly Swatch[];

export const TIES = [
  { id: "navy", name: "Navy", hex: "#1c2743" },
  { id: "burgundy", name: "Burgundy", hex: "#6a2431" },
  { id: "silver", name: "Silver grey", hex: "#a9adb3" },
  { id: "black", name: "Black", hex: "#151517" },
  { id: "forest", name: "Dark green", hex: "#26432f" },
  { id: "brown", name: "Chocolate brown", hex: "#4a3327" },
  { id: "rust", name: "Rust", hex: "#a2522b" },
  { id: "mustard", name: "Mustard", hex: "#b8963e" },
] as const satisfies readonly Swatch[];

export const SQUARES = [
  { id: "white", name: "White", hex: "#f7f7f4" },
  { id: "cream", name: "Cream", hex: "#ebe3cf" },
  { id: "navy", name: "Navy", hex: "#22304f" },
] as const satisfies readonly Swatch[];

export const SHOES = [
  { id: "black", name: "Black oxfords", hex: "#17171a" },
  { id: "darkbrown", name: "Dark brown oxfords", hex: "#3b2619" },
  { id: "brown", name: "Brown derbies", hex: "#6e4629" },
  { id: "tan", name: "Tan loafers", hex: "#a8713f" },
  { id: "suede", name: "Brown suede loafers", hex: "#7d5c43" },
  { id: "patent", name: "Black patent oxfords", hex: "#0d0d10" },
] as const satisfies readonly Swatch[];

export type ShirtId = (typeof SHIRTS)[number]["id"];
export type TieId = (typeof TIES)[number]["id"] | "none";
export type SquareId = (typeof SQUARES)[number]["id"] | "none";
export type ShoeId = (typeof SHOES)[number]["id"];

/** One complete way to wear the suit. */
export type Outfit = { id: string; name: string; shirt: ShirtId; tie: TieId; square: SquareId; shoes: ShoeId; why: string };

/** The jacket or the trousers worn with a piece in another colour. Shown as advice, never ordered. */
export type Apart = { id: string; name: string; jacket: string; trousers: string; shirt: ShirtId; tie: TieId; shoes: ShoeId; bow?: boolean; why: string };

const slug = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, "-");
const outfit = (name: string, shirt: ShirtId, tie: TieId, square: SquareId, shoes: ShoeId, why: string): Outfit => ({ id: slug(name), name, shirt, tie, square, shoes, why });
const apart = (name: string, jacket: string, trousers: string, shirt: ShirtId, tie: TieId, shoes: ShoeId, why: string, bow = false): Apart => ({
  id: slug(name),
  name,
  jacket,
  trousers,
  shirt,
  tie,
  shoes,
  bow,
  why,
});

export type Cloth = Swatch & {
  /** The character of the colour in one or two sentences. */
  reads: string;
  /** Where it belongs. */
  wear: string;
  /** Weaves and patterns that suit it, best first. */
  patterns: WeaveKind[];
  patternNote: string;
  linings: string[];
  buttons: string[];
  /** Under-layers for a mandarin collar, which takes no tie. */
  shirts: ShirtId[];
  trims: string[];
  /** Complete outfits for the full suit, safest first. */
  outfits: Outfit[];
  /** The jacket or trousers worn separately. */
  apart: Apart[];
  /** Why the suit should stay together, when it should. */
  apartNote?: string;
  avoid: string;
  /** Which families of suit this colour is suggested for. */
  fits: StyleTag[];
};

export const CLOTHS: Cloth[] = [
  {
    id: "navy",
    name: "Navy",
    vn: "xanh navy",
    hex: "#1e2a47",
    reads: "The first suit to own. Serious without being heavy, and it suits nearly every skin tone.",
    wear: "Work, interviews, weddings, dinners.",
    patterns: ["twill", "pinstripe", "chalkstripe", "birdseye", "hopsack", "windowpane"],
    patternNote: "Navy takes stripes better than any other colour. A plain twill is the one-suit answer.",
    linings: ["tonal", "burgundy", "gold", "sky"],
    buttons: ["horn-dark", "horn-brown", "brass"],
    shirts: ["white", "blue", "pink"],
    trims: ["gold", "ivory", "burgundy"],
    outfits: [
      outfit("The safe one", "white", "burgundy", "white", "darkbrown", "A white shirt and a burgundy tie are the most dependable pairing in menswear. Suit, shirt and tie sit at three clearly different depths."),
      outfit("With colour", "white", "mustard", "white", "brown", "Mustard is the warm accent navy was made for. The square stays white, so only one thing asks for attention."),
      outfit("Dressed up", "white", "silver", "white", "black", "A silver tie and black shoes make the same suit formal enough for a wedding or an evening reception."),
      outfit("No tie", "blue", "none", "white", "tan", "Light blue shirt, open collar, lighter shoes. The pocket square keeps it from looking as if you forgot the tie."),
    ],
    apart: [
      apart("With grey trousers", "navy", "midgrey", "blue", "burgundy", "darkbrown", "A navy jacket over mid-grey trousers is the most useful odd pairing there is. It works because the two differ clearly in colour and in depth."),
      apart("With sand trousers", "navy", "sand", "white", "none", "suede", "The summer version: pale trousers, an open collar and suede loafers."),
    ],
    avoid: "A black tie, and a navy tie the same depth as the suit, which disappears into the jacket.",
    fits: ["classic", "db", "stand"],
  },
  {
    id: "midnight",
    name: "Midnight blue",
    hex: "#121a2c",
    reads: "Darker than navy and close to black indoors. Under evening light it looks richer than black does.",
    wear: "Evening, weddings, formal dinners.",
    patterns: ["twill", "flannel", "birdseye", "herringbone"],
    patternNote: "Keep it plain or nearly so. At this depth a bold pattern disappears, so let the weave supply the texture.",
    linings: ["tonal", "burgundy", "silver", "purple"],
    buttons: ["black", "horn-dark", "covered", "gunmetal"],
    shirts: ["white", "blue", "black"],
    trims: ["silver", "bronze", "black"],
    outfits: [
      outfit("The safe one", "white", "black", "white", "black", "Black and white on midnight blue is the nearest a suit gets to black tie."),
      outfit("With colour", "white", "burgundy", "white", "black", "One deep colour at the neck. Everything else stays black and white."),
      outfit("Dressed up", "white", "silver", "white", "black", "Silver is the classic wedding tie. It reads lighter and more festive than black."),
      outfit("No tie", "black", "none", "none", "black", "A black shirt or a fine roll-neck. Dark on dark works here only because both colours are nearly black."),
    ],
    apart: [],
    apartNote: "Midnight blue is too formal to split. Wear the jacket and the trousers together.",
    avoid: "Brown shoes and pale, sporty ties. This is an evening colour.",
    fits: ["evening", "db", "stand", "classic"],
  },
  {
    id: "charcoal",
    name: "Charcoal",
    vn: "xám than",
    hex: "#34373c",
    reads: "The second suit to own. Quieter than navy and at home in any meeting room.",
    wear: "Office, signings, evening dinners.",
    patterns: ["twill", "chalkstripe", "pinstripe", "herringbone", "flannel", "sharkskin"],
    patternNote: "Charcoal is the classic ground for a chalk stripe, and flannel gives it depth.",
    linings: ["tonal", "burgundy", "purple", "teal"],
    buttons: ["horn-dark", "black", "gunmetal"],
    shirts: ["white", "blue", "pink"],
    trims: ["silver", "bronze", "black"],
    outfits: [
      outfit("The safe one", "white", "navy", "white", "black", "The meeting-room standard. A navy tie on charcoal is quiet and never wrong."),
      outfit("With colour", "white", "burgundy", "white", "black", "Burgundy is the one strong colour that always sits well on grey."),
      outfit("Softer", "pink", "navy", "white", "darkbrown", "A pale pink shirt warms the grey. The tie stays dark and plain, so the shirt is the only soft note."),
      outfit("Dressed up", "white", "silver", "white", "black", "Grey, silver and white with black shoes: cool and formal."),
    ],
    apart: [
      apart("Trousers with a navy jacket", "navy", "charcoal", "white", "burgundy", "black", "Charcoal trousers are worth more on their own than the jacket is. Under a navy jacket they make the dressiest odd pairing."),
    ],
    avoid: "A grey tie the same depth as the suit, and light brown shoes.",
    fits: ["classic", "db", "stand"],
  },
  {
    id: "midgrey",
    name: "Mid grey",
    vn: "xám",
    hex: "#6f747a",
    reads: "Friendlier than charcoal, and the colour that shows a check most clearly.",
    wear: "Office, daytime weddings, travel.",
    patterns: ["sharkskin", "glencheck", "flannel", "birdseye", "herringbone", "windowpane", "houndstooth"],
    patternNote: "This is where glen check and windowpane look their best. Keep the shirt and tie plain if the cloth is checked.",
    linings: ["tonal", "burgundy", "navy", "sky"],
    buttons: ["horn-dark", "horn-brown", "gunmetal"],
    shirts: ["white", "blue", "lavender"],
    trims: ["black", "silver", "burgundy"],
    outfits: [
      outfit("The safe one", "white", "navy", "white", "black", "Grey is the most flexible ground there is, and navy on white is its plainest answer."),
      outfit("With colour", "blue", "burgundy", "white", "darkbrown", "Light blue shirt, burgundy tie, brown shoes. Friendlier than black and white, and still fit for the office."),
      outfit("Softer", "lavender", "navy", "white", "black", "A lavender or pale pink shirt is at its best against grey. Keep the tie dark."),
      outfit("No tie", "white", "none", "navy", "brown", "An open collar with a navy square in the pocket. Grey is the easiest suit to dress down."),
    ],
    apart: [
      apart("Trousers with a navy jacket", "navy", "midgrey", "blue", "burgundy", "darkbrown", "Mid-grey trousers go under almost any jacket. Navy is the classic one."),
    ],
    avoid: "A grey tie the same depth as the suit.",
    fits: ["classic", "db", "soft"],
  },
  {
    id: "lightgrey",
    name: "Light grey",
    vn: "xám nhạt",
    hex: "#a8adb2",
    reads: "A daytime, warm-weather colour. Cool to look at and to wear.",
    wear: "Summer office, outdoor weddings, daytime events.",
    patterns: ["plain", "hopsack", "sharkskin", "glencheck", "windowpane"],
    patternNote: "Choose an open weave. Pale cloth shows every crease and mark, so favour texture over smooth worsted.",
    linings: ["tonal", "sky", "navy", "ivory"],
    buttons: ["horn-brown", "gunmetal", "corozo"],
    shirts: ["white", "blue", "pink"],
    trims: ["black", "silver", "ivory"],
    outfits: [
      outfit("The safe one", "white", "navy", "white", "brown", "A pale suit needs a dark tie. It gives the outfit the weight the cloth does not have."),
      outfit("With colour", "blue", "burgundy", "white", "darkbrown", "Blue shirt and burgundy tie: the grey sits back and lets the two colours work."),
      outfit("No tie", "white", "none", "navy", "tan", "White shirt, open collar, tan loafers. A navy square is the dark note the tie would have been."),
    ],
    apart: [apart("Trousers with a navy jacket", "navy", "lightgrey", "white", "none", "tan", "Pale grey trousers under a navy jacket: the summer blazer look.")],
    avoid: "Pale ties, which wash the outfit out, and black shoes, which look heavy under pale cloth.",
    fits: ["soft", "classic"],
  },
  {
    id: "black",
    name: "Black",
    vn: "đen",
    hex: "#18181b",
    reads: "For ceremony and evening. In daylight it looks heavier and flatter than navy or charcoal.",
    wear: "Evening events, galas, formal ceremonies.",
    patterns: ["twill", "plain", "herringbone", "flannel"],
    patternNote: "Black wants a matte, plain cloth. A tonal herringbone adds depth without reading as a pattern.",
    linings: ["tonal", "teal", "burgundy", "gold", "scarlet"],
    buttons: ["black", "covered", "gunmetal", "brass"],
    shirts: ["white", "ivory", "black"],
    trims: ["bronze", "gold", "silver"],
    outfits: [
      outfit("The safe one", "white", "black", "white", "black", "Black and white, nothing else. This is the ceremony outfit, and it looks best after dark."),
      outfit("With colour", "white", "burgundy", "white", "black", "A deep red is the one colour that keeps a black suit formal."),
      outfit("Dressed up", "white", "silver", "white", "black", "Silver lifts black for a wedding or a reception."),
      outfit("No tie", "black", "none", "none", "black", "All black, over a shirt or a fine roll-neck. Sharp at night and flat in daylight."),
    ],
    apart: [],
    apartNote: "A black suit jacket worn alone looks like half a suit. Keep the two pieces together.",
    avoid: "Brown shoes, a brown tie, and bright ties, which take away its formality.",
    fits: ["stand", "evening"],
  },
  {
    id: "espresso",
    name: "Espresso brown",
    vn: "nâu",
    hex: "#3b2b23",
    reads: "Warm, a little unexpected, and at its best in a textured cloth.",
    wear: "Autumn and winter, relaxed offices, dinners.",
    patterns: ["flannel", "herringbone", "chalkstripe", "twill", "birdseye"],
    patternNote: "Brown lives on texture. Flannel and herringbone look richer than a flat worsted.",
    linings: ["tonal", "rust", "forest", "ivory", "gold"],
    buttons: ["horn-dark", "horn-brown", "brass"],
    shirts: ["ivory", "blue", "white"],
    trims: ["bronze", "ivory", "gold"],
    outfits: [
      outfit("The safe one", "blue", "navy", "cream", "brown", "Blue against brown is the Italian habit: a cool shirt and tie on a warm suit."),
      outfit("With colour", "ivory", "rust", "cream", "brown", "Rust and ivory keep everything in the warm half of the palette."),
      outfit("Dressed up", "white", "burgundy", "white", "darkbrown", "A wine-red tie on a white shirt is as smart as a brown suit gets."),
      outfit("No tie", "ivory", "none", "cream", "suede", "An open ivory collar or a cream roll-neck, with suede shoes."),
    ],
    apart: [
      apart("With grey trousers", "espresso", "midgrey", "blue", "navy", "darkbrown", "A brown jacket over grey flannel trousers: warm above, cool below."),
      apart("With cream trousers", "espresso", "cream", "white", "none", "suede", "For summer, the same jacket over cream trousers with no tie."),
    ],
    avoid: "Black shoes, a black tie and cold greys.",
    fits: ["db", "classic", "soft"],
  },
  {
    id: "tobacco",
    name: "Tobacco",
    hex: "#7b5637",
    reads: "A summer brown. Relaxed and sunny, and better in linen or a linen blend than in smooth wool.",
    wear: "Summer, travel, daytime parties.",
    patterns: ["hopsack", "plain", "herringbone", "glencheck"],
    patternNote: "Pick an open, slubby weave. In smooth worsted this colour looks like a uniform.",
    linings: ["tonal", "ivory", "sky", "forest"],
    buttons: ["horn-brown", "horn-dark", "corozo"],
    shirts: ["white", "blue", "ivory"],
    trims: ["ivory", "bronze", "black"],
    outfits: [
      outfit("The safe one", "blue", "navy", "cream", "suede", "Light blue shirt, navy tie, suede loafers. The Italian summer formula, and the reason this colour exists."),
      outfit("Dressed up", "white", "navy", "white", "brown", "White shirt and leather shoes sharpen it for a daytime wedding."),
      outfit("With colour", "white", "forest", "cream", "brown", "Dark green and brown are neighbours, so the pairing is rich without being loud."),
      outfit("No tie", "white", "none", "cream", "tan", "Open collar and tan loafers. This is how the suit is worn most of the time."),
    ],
    apart: [apart("With cream trousers", "tobacco", "cream", "blue", "none", "suede", "The jacket over cream trousers is a complete summer outfit of its own.")],
    avoid: "Black shoes or a black tie.",
    fits: ["soft"],
  },
  {
    id: "forest",
    name: "Forest green",
    hex: "#24392d",
    reads: "The quiet alternative to navy. Dark enough to pass anywhere, and clearly not another blue suit.",
    wear: "Creative events, dinners, autumn weddings.",
    patterns: ["flannel", "twill", "herringbone", "windowpane", "glencheck"],
    patternNote: "Keep the green dark and the pattern faint. A tonal herringbone or check is plenty.",
    linings: ["tonal", "gold", "burgundy", "ivory"],
    buttons: ["horn-dark", "horn-brown", "brass"],
    shirts: ["ivory", "white", "blue"],
    trims: ["gold", "bronze", "ivory"],
    outfits: [
      outfit("The safe one", "ivory", "brown", "cream", "darkbrown", "Brown and cream are the natural partners of green."),
      outfit("With colour", "white", "burgundy", "white", "darkbrown", "Burgundy is the accent for dark green. Keep it deep: a bright red reads as Christmas."),
      outfit("Calmer", "blue", "navy", "white", "darkbrown", "Navy quiets the green down for a dinner or a wedding."),
      outfit("No tie", "ivory", "none", "cream", "suede", "An ivory shirt or roll-neck under dark green, with suede shoes."),
    ],
    apart: [apart("With grey trousers", "forest", "midgrey", "white", "navy", "darkbrown", "As a jacket, dark green behaves like navy: grey trousers and brown shoes.")],
    avoid: "A bright red tie, and a green tie in the same tone as the suit.",
    fits: ["stand", "db", "classic"],
  },
  {
    id: "olive",
    name: "Olive",
    vn: "xanh rêu",
    hex: "#55563a",
    reads: "Casual and earthy. A suit you can also wear as separates.",
    wear: "Weekends, creative offices, summer.",
    patterns: ["hopsack", "plain", "twill", "herringbone"],
    patternNote: "Matte and textured. Cotton drill, hopsack or a linen blend all suit it.",
    linings: ["tonal", "rust", "ivory", "navy"],
    buttons: ["horn-brown", "horn-dark", "corozo"],
    shirts: ["ivory", "white", "blue"],
    trims: ["ivory", "bronze", "black"],
    outfits: [
      outfit("The safe one", "white", "brown", "cream", "brown", "A chocolate tie and brown shoes keep olive in its own earthy family."),
      outfit("With colour", "ivory", "rust", "cream", "suede", "Rust is the warm accent for olive, and it is at its best in a matte or knitted tie."),
      outfit("Calmer", "blue", "navy", "white", "brown", "A light blue shirt and a navy tie cool the green down."),
      outfit("No tie", "white", "none", "cream", "suede", "White shirt, open collar, suede loafers."),
    ],
    apart: [
      apart("With cream trousers", "olive", "cream", "white", "none", "suede", "An olive jacket over cream trousers is an easy summer pairing."),
      apart("Trousers with a navy jacket", "navy", "olive", "blue", "none", "suede", "Olive trousers are a good partner for a navy jacket when grey feels too formal."),
    ],
    avoid: "A bright red tie, a green tie in the same tone, and black shoes.",
    fits: ["soft"],
  },
  {
    id: "burgundy",
    name: "Burgundy",
    vn: "đỏ rượu",
    hex: "#4b1f29",
    reads: "A statement for the evening, at its best in a rich or textured cloth such as velvet.",
    wear: "Evening parties and art events. Not an office colour.",
    patterns: ["twill", "flannel", "herringbone"],
    patternNote: "Plain only. The colour is already the pattern.",
    linings: ["tonal", "black", "gold", "navy"],
    buttons: ["black", "horn-dark", "covered"],
    shirts: ["white", "black"],
    trims: ["black", "gold", "bronze"],
    outfits: [
      outfit("The safe one", "white", "black", "white", "black", "Let the suit be the only colour, with black and white around it."),
      outfit("Calmer", "white", "navy", "white", "black", "A navy tie is a little softer than black against the red."),
      outfit("No tie", "black", "none", "none", "black", "A black shirt or roll-neck: the late-evening version."),
    ],
    apart: [apart("With black trousers", "burgundy", "black", "white", "black", "black", "Worn as an evening jacket over black trousers, it is easier to carry than the full suit.")],
    avoid: "Any second strong colour, and brown shoes.",
    fits: ["evening", "stand"],
  },
  {
    id: "airforce",
    name: "Air force blue",
    hex: "#3f5878",
    reads: "Lighter and livelier than navy. Good in daylight, and flattering on darker skin.",
    wear: "Summer weddings, daytime events, relaxed offices.",
    patterns: ["plain", "hopsack", "sharkskin", "glencheck", "windowpane"],
    patternNote: "A colour for open weaves and quiet checks. Leave the stripes to navy.",
    linings: ["tonal", "navy", "ivory", "rust"],
    buttons: ["horn-brown", "horn-dark", "pearl"],
    shirts: ["white", "blue", "pink"],
    trims: ["ivory", "silver", "black"],
    outfits: [
      outfit("The safe one", "white", "navy", "white", "brown", "A tie darker than the suit and brown shoes: easy and right for daytime."),
      outfit("With colour", "white", "rust", "white", "brown", "Rust sits opposite blue, so each makes the other look stronger."),
      outfit("Softer", "pink", "navy", "white", "darkbrown", "A pale pink shirt suits a mid blue. The tie stays dark."),
      outfit("No tie", "white", "none", "white", "tan", "White shirt, open collar and tan loafers for a summer wedding."),
    ],
    apart: [
      apart("With sand trousers", "airforce", "sand", "white", "none", "tan", "Blue above and sand below is the warm-weather pairing."),
      apart("With grey trousers", "airforce", "midgrey", "white", "navy", "darkbrown", "Over mid-grey trousers the jacket is smart enough for the office."),
    ],
    avoid: "A tie in the same blue as the suit, and black shoes in daylight.",
    fits: ["soft", "classic"],
  },
  {
    id: "sage",
    name: "Sage grey",
    hex: "#8c9783",
    reads: "A soft grey-green that flatters in daylight and photographs well outdoors.",
    wear: "Summer, garden weddings, relaxed dinners.",
    patterns: ["plain", "hopsack", "herringbone"],
    patternNote: "Wool, silk and linen blends carry this colour best. Avoid a shiny cloth.",
    linings: ["tonal", "ivory", "forest", "rust"],
    buttons: ["horn-brown", "corozo", "horn-dark"],
    shirts: ["white", "ivory", "blue"],
    trims: ["ivory", "bronze", "black"],
    outfits: [
      outfit("The safe one", "white", "brown", "cream", "brown", "Brown and cream keep a pale green soft."),
      outfit("Calmer", "blue", "navy", "white", "brown", "A navy tie on a light blue shirt gives it enough weight for a wedding."),
      outfit("With colour", "white", "rust", "cream", "tan", "Rust warms sage up for a garden party."),
      outfit("No tie", "white", "none", "cream", "suede", "Open collar and suede loafers."),
    ],
    apart: [apart("With cream trousers", "sage", "cream", "white", "none", "tan", "The jacket over cream trousers, with no tie.")],
    avoid: "Black shoes, and anything with a shine.",
    fits: ["soft"],
  },
  {
    id: "sand",
    name: "Sand",
    vn: "be",
    hex: "#b9a78b",
    reads: "The warm-weather suit. Light, relaxed, and best a little rumpled.",
    wear: "Summer, outdoor and daytime weddings, travel.",
    patterns: ["plain", "hopsack", "herringbone", "glencheck"],
    patternNote: "Linen, or a wool, silk and linen blend. Texture keeps a pale suit from looking flat.",
    linings: ["tonal", "sky", "ivory", "forest"],
    buttons: ["horn-brown", "corozo", "pearl"],
    shirts: ["white", "blue"],
    trims: ["ivory", "bronze", "black"],
    outfits: [
      outfit("The safe one", "white", "navy", "white", "brown", "A pale suit wants one dark anchor, and a navy tie is the easiest."),
      outfit("With colour", "white", "rust", "white", "tan", "A brick-red tie and tan shoes for a summer wedding."),
      outfit("Calmer", "blue", "brown", "cream", "brown", "Light blue and chocolate brown: soft and warm, with nothing sharp in it."),
      outfit("No tie", "blue", "none", "white", "suede", "A light blue shirt, open, with suede loafers."),
    ],
    apart: [apart("Trousers with a navy jacket", "navy", "sand", "white", "none", "suede", "Sand trousers under a navy jacket is the pairing you will reach for most in summer.")],
    avoid: "Yellow or beige close to the suit colour, and black shoes or a black tie, which are too heavy.",
    fits: ["soft"],
  },
  {
    id: "cream",
    name: "Ivory cream",
    vn: "kem",
    hex: "#e5decd",
    reads: "Ivory rather than pure white. A dinner jacket for warm evenings, or a summer wedding suit.",
    wear: "Warm-weather black tie, beach and daytime weddings. Not as a guest at someone else's wedding.",
    patterns: ["plain", "hopsack", "twill"],
    patternNote: "Plain only, in a cloth heavy enough not to turn see-through.",
    linings: ["tonal", "gold", "sky", "burgundy"],
    buttons: ["corozo", "pearl", "covered"],
    shirts: ["white", "blue", "black"],
    trims: ["black", "gold", "bronze"],
    outfits: [
      outfit("The safe one", "blue", "navy", "white", "tan", "Cream needs something dark near the face. A navy tie on a light blue shirt does it without going heavy."),
      outfit("Softer", "white", "brown", "white", "brown", "Chocolate brown is gentler than navy against ivory."),
      outfit("No tie", "white", "none", "navy", "tan", "Open collar and loafers: the beach wedding outfit."),
    ],
    apart: [
      apart("With black trousers", "cream", "black", "white", "black", "patent", "The warm-weather dinner jacket: ivory above, black evening trousers below, and a black bow tie.", true),
      apart("With navy trousers", "cream", "navy", "blue", "none", "tan", "Cream above and navy below, with loafers."),
    ],
    avoid: "Black shoes in daylight.",
    fits: ["evening", "soft", "stand"],
  },
];

/* Black tie leaves nothing to choose, so every evening suit gets the same two outfits. */
const EVENING: Outfit[] = [
  outfit("Black tie", "white", "black", "white", "patent", "White shirt, a black bow tie in the lapel silk, a white linen square folded flat and black patent shoes. Black tie has one answer."),
  outfit("Without the shine", "white", "black", "white", "black", "The same outfit on plain black oxfords, polished hard. Just as correct, and the shoes get worn again."),
];

const UNDER: Record<ShirtId, string> = {
  white: "The sharpest contrast. A white band collar shows as a thin line above the jacket collar.",
  ivory: "Softer than white, and kinder to a warm-coloured cloth.",
  blue: "A pale blue band-collar shirt makes the jacket feel less like a uniform.",
  pink: "A pale pink band-collar shirt is the unexpected choice, for daytime only.",
  lavender: "A pale lavender band-collar shirt is the unexpected choice, for daytime only.",
  black: "Tone on tone. A black band-collar shirt or a fine roll-neck turns the jacket into one unbroken column.",
};

export const findCloth = (id: string): Cloth => CLOTHS.find((c) => c.id === id) ?? CLOTHS[0];

/** Which outfits apply depends on the cut: black tie for an evening suit, no tie at all under a mandarin collar. */
export function outfitsFor(clothId: string, picks: Picks): Outfit[] {
  const cloth = findCloth(clothId);
  if (picks.lapel === "mandarin") {
    return cloth.shirts.map((shirt) => ({ id: `under-${shirt}`, name: `${findShirt(shirt).name} underneath`, shirt, tie: "none", square: "none", shoes: cloth.id === "cream" ? "tan" : "black", why: UNDER[shirt] }));
  }
  return isFaced(picks) ? EVENING : cloth.outfits;
}

export const PATTERN_NAMES: Record<WeaveKind, string> = {
  twill: "Plain twill",
  plain: "Tropical / fresco",
  hopsack: "Hopsack",
  flannel: "Flannel",
  sharkskin: "Sharkskin",
  birdseye: "Birdseye",
  pinstripe: "Pinstripe",
  chalkstripe: "Chalk stripe",
  herringbone: "Herringbone",
  houndstooth: "Houndstooth",
  glencheck: "Glen check",
  windowpane: "Windowpane",
};
export const PATTERN_ORDER = Object.keys(PATTERN_NAMES) as WeaveKind[];

export type Colours = {
  cloth: string;
  pattern: WeaveKind;
  lining: string;
  buttons: string;
  trim: string;
  shirt: string;
  tie: string;
  square: string;
  shoes: string;
};

export const DEFAULT_COLOURS: Colours = {
  cloth: "navy",
  pattern: "twill",
  lining: "tonal",
  buttons: "horn-dark",
  trim: "gold",
  shirt: "white",
  tie: "burgundy",
  square: "white",
  shoes: "darkbrown",
};

const NONE: Swatch = { id: "none", name: "None", hex: "" };
const find = (list: readonly Swatch[], id: string) => list.find((s) => s.id === id) ?? list[0];
export const findLining = (id: string) => find(LININGS, id);
export const findButton = (id: string) => find(BUTTONS, id);
export const findShirt = (id: string) => find(SHIRTS, id);
export const findTrim = (id: string) => find(TRIMS, id);
export const findTie = (id: string) => (id === "none" ? NONE : find(TIES, id));
export const findSquare = (id: string) => (id === "none" ? NONE : find(SQUARES, id));
export const findShoes = (id: string) => find(SHOES, id);

type Worn = Pick<Colours, "shirt" | "tie" | "square" | "shoes">;
const sameOutfit = (a: Worn, b: Worn) => a.shirt === b.shirt && a.tie === b.tie && a.square === b.square && a.shoes === b.shoes;

/** The suggested outfit the current colours add up to, if any. */
export const currentOutfit = (colours: Colours, picks: Picks) => outfitsFor(colours.cloth, picks).find((o) => sameOutfit(o, colours));

/** Keeps what is worn with the suit if it is still one of the suggestions, and otherwise takes the safest. */
export function withOutfit(colours: Colours, picks: Picks): Colours {
  if (currentOutfit(colours, picks)) return colours;
  const { shirt, tie, square, shoes } = outfitsFor(colours.cloth, picks)[0];
  return { ...colours, shirt, tie, square, shoes };
}

/**
 * Switching cloth keeps any choice the new colour also suggests and replaces the rest with
 * that colour's first suggestion, so the suit never ends up in a clashing combination by accident.
 */
export function withCloth(colours: Colours, clothId: string, picks: Picks): Colours {
  const cloth = findCloth(clothId);
  const keep = <T extends string>(current: T, list: readonly T[]) => (list.includes(current) ? current : list[0]);
  return withOutfit(
    {
      ...colours,
      cloth: cloth.id,
      pattern: keep(colours.pattern, cloth.patterns),
      lining: keep(colours.lining, cloth.linings),
      buttons: keep(colours.buttons, cloth.buttons),
      trim: keep(colours.trim, cloth.trims),
    },
    picks,
  );
}

/** How the neck is dressed: nothing shows above a mandarin collar, and an evening suit takes a bow tie. */
export function neckOf(picks: Picks, colours: Colours): "none" | "tie" | "bow" | "open" {
  if (picks.lapel === "mandarin") return "none";
  if (isFaced(picks)) return "bow";
  return colours.tie === "none" ? "open" : "tie";
}

/** What is worn with the suit, as one line of text. */
export function wornWith(picks: Picks, colours: Colours): string {
  const neck = neckOf(picks, colours);
  const tie = findTie(colours.tie).name.toLowerCase();
  const parts = [
    `${findShirt(colours.shirt).name} shirt`,
    neck === "bow" ? `${tie} bow tie` : neck === "tie" ? `${tie} tie` : "no tie",
    ...(colours.square === "none" ? [] : [`${findSquare(colours.square).name.toLowerCase()} pocket square`]),
    findShoes(colours.shoes).name.toLowerCase(),
  ];
  return parts.join(", ");
}

/* ---------- Colour maths ---------- */

type Rgb = [number, number, number];
const toRgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
const toHex = (rgb: Rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

export function mix(a: string, b: string, amount: number): string {
  const x = toRgb(a);
  const y = toRgb(b);
  return toHex(x.map((v, i) => v + (y[i] - v) * amount) as Rgb);
}

export function luminance(hex: string): number {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export const isDark = (hex: string) => luminance(hex) < 0.2;

/** The second yarn colour of a patterned cloth: pale stripes on a dark suit, darker ones on a pale suit. */
export const contrastYarn = (hex: string) => (isDark(hex) ? mix(hex, "#ffffff", 0.74) : mix(hex, "#1f232b", 0.62));

// How far the second yarn of each weave sits from the cloth colour: barely for plain weaves, fully for stripes and checks.
const YARN_CONTRAST: Record<WeaveKind, number> = {
  twill: 0.26,
  plain: 0.22,
  hopsack: 0.3,
  flannel: 0.2,
  herringbone: 0.45,
  sharkskin: 0.55,
  birdseye: 0.8,
  pinstripe: 1,
  chalkstripe: 1,
  windowpane: 1,
  houndstooth: 1,
  glencheck: 1,
};

/** The second yarn for a close-up swatch of one weave in one cloth colour. */
export const swatchYarn = (hex: string, kind: WeaveKind) => mix(hex, contrastYarn(hex), YARN_CONTRAST[kind]);

/** A tonal lining is a shade off the cloth, so it is visible in the sketch without being a second colour. */
export const tonalLining = (hex: string) => (isDark(hex) ? mix(hex, "#ffffff", 0.16) : mix(hex, "#1f232b", 0.14));

export function liningHex(colours: Colours): string {
  const cloth = findCloth(colours.cloth);
  return colours.lining === "tonal" ? tonalLining(cloth.hex) : findLining(colours.lining).hex;
}

export function buttonHex(colours: Colours): string {
  const cloth = findCloth(colours.cloth);
  return colours.buttons === "covered" ? cloth.hex : findButton(colours.buttons).hex;
}

/**
 * Silk facings are black on a dark jacket and the jacket's own colour on a pale one. On a
 * near-black cloth the silk is drawn a step lighter, the way it looks when it catches the light.
 */
export function facingHex(clothHex: string): string {
  const l = luminance(clothHex);
  if (l > 0.25) return mix(clothHex, "#ffffff", 0.4);
  return l < 0.02 ? "#2c2c31" : "#131316";
}

/** Line colour that stays readable on a fill of the given colour. */
export const lineOn = (hex: string) => (isDark(hex) ? "rgb(255 255 255 / 0.74)" : "rgb(22 26 34 / 0.82)");
