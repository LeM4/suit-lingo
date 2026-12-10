const SOURCES = [
  { name: "Breeze Vietnam: Hoi An Tailors, how to get a suit made", href: "https://breezevietnam.com/hoi-an-tailors/", used: "process, timing, 2026 prices" },
  { name: "Nathan Tailors: Getting a suit made in Hoi An (2026)", href: "https://www.nathantailors.com/en/tailoring/hoi-an", used: "fittings, canvas availability" },
  { name: "Ngôn Ngữ Việt: At the tailor in Vietnamese", href: "https://ngonnguviet.com/at-the-tailor-in-vietnamese-bop-eo-len-gau", used: "fitting vocabulary and sentences" },
  { name: "Mon Amie: Parts of a men's suit, 20 details by name", href: "https://monamie.vn/en/journal/parts-of-a-mens-suit-names-of-20-details", used: "part names in Vietnamese" },
  { name: "Mon Amie Uniform: Thuật ngữ may vest", href: "https://maydongphuc.vn/tin-tuc/thuat-ngu-may-vest-tu-dien-ngan-cho-nguoi-mua", used: "option names in Vietnamese" },
  { name: "Mon Amie: Vest nam cổ tàu", href: "https://monamie.vn/tin-tuc/vest-nam-co-tau-dac-diem-cach-mac", used: "mandarin collar: names, height, what to wear with it" },
  { name: "Mon Amie: Vest nam cách tân", href: "https://monamie.vn/tin-tuc/vest-nam-cach-tan-cac-kieu-bien-tau", used: "unusual styles and how far to take them" },
  { name: "Mon Amie: Lining, lớp lót áo vest", href: "https://monamie.vn/tin-tuc/lining-la-gi-lop-lot-ao-vest", used: "lining, inside pockets, personal details" },
  { name: "Mon Amie: Vải lót áo vest là vải gì", href: "https://monamie.vn/tin-tuc/vai-lot-ao-vest-la-vai-gi", used: "lining fibres, colour and pattern" },
  { name: "Mon Amie: Monogram", href: "https://monamie.vn/tin-tuc/monogram-la-gi-dau-an-ca-nhan-tren-suit", used: "monograms" },
  { name: "Mon Amie: Nút áo vest", href: "https://monamie.vn/tin-tuc/nut-ao-vest-chi-tiet-quyet-dinh-dang-cap", used: "button materials and how to choose them" },
  { name: "Mon Amie: Các kiểu áo gile nam", href: "https://monamie.vn/tin-tuc/cac-kieu-ao-gile-nam-10-dang", used: "waistcoat styles" },
  { name: "Mon Amie: Màu vest nam đẹp", href: "https://monamie.vn/tin-tuc/mau-vest-nam-dep", used: "suit colours by occasion, colour names" },
  { name: "Mon Amie: Phối màu vest với sơ mi", href: "https://monamie.vn/tin-tuc/top-10-cach-phoi-mau-vest-voi-so-mi", used: "shirt colours" },
  { name: "Mon Amie: Phối màu vest và cà vạt", href: "https://monamie.vn/tin-tuc/phoi-mau-vest-va-ca-vat", used: "tie colours by suit colour, the rules of matching" },
  { name: "Thuê Vest: Giày và khuy măng sét", href: "https://thuevest.vn/blog/giay-va-khuy-mang-set", used: "shoe colours by suit colour" },
  { name: "Mon Amie: Tuxedo là gì", href: "https://monamie.vn/tin-tuc/tuxedo-la-gi-le-phuc-buoi-toi", used: "the parts of a smoking and their Vietnamese names" },
  { name: "Mon Amie: Tuxedo lapels", href: "https://monamie.vn/tin-tuc/tuxedo-lapels-ve-ao-tuxedo", used: "satin and grosgrain facings, peak and shawl" },
  { name: "Wikipedia: Black tie", href: "https://en.wikipedia.org/wiki/Black_tie", used: "the names smoking, tuxedo and dinner suit" },
  { name: "Wikipedia: Neapolitan tailoring", href: "https://en.wikipedia.org/wiki/Neapolitan_tailoring", used: "Italian soft tailoring" },
  { name: "Thuê Vest: Ve áo vest", href: "https://thuevest.vn/blog/ve-ao-shawl-notch-peak", used: "lapel names" },
  { name: "Maris Wear: wool suit fabrics guide", href: "https://www.mariswear.com/news/detail/mens-wool-suit-fabric-guide", used: "Super numbers, cloth weights" },
  { name: "Maris Wear: canvassed vs fused construction", href: "https://www.mariswear.com/news/detail/canvassed-vs-fused-suit-construction", used: "construction" },
  { name: "Solio Plus: full canvas vs half canvas vs fused", href: "https://solioplus.com/full-canvas-vs-half-canvas-vs-fused-suit/", used: "pinch test, lapel roll" },
  { name: "Be Li Tailor: wool for hot climates", href: "https://belitailor.com/journal/wool-hot-climates-super-100s-120s-150s", used: "cloth for heat" },
];

export default function Footer() {
  return (
    <footer data-noprint className="border-t border-line bg-paper-2">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-14 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="font-display text-2xl font-bold tracking-tight">Suit Lingo</p>
          <p className="mt-3 max-w-[44ch] text-[0.95rem] text-ink-soft">
            A personal field guide, researched in December 2026. Prices and shop practice change, so treat the figures as a starting point and confirm them at the counter.
          </p>
          <p className="mt-3 max-w-[44ch] text-[0.95rem] text-ink-soft">The photographs are generated illustrations, not pictures of a particular shop. The sketches and cloth swatches are drawn in code, and colours on a screen are only approximate.</p>
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold">Sources</h2>
          <ul className="mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2">
            {SOURCES.map((s) => (
              <li key={s.href} className="text-[0.92rem]">
                <a href={s.href} target="_blank" rel="noreferrer" className="font-medium underline decoration-line-strong underline-offset-4 transition-colors duration-300 hover:decoration-ink">
                  {s.name}
                </a>
                <span className="block text-sm text-ink-soft">{s.used}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
