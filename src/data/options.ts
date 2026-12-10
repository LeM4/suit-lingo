export type GroupId =
  | "lapel"
  | "front"
  | "closure"
  | "lapelWidth"
  | "shoulder"
  | "pockets"
  | "ticket"
  | "vents"
  | "cuffs"
  | "lining"
  | "trim"
  | "facing"
  | "military"
  | "construction"
  | "liningStyle"
  | "liningPiping"
  | "insidePockets"
  | "monogram"
  | "rise"
  | "pleats"
  | "waistband"
  | "hem"
  | "brk"
  | "leg"
  | "waistcoat";

export type Option = {
  id: string;
  name: string;
  /** Vietnamese term, only where a Vietnamese tailoring source confirms it. */
  vn?: string;
  /** What choosing this actually changes. */
  changes: string;
  /** The dependable choice when you have no opinion yet. */
  safe?: boolean;
  /** Means "leave this extra off", so it is not listed on the order card. */
  absent?: boolean;
};

export type Group = {
  id: GroupId;
  title: string;
  vn?: string;
  intro: string;
  options: Option[];
  note?: string;
};

export const JACKET_GROUPS: Group[] = [
  {
    id: "lapel",
    title: "Collar and lapel",
    vn: "ve áo",
    intro: "The lapel is the folded-back front edge that frames your chest. The seam where it meets the collar is the gorge. A mandarin collar does away with both.",
    options: [
      {
        id: "notch",
        name: "Notch",
        vn: "ve chữ V",
        changes: "A V-shaped notch where collar meets lapel. The everyday standard for business and casual suits.",
        safe: true,
      },
      {
        id: "peak",
        name: "Peak",
        vn: "ve nhọn",
        changes: "The points sweep up toward the shoulders. More formal, and it visually widens the chest. Standard on double-breasted jackets.",
      },
      {
        id: "shawl",
        name: "Shawl",
        vn: "ve cổ khăn",
        changes: "One unbroken curve with no notch. For dinner jackets only, usually faced in satin.",
      },
      {
        id: "mandarin",
        name: "Mandarin collar",
        vn: "cổ tàu / cổ trụ",
        changes:
          "A short standing band and no lapels at all, also called a Nehru, stand or band collar. The jacket buttons to the neck and is worn without a tie. Ask for 2 to 4 cm high, taller if your neck is long, with firm interfacing so it stands.",
      },
    ],
    note: "Peak is reliably ve nhọn. Names for notch and shawl differ from shop to shop (ve bẻ, ve chữ V, ve cổ khăn, ve lụa). Cổ tàu and cổ trụ both mean a mandarin collar, and cổ đứng usually a taller, fully closed one. Say the English word, point at the sketch and give the height in centimetres.",
  },
  {
    id: "front",
    title: "Front and buttons",
    vn: "hàng khuy",
    intro: "How the front closes sets the character of the whole suit: how long the V of shirt and tie is, and how formal it reads.",
    options: [
      {
        id: "sb2",
        name: "Single-breasted, 2 buttons",
        vn: "một hàng khuy, 2 khuy",
        changes: "The default. A mid-length V that suits nearly every build and occasion. Fasten the top button only.",
        safe: true,
      },
      {
        id: "sb1",
        name: "Single-breasted, 1 button",
        vn: "một hàng khuy, 1 khuy",
        changes: "The longest, deepest V and the cleanest front. Reads dressy: standard on dinner jackets, sharp on an evening suit.",
      },
      {
        id: "sb3r2",
        name: "3-roll-2",
        changes: "Three buttons, but the lapel rolls over the top one so it wears like a 2-button. A soft classic detail that needs a canvassed lapel to roll properly.",
      },
      {
        id: "db",
        name: "Double-breasted, 6x2",
        vn: "hai hàng khuy, 6x2",
        changes: "The fronts overlap: six buttons, two fasten. Broadens the chest and looks deliberate. Keep it buttoned while standing. Almost always cut with peak lapels.",
      },
    ],
  },
  {
    id: "closure",
    title: "Buttons, shown or hidden",
    intro: "Whether the front buttons are part of the look or disappear behind a strip of cloth.",
    options: [
      {
        id: "buttons",
        name: "Buttons showing",
        changes: "The normal front. The buttons are on display, so their colour and material matter.",
        safe: true,
        absent: true,
      },
      {
        id: "concealed",
        name: "Concealed placket",
        vn: "cúc ẩn",
        changes:
          "A strip of cloth covers the buttons, so the front is one clean line. Also called a fly front. Minimal and modern, and the natural partner of a mandarin collar. It needs neat work, because the hidden layer has to lie flat.",
      },
    ],
  },
  {
    id: "lapelWidth",
    title: "Lapel width",
    intro: "Measured across the widest point. Keep it in proportion with your chest, and with your tie at its widest.",
    options: [
      {
        id: "slim",
        name: "Slim, under 7.5 cm",
        changes: "Narrow and fashion-led. Looks small on a broad chest and dates the fastest.",
      },
      {
        id: "standard",
        name: "Classic, 8 to 9 cm",
        changes: "The edge lands about halfway between collar and shoulder. The width that never looks wrong.",
        safe: true,
      },
      {
        id: "wide",
        name: "Wide, 9.5 cm and up",
        changes: "Bolder and more dramatic. Balances broad shoulders and suits peak lapels and double-breasted fronts.",
      },
    ],
  },
  {
    id: "shoulder",
    title: "Shoulder",
    vn: "vai áo",
    intro: "The one part a tailor can barely alter afterwards. The seam must end exactly where your own shoulder bone ends.",
    options: [
      {
        id: "natural",
        name: "Natural",
        vn: "vai tự nhiên",
        changes:
          "Little or no padding, so the line follows your own shoulder. Soft, comfortable and cooler to wear. The softest version is the Neapolitan shirt shoulder, spalla camicia, set in like a shirt sleeve.",
        safe: true,
      },
      {
        id: "padded",
        name: "Structured",
        vn: "vai độn",
        changes: "Padding squares and slightly extends the line. Sharper and more formal, and it flatters sloping shoulders.",
      },
      {
        id: "roped",
        name: "Roped",
        changes: "The sleeve head stands a little proud of the shoulder in a small ridge. A dressy detail, called con rollino in Italian tailoring. It can be added to a padded or a natural shoulder.",
      },
    ],
  },
  {
    id: "pockets",
    title: "Hip pockets",
    vn: "túi hông",
    intro: "Pocket style is the quickest signal of how formal a jacket is meant to be.",
    options: [
      {
        id: "flap",
        name: "Flap",
        vn: "túi nắp",
        changes: "A flap covers the opening. The business standard, and the flap can be tucked inside for a cleaner look.",
        safe: true,
      },
      {
        id: "jetted",
        name: "Jetted",
        vn: "túi viền",
        changes: "A bare slit with narrow piped edges, also called a besom pocket. The sleekest and most formal: correct on a dinner jacket.",
      },
      {
        id: "patch",
        name: "Patch",
        vn: "túi ốp / túi đắp",
        changes: "The pocket is sewn onto the outside of the cloth. Relaxed and casual: best on linen, cotton and summer jackets.",
      },
      {
        id: "slanted",
        name: "Slanted",
        changes: "Flaps set at an angle, also called hacking pockets. A sporty English detail that draws the eye in at the waist.",
      },
    ],
  },
  {
    id: "ticket",
    title: "Ticket pocket",
    intro: "A small third pocket above the right hip pocket, from British country tailoring.",
    options: [
      { id: "no", name: "Without", changes: "A clean, uncluttered front. Right for most suits.", safe: true, absent: true },
      { id: "yes", name: "With", changes: "Adds a little English character and visual detail. Works best on taller builds and less formal cloth." },
    ],
  },
  {
    id: "vents",
    title: "Vents",
    vn: "xẻ sau",
    intro: "The slits in the back hem. They decide how the jacket behaves when you sit, walk or put a hand in your pocket.",
    options: [
      {
        id: "double",
        name: "Side vents",
        vn: "xẻ đôi",
        changes: "Two slits at the sides. The back flap drops straight when you sit or reach for a pocket, so your seat stays covered.",
        safe: true,
      },
      {
        id: "single",
        name: "Centre vent",
        vn: "xẻ giữa",
        changes: "One slit in the middle. Simple and common, but it parts and shows your seat when your hands go in your pockets.",
      },
      {
        id: "none",
        name: "No vent",
        vn: "không xẻ",
        changes: "The smoothest, most formal back, traditional on dinner jackets. It creases and rides up when you sit.",
      },
    ],
  },
  {
    id: "cuffs",
    title: "Sleeve buttons",
    vn: "cúc tay",
    intro: "Four buttons set so they just touch is the suit standard. The question is whether the buttonholes really open.",
    options: [
      {
        id: "working",
        name: "Working buttonholes",
        changes: "Real buttonholes that open, also called surgeon's cuffs. A mark of made-to-measure, but they fix the sleeve length for good.",
      },
      {
        id: "sham",
        name: "Decorative",
        changes: "Buttons sewn over a closed vent. Looks the same from a step away, and the sleeve can still be shortened or lengthened later.",
      },
    ],
    note: "If you want working buttonholes, ask for them to be cut only after the sleeve length is confirmed at the last fitting.",
  },
  {
    id: "lining",
    title: "Lining",
    vn: "lót áo",
    intro: "The slippery inner layer. It changes how warm the jacket wears far more than people expect.",
    options: [
      {
        id: "full",
        name: "Fully lined",
        vn: "lót nguyên / lót toàn phần",
        changes: "Lined throughout. Slides on easily over a shirt, hides the inner seams and adds a little warmth. The usual choice for a year-round suit.",
      },
      {
        id: "half",
        name: "Half lined",
        vn: "lót nửa",
        changes: "Lined at the shoulders, sleeves and fronts, open across the lower back. Noticeably cooler. The inner seams show, so the finishing has to be tidy.",
      },
      {
        id: "unlined",
        name: "Unlined",
        vn: "không lót",
        changes: "Only the sleeves are lined. The lightest and coolest build, for linen and high-summer jackets. Every seam is on show.",
      },
    ],
    note: "Ask what the lining is made of. Cupro (sold as Bemberg) and viscose breathe. Polyester lining traps heat even inside a good wool. Satin is a weave, not a fibre, so a satin lining can be any of them.",
  },
  {
    id: "trim",
    title: "Piping",
    vn: "viền",
    intro: "A narrow cord of cloth sewn along the edge of the collar, lapel and front. It is what makes a plain dark jacket look designed.",
    options: [
      { id: "none", name: "No piping", changes: "A clean edge. Right for any suit you will wear to work.", safe: true, absent: true },
      {
        id: "tonal",
        name: "Tonal piping",
        changes: "Piping in the same colour as the cloth, often in satin or grosgrain. It only shows when the light catches it.",
      },
      {
        id: "contrast",
        name: "Contrast piping",
        vn: "viền tương phản",
        changes: "Piping in another colour, such as antique bronze on black. It reads as a uniform or an evening jacket, so keep everything else plain.",
      },
    ],
  },
  {
    id: "facing",
    title: "Silk facings",
    vn: "ve lụa",
    intro:
      "Covering the lapels in silk is what turns a dark suit into a smoking, also called a tuxedo or a dinner suit. The same silk then covers the buttons, edges the pockets and runs in a stripe down each trouser leg.",
    options: [
      { id: "none", name: "No facings", changes: "Lapels in the suit cloth, as on every ordinary suit.", safe: true, absent: true },
      {
        id: "satin",
        name: "Satin facings",
        vn: "ve phủ satin",
        changes: "Smooth and shiny, the traditional choice. It catches the evening light, and it can flare under a camera flash.",
      },
      {
        id: "grosgrain",
        name: "Grosgrain facings",
        vn: "ve phủ grosgrain",
        changes: "A finely ribbed silk with a matte surface. Quieter than satin, and it hides scuffs and iron marks better.",
      },
    ],
    note: "Peak and shawl are the two classic lapels to face. A notch lapel belongs to the office suit and is rare here. Whichever silk you choose, the lapels, button covers, pocket edges, trouser stripe and bow tie should all match.",
  },
  {
    id: "military",
    title: "Tunic details",
    intro: "Borrowed from dress uniforms. Either one turns a suit jacket into a tunic, so they belong with a mandarin collar and a dark, plain cloth.",
    options: [
      { id: "none", name: "None", changes: "Keeps the jacket a suit jacket.", safe: true, absent: true },
      {
        id: "straps",
        name: "Shoulder straps",
        changes: "Buttoned tabs lying along each shoulder, also called epaulettes. They square the shoulder line and give a military look.",
      },
      {
        id: "belt",
        name: "Belt",
        changes: "A belt in the same cloth, worn over the jacket at the waist with metal keepers. It pulls the waist in sharply and covers the waist button.",
      },
      {
        id: "both",
        name: "Straps and belt",
        changes: "The full dress-uniform look. Striking at an event, and the least versatile choice on this page.",
      },
    ],
  },
];

