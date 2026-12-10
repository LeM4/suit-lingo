import mobImg from "../assets/chalk-stripe-double-breasted.webp";
import softImg from "../assets/neapolitan-soft-jacket.webp";
import { DEFAULT_COLOURS, withCloth, type Colours } from "./colours";
import { DEFAULT_PICKS, type Picks } from "./options";

export type StylePreset = {
  id: string;
  name: string;
  vn?: string;
  tagline: string;
  body: string;
  /** What to say at the counter, in the order a tailor asks. */
  ask: string[];
  cloth: string;
  when: string;
  /** What it is worn with: shirt, tie, shoes and the rest. */
  pair: string;
  photo?: { src: string; alt: string; caption: string };
  /** A longer explanation elsewhere on the page. */
  more?: { href: string; label: string };
  picks: Partial<Picks>;
  colours: Partial<Colours> & { cloth: string };
};

/** The full cut and colours a preset describes, on top of the safe defaults. */
export const picksOf = (style: StylePreset): Picks => ({ ...DEFAULT_PICKS, ...style.picks }) as Picks;
export const coloursOf = (style: StylePreset): Colours => ({ ...withCloth(DEFAULT_COLOURS, style.colours.cloth, picksOf(style)), ...style.colours });

/*
  Complete suits that are easy to order made to measure and hard to find on a shop rail.
  Each preset only lists what differs from the safe default in data/options.ts.
*/
export const STYLES: StylePreset[] = [
  {
    id: "stand",
    name: "Mandarin-collar suit",
    vn: "vest cổ tàu",
    tagline: "The Atreides look, made wearable",
    body: "A dark jacket with a standing collar instead of lapels, a hidden button front and a thin line of piping. It is the dress uniform from Dune with the costume parts taken off: no belt, no shoulder straps, normal length. Wear it over a band-collar shirt, a fine crew-neck or a thin roll-neck, never with a tie.",
    ask: [
      "Mandarin collar, 3 to 4 cm high, with firm interfacing so it stands",
      "Concealed placket, or dark metal buttons if you want them seen",
      "Piping on the collar and front edge, tonal or antique bronze",
      "Structured shoulders and jetted pockets",
      "Flat-front trousers with side adjusters and no belt loops",
    ],
    cloth: "Matte black or midnight wool, or a cavalry twill. Plain only.",
    when: "Evening events, galas and weddings. Not a meeting-room suit.",
    pair: "A black or white band-collar shirt or a thin roll-neck, and plain black shoes or boots. No tie and no pocket square.",
    picks: { lapel: "mandarin", closure: "concealed", trim: "contrast", shoulder: "padded", pockets: "jetted", rise: "high", waistband: "adjusters", brk: "none" },
    colours: { cloth: "black", pattern: "twill", lining: "teal", buttons: "black", trim: "bronze", shirt: "black", tie: "none", square: "none", shoes: "black" },
  },
  {
    id: "tunic",
    name: "Dress tunic",
    tagline: "The full uniform",
    body: "The same jacket with the uniform details left in: straps on the shoulders and a belt in the same cloth with two metal keepers. Ask for the jacket a few centimetres longer as well. It is dramatic and close to costume, so be honest about how often you will wear it.",
    ask: [
      "Everything from the mandarin-collar suit",
      "Shoulder straps (epaulettes), each closed with a small button",
      "A belt in the suit cloth with two metal keepers",
      "Jacket 3 to 5 cm longer than a normal suit jacket",
    ],
    cloth: "Black or charcoal in a firm, matte cloth that holds a sharp edge.",
    when: "Themed events, photographs and stage. A brave choice anywhere else.",
    pair: "Black underneath and black boots. Nothing else should compete with the jacket.",
    picks: { lapel: "mandarin", closure: "concealed", trim: "contrast", military: "both", shoulder: "padded", pockets: "jetted", vents: "single", rise: "high", waistband: "adjusters", brk: "none" },
    colours: { cloth: "black", pattern: "twill", lining: "scarlet", buttons: "brass", trim: "bronze", shirt: "black", tie: "none", square: "none", shoes: "black" },
  },
  {
    id: "dinner",
    name: "Smoking",
    vn: "tuxedo",
    tagline: "Also called a tuxedo or a dinner suit",
    body: "Smoking is what most of Europe calls it, tuxedo is the American word and dinner suit the British one. All three mean the evening suit for a black tie invitation: one button, lapels faced in silk, jetted pockets, and trousers with a silk stripe down the side. Vietnamese tailors know it as a tuxedo.",
    ask: [
      "One button, with a peak or shawl lapel faced in satin or grosgrain",
      "The button covered and the pockets edged in the same silk",
      "Jetted pockets with no flaps, and no vent or two side vents",
      "Trousers with one silk stripe down each side, no belt loops and no turn-ups",
      "Half canvas, so the faced lapel rolls instead of lying flat",
    ],
    cloth: "Black or midnight blue wool, plain and matte. Ivory for a warm-weather jacket worn with black trousers.",
    when: "Black tie invitations, galas, balls and formal evening weddings. After dark only.",
    pair: "A white shirt with a pleated front and double cuffs, a black bow tie, cufflinks and black patent oxfords.",
    more: { href: "#smoking", label: "The smoking, piece by piece" },
    picks: { front: "sb1", lapel: "peak", facing: "satin", pockets: "jetted", vents: "none", waistband: "adjusters" },
    colours: { cloth: "midnight", pattern: "twill", lining: "tonal", buttons: "covered", shirt: "white", tie: "black", square: "white", shoes: "patent" },
  },
  {
    id: "mob",
    name: "Mafia pinstripe",
    tagline: "The 1930s boss suit",
    body: "The suit of every gangster film: a double-breasted jacket in a dark striped cloth, with wide peak lapels, squared shoulders and full, high-waisted trousers. The stripe and the shoulders do the talking, so the waist has to be cut close to you or the whole thing turns into a box. Worn straight it looks powerful. With a black shirt and a white tie it becomes fancy dress.",
    ask: [
      "6x2 double-breasted with wide peak lapels",
      "Padded, squared shoulders and a closely shaped waist",
      "Flap pockets, and no vent to keep the back clean",
      "High-rise trousers with double pleats, a full leg and turn-ups",
      "Buttons inside the waistband if you want to wear braces",
    ],
    cloth: "Charcoal or navy flannel with a chalk stripe. A finer pinstripe on smooth worsted is the leaner, more modern version.",
    when: "Dinners, weddings and parties. Too loud for most offices.",
    pair: "A white shirt with a spread collar, a dark silk tie in burgundy or navy, a white pocket square and black oxfords. A felt hat only if you mean it.",
    photo: {
      src: mobImg,
      alt: "A charcoal double-breasted jacket with a white chalk stripe on a dress form: six buttons, very wide peak lapels, flap pockets, a white shirt, a burgundy tie and a white pocket square, with a grey felt hat on a stool beside it",
      caption: "Chalk stripe, six buttons and wide peak lapels.",
    },
    picks: { front: "db", lapel: "peak", lapelWidth: "wide", shoulder: "padded", vents: "none", rise: "high", pleats: "double", leg: "wide", hem: "cuffed", brk: "half", waistband: "adjusters" },
    colours: { cloth: "charcoal", pattern: "chalkstripe", lining: "burgundy", buttons: "horn-dark", shirt: "white", tie: "burgundy", square: "white", shoes: "black" },
  },
  {
    id: "oldmoney",
    name: "Italian old money",
    tagline: "Neapolitan soft tailoring",
    body: "The opposite school to the gangster suit: nothing announces itself. The jacket is light and unpadded, with the sleeve set in like a shirt sleeve, wide soft lapels that roll over the top button, and curved patch pockets. It comes from Naples, where tailors took out the padding and most of the lining to suit the heat. What reads as money is the cloth and the ease, never a shine or a logo.",
    ask: [
      "A natural shoulder with no padding. The shirt-style version is called spalla camicia",
      "A 3-roll-2 front with a wide notch lapel",
      "Curved patch pockets, including the breast pocket",
      "Half lined or unlined, but still half canvas so the lapel rolls",
      "High-rise pleated trousers with side adjusters and turn-ups",
    ],
    cloth: "Matte and textured: flannel, hopsack, or a wool, silk and linen blend, in brown, tobacco, navy, cream or a quiet check.",
    when: "Lunches, summer weddings, travel, and any day without a dress code.",
    pair: "A light blue or white shirt with a soft collar, a knitted or matte tie in navy or brown, or no tie at all. Brown suede loafers. A cream pocket square pushed in rather than folded.",
    photo: {
      src: softImg,
      alt: "A tobacco-brown jacket in a textured wool, silk and linen cloth on a dress form: unpadded shoulders with gathered sleeve heads, wide soft notch lapels, curved patch pockets, a light blue shirt, a navy knitted tie and a cream pocket square",
      caption: "Unpadded shoulders, soft wide lapels and curved patch pockets.",
    },
    picks: { front: "sb3r2", lapelWidth: "wide", shoulder: "natural", pockets: "patch", lining: "half", rise: "high", pleats: "single", hem: "cuffed", waistband: "adjusters" },
    colours: { cloth: "tobacco", pattern: "hopsack", lining: "tonal", buttons: "horn-brown", shirt: "blue", tie: "navy", square: "cream", shoes: "suede" },
  },
  {
    id: "db",
    name: "Double-breasted",
    tagline: "Sharp and architectural",
    body: "Six buttons, two of them fastening, under wide peak lapels. Off the rack it nearly always fits like a box, because the cut only works when the waist is shaped closely to you. This is where made to measure earns its money.",
    ask: [
      "6x2 double-breasted with wide peak lapels",
      "Jetted pockets and side vents",
      "High-rise trousers with a pleat and side adjusters",
      "Turn-ups, 4 to 5 cm deep",
    ],
    cloth: "Midnight navy, espresso brown or a plain charcoal.",
    when: "Dinners, weddings, and any day you want to be the best-dressed person in the room.",
    pair: "A white or light blue shirt, a dark tie, and black or dark brown oxfords. Keep the jacket buttoned while you stand.",
    picks: { front: "db", lapel: "peak", lapelWidth: "wide", pockets: "jetted", rise: "high", pleats: "single", waistband: "adjusters", hem: "cuffed" },
    colours: { cloth: "navy", pattern: "twill", lining: "burgundy", buttons: "horn-dark", shirt: "white", tie: "silver", square: "white", shoes: "black" },
  },
  {
    id: "threepiece",
    name: "Lapelled three-piece",
    tagline: "Two outfits in one",
    body: "A three-piece suit whose waistcoat has lapels of its own. With the jacket on it is formal. With the jacket off, waistcoat and trousers make a second outfit for bars and summer evenings.",
    ask: [
      "Two-button jacket with peak or notch lapels",
      "Waistcoat with lapels, and its back in the suit cloth if you will wear it alone",
      "High-rise trousers, so no shirt shows under the waistcoat",
      "Measure the waistcoat together with the jacket",
    ],
    cloth: "Dark green, a deep burgundy-toned grey, or a quiet glen check.",
    when: "Weddings, winter dinners, and anywhere you expect to take the jacket off.",
    pair: "An ivory or white shirt, a brown or burgundy tie and dark brown shoes. Leave the lowest waistcoat button undone.",
    picks: { lapel: "peak", waistcoat: "lapelled", rise: "high", pleats: "single", waistband: "adjusters" },
    colours: { cloth: "forest", pattern: "herringbone", lining: "gold", buttons: "horn-brown", shirt: "ivory", tie: "brown", square: "cream", shoes: "darkbrown" },
  },
  {
    id: "soft",
    name: "Soft summer suit",
    tagline: "Texture instead of structure",
    body: "Unpadded shoulders, patch pockets, very little lining, and a cloth whose texture you can see from across the room. The opposite of a stiff office suit: it is meant to move and to crease a little.",
    ask: [
      "Natural shoulder with no padding",
      "Patch pockets, half lined or unlined",
      "Single-pleat trousers with a fuller leg and turn-ups",
      "Still ask for half canvas, so the lapel rolls",
    ],
    cloth: "A wool, silk and linen blend, hopsack or herringbone, in sand, sage or tobacco.",
    when: "Summer, travel, garden weddings, relaxed dinners.",
    pair: "An open-collar shirt or a polo, loafers or suede shoes, and no tie.",
    picks: { shoulder: "natural", pockets: "patch", lining: "half", pleats: "single", leg: "wide", hem: "cuffed", cuffs: "sham" },
    colours: { cloth: "sand", pattern: "herringbone", lining: "tonal", buttons: "horn-brown", shirt: "blue", tie: "none", square: "white", shoes: "suede" },
  },
  {
    id: "minimal",
    name: "Hidden-placket minimalist",
    tagline: "Designer lines you can wear anywhere",
    body: "An ordinary lapelled jacket with the buttons hidden and the pockets reduced to slits, so nothing interrupts the front. It reads as designer tailoring more than as a business suit, and it still passes at a formal dinner.",
    ask: [
      "Slim notch lapel, or a shawl collar",
      "Concealed placket",
      "Jetted pockets, or slanted welt pockets",
      "No vent, and flat-front trousers cut with no break",
    ],
    cloth: "Black, charcoal or midnight in a dry, matte cloth.",
    when: "Evenings, openings, creative offices.",
    pair: "A white shirt buttoned to the top with no tie, or a fine black roll-neck. Black shoes or plain black boots.",
    picks: { lapel: "notch", lapelWidth: "slim", closure: "concealed", pockets: "jetted", vents: "none", leg: "slim", brk: "none" },
    colours: { cloth: "black", pattern: "twill", lining: "tonal", buttons: "black", shirt: "black", tie: "none", square: "none", shoes: "black" },
  },
];