export const CONSTRUCTION_GROUP: Group = {
  id: "construction",
  title: "Construction",
  intro: "What sits between the outer cloth and the lining of the jacket front.",
  options: [
    {
      id: "fused",
      name: "Fused",
      vn: "dán keo",
      changes: "A glue-backed interlining is heat-pressed onto the cloth. Fastest and cheapest. The chest is flatter, the lapel is pressed rather than rolled, and after years of heat, humidity and dry cleaning the glue can let go in bubbles that cannot be repaired.",
    },
    {
      id: "half",
      name: "Half canvas",
      changes: "Stitched canvas from the shoulder through the chest and lapel, fused below the waist. You get the shaped chest and the rolling lapel where they show, at a moderate price.",
      safe: true,
    },
    {
      id: "full",
      name: "Full canvas",
      changes:
        "Canvas runs the whole length of the front, held only by stitches. The best drape, it moulds to you with wear and there is no glue to fail. The most labour, the highest price and not a 24-hour job.",
    },
  ],
};

export const INSIDE_GROUPS: Group[] = [
  {
    id: "liningStyle",
    title: "Lining look",
    intro: "The lining is the one place on a suit where you can be loud and still be correct.",
    options: [
      {
        id: "tonal",
        name: "Tonal",
        vn: "lót cùng tông",
        changes: "Matches the cloth. Discreet, and the right call for a suit you wear to work.",
        safe: true,
      },
      {
        id: "contrast",
        name: "Contrast",
        vn: "lót tương phản",
        changes: "A different, richer colour, such as burgundy inside navy. Only you see it until the jacket opens.",
      },
      {
        id: "patterned",
        name: "Patterned",
        vn: "lót họa tiết",
        changes: "Paisley, stripes or a print. Ask to see the lining book, and check the fibre as well as the pattern.",
      },
    ],
  },
  {
    id: "liningPiping",
    title: "Piping inside",
    intro: "A line of colour where the cloth facing meets the lining.",
    options: [
      { id: "none", name: "None", changes: "The lining is sewn straight to the cloth facing.", safe: true, absent: true },
      { id: "yes", name: "Contrast piping", changes: "A thin cord of colour between the cloth and the lining. Cheap to add, and it makes the inside look finished." },
    ],
  },
  {
    id: "insidePockets",
    title: "Inside pockets",
    vn: "túi trong",
    intro: "What the jacket carries, so your trouser pockets stay empty.",
    options: [
      {
        id: "plain",
        name: "Plain",
        changes: "One jetted pocket each side at chest height. Enough for a wallet and a phone.",
        safe: true,
      },
      {
        id: "flap",
        name: "Button tab",
        changes: "A small pointed flap of lining buttons the pocket shut, so nothing falls out when you carry the jacket. The detail tailors like to photograph.",
      },
      {
        id: "full",
        name: "Full set",
        changes: "Button-tab chest pockets plus a pen pocket and a lower pocket for cards or a phone. Useful if the jacket is your bag, but filling them spoils the line.",
      },
    ],
  },
  {
    id: "monogram",
    title: "Monogram",
    vn: "thêu tên",
    intro: "Your initials or name, embroidered where only you will see them.",
    options: [
      { id: "none", name: "None", changes: "Nothing added.", safe: true, absent: true },
      {
        id: "yes",
        name: "Initials",
        changes: "Stitched on the lining or beside the inside pocket. Keep it small and hidden: it is for you, not for show. Choose the thread colour and the lettering.",
      },
    ],
  },
];

export const TROUSER_GROUPS: Group[] = [
  {
    id: "rise",
    title: "Rise",
    intro: "The distance from crotch to waistband, which decides where on your body the trousers sit.",
    options: [
      {
        id: "mid",
        name: "Mid rise",
        changes: "Sits a little below the navel. The safe modern standard, with or without a belt.",
        safe: true,
      },
      {
        id: "high",
        name: "High rise",
        changes: "Sits at the natural waist, around the navel. Lengthens the legs and meets the jacket button so no shirt shows below it. The rise that pleats need.",
      },
      {
        id: "low",
        name: "Low rise",
        changes: "Sits on the hips like jeans. Feels familiar, but shortens the legs and leaves a triangle of shirt under the jacket button.",
      },
    ],
  },
  {
    id: "pleats",
    title: "Pleats",
    vn: "ly quần",
    intro: "Folds of cloth below the waistband that open when you sit or move.",
    options: [
      {
        id: "flat",
        name: "Flat front",
        vn: "không ly",
        changes: "No pleats. Trim and modern. Best when your thighs are on the slim side.",
        safe: true,
      },
      {
        id: "single",
        name: "Single pleat",
        vn: "một ly",
        changes: "One fold each side adds room over hip and thigh. More comfortable sitting down and it keeps the pockets from flaring.",
      },
      {
        id: "double",
        name: "Double pleat",
        vn: "hai ly",
        changes: "Two folds each side. The most room and the fullest classic drape. Needs a higher rise and a wider leg to hang well.",
      },
    ],
    note: "Pleats can open toward the fly (forward, the English way) or toward the pocket (reverse, the Italian way). Reverse pleats lie flatter and are the more common default.",
  },
  {
    id: "waistband",
    title: "Waistband",
    vn: "cạp quần",
    intro: "How the trousers are held up, and what shows when the jacket is open.",
    options: [
      {
        id: "loops",
        name: "Belt loops",
        changes: "Wear with a belt. Familiar, and forgiving if your waist changes by a few centimetres.",
        safe: true,
      },
      {
        id: "adjusters",
        name: "Side adjusters",
        changes: "Small buckled tabs at each side replace the belt for a cleaner, unbroken line, also called side tabs. They only take up a couple of centimetres, so the waist has to fit.",
      },
    ],
  },
  {
    id: "leg",
    title: "Leg width",
    vn: "ống quần",
    intro: "How much the leg narrows toward the hem. Figures are the hem laid flat, side to side, on an average build.",
    options: [
      {
        id: "slim",
        name: "Slim, 17 to 18 cm",
        changes: "Tapers closely to a narrow hem. Sharp on slim legs, but it grips larger thighs and calves and makes shoes look big.",
      },
      {
        id: "regular",
        name: "Classic, 19 to 20 cm",
        changes: "A gentle taper that follows the leg without gripping it. The line that ages best.",
        safe: true,
      },
      {
        id: "wide",
        name: "Full, 21 cm and up",
        changes: "A fuller, straighter leg. Drapes beautifully in heavier cloth and pairs naturally with pleats and a high rise.",
      },
    ],
  },
  {
    id: "hem",
    title: "Hem finish",
    vn: "gấu quần / lai quần",
    intro: "Gấu is the northern word for hem and lai the southern one. Both are understood.",
    options: [
      {
        id: "plain",
        name: "Plain hem",
        vn: "gấu thường",
        changes: "A simple turned hem. Clean, a little dressier, and it makes the leg look longer.",
        safe: true,
      },
      {
        id: "cuffed",
        name: "Turn-ups",
        vn: "gấu lơ-vê",
        changes: "The hem is folded up on the outside, usually 4 to 5 cm deep. The extra weight helps the trouser hang straight. Classic, and good with pleats.",
      },
    ],
  },
  {
    id: "brk",
    title: "Break",
    intro: "How much the front of the trouser folds where it meets the shoe. It is purely a question of length, so decide it wearing your real shoes.",
    options: [
      {
        id: "none",
        name: "No break",
        changes: "The hem just touches the shoe or hovers above it. Clean and modern with a slim leg. Shows sock when you walk.",
      },
      {
        id: "slight",
        name: "Slight break",
        changes: "One faint fold. Neat when standing and it still covers your socks when you sit.",
        safe: true,
      },
      {
        id: "half",
        name: "Half break",
        changes: "One clear fold. The traditional business length, at its best on a wider leg.",
      },
      {
        id: "full",
        name: "Full break",
        changes: "A deep fold with the back of the hem near the heel. Old-school, and on a narrow leg it simply looks too long.",
      },
    ],
  },
];

export const WAISTCOAT_GROUP: Group = {
  id: "waistcoat",
  title: "Waistcoat",
  vn: "gile / ghi lê",
  intro: "A third piece turns the suit into a three-piece, and it is easiest to add while the same cloth is on the table.",
  options: [
    { id: "none", name: "No waistcoat", changes: "A two-piece suit. Cooler, simpler and right for most uses.", safe: true, absent: true },
    {
      id: "plain",
      name: "Single-breasted",
      vn: "gile một hàng khuy",
      changes: "Five or six buttons and a plain V. The standard third piece. Leave the bottom button undone.",
    },
    {
      id: "lapelled",
      name: "With lapels",
      vn: "gile có ve",
      changes: "Small lapels on the waistcoat itself. Dressier, a little 1920s, and it looks finished worn with just the trousers when the jacket comes off.",
    },
    {
      id: "db",
      name: "Double-breasted",
      vn: "gile hai hàng khuy",
      changes: "Two rows of buttons and a straight hem. It adds width across the chest, so it suits a slim build, and shows best under an open single-breasted jacket.",
    },
  ],
  note: "It should cover the trouser waistband with no shirt showing between the two, which is one more reason for a higher rise. Have it measured together with the jacket. The back is usually lining cloth with a strap to adjust the waist: ask for a back in the suit cloth if you will wear it without the jacket.",
};

export const ALL_GROUPS: Group[] = [...JACKET_GROUPS, CONSTRUCTION_GROUP, ...INSIDE_GROUPS, ...TROUSER_GROUPS, WAISTCOAT_GROUP];

export type Picks = Record<GroupId, string>;

/** The dependable all-rounder: what to order if you have no opinion yet. */
export const DEFAULT_PICKS: Picks = {
  lapel: "notch",
  front: "sb2",
  closure: "buttons",
  lapelWidth: "standard",
  shoulder: "natural",
  pockets: "flap",
  ticket: "no",
  vents: "double",
  cuffs: "working",
  lining: "full",
  trim: "none",
  facing: "none",
  military: "none",
  construction: "half",
  liningStyle: "tonal",
  liningPiping: "none",
  insidePockets: "plain",
  monogram: "none",
  rise: "mid",
  pleats: "flat",
  waistband: "loops",
  leg: "regular",
  hem: "plain",
  brk: "slight",
  waistcoat: "none",
};

export function findGroup(groupId: GroupId): Group {
  return ALL_GROUPS.find((g) => g.id === groupId)!;
}

export function findOption(groupId: GroupId, optionId: string): Option {
  const group = findGroup(groupId);
  return group.options.find((o) => o.id === optionId) ?? group.options[0];
}

/** Why a decision is set aside by another pick, or null when it applies. */
export function inapplicable(groupId: GroupId, picks: Picks): string | null {
  if (picks.lapel !== "mandarin") return null;
  if (groupId === "front") return "Set aside while the mandarin collar is selected: that jacket buttons to the neck in a single row of five.";
  if (groupId === "lapelWidth") return "Set aside while the mandarin collar is selected: it has no lapels.";
  if (groupId === "facing") return "Set aside while the mandarin collar is selected: it has no lapels to face.";
  return null;
}

/** True when the suit is an evening suit: silk on the lapels, the buttons and the trouser seams. */
export const isFaced = (picks: Picks) => picks.facing !== "none" && picks.lapel !== "mandarin";

/** What to print for one decision on the order card, or null when it should be left off. */
export function describe(groupId: GroupId, picks: Picks): { name: string; vn?: string } | null {
  if (inapplicable(groupId, picks)) {
    return groupId === "front" ? { name: "Single row to the collar, 5 buttons" } : null;
  }
  const option = findOption(groupId, picks[groupId]);
  if (option.absent) return null;
  return { name: option.name, vn: option.vn };
}
