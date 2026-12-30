/* ==========================================================================
   wall-data.js — the twenty chairs on the wall.
   --------------------------------------------------------------------------
   Copy is transcribed from the Canva deck "Tutankhamun's Golden Throne"
   (one EN + one AR page per chair), in the deck's order, which is also the
   wall's order: oldest top-left, newest bottom-right.

   `img` / `full` — the chair's photograph, cut out from its deck page, in a
             light wall size and the full resolution the deck holds.
   `model` — a supplied .glb, compressed for the web. Its materials are named by
             what they are (wood, leather, metal, fabric, rubber); wood and
             leather carry their own documented colour.
             null = no model yet; the sheet shows the photograph.
   `finishes` — finish ids from FINISHES, the first being the chair as photographed.
   ========================================================================== */

/* Every model carries its documented materials inside the .glb. A finish is an
   alternative a source confirms; it recolours one material by name. Do not add
   invented colours: the collection supports a research study. */
export const DEFAULTS = { leather: { color: "#141210", rough: 1, metal: 0 } };
const lab = (en, ar) => ({ en, ar });
export const FINISHES = {
  black: { label: lab("Black leather", "جلد أسود"), swatch: "#141210", set: {} },
  ivory: { label: lab("White leather, as in 1929", "جلد أبيض كما في 1929"), swatch: "#E9E0CF", set: { leather: { color: "#E9E0CF" } } },
};

/* A closer look: what the button says, where the camera goes and what it aims at.
   Positions are metres in the model's own space (x right, y up, z to the front). */
const CLOSE = {
  "tutankhamun-throne": { label: lab("The king and queen", "الملك والملكة"), orbit: "-90deg 82deg 0.82m", target: "0.18m 0.77m -0.02m" },
  "klismos": { label: lab("Woven seat", "مقعد منسوج"), orbit: "-62deg 48deg 0.85m", target: "0m 0.44m 0m" },
  "curule-armchair": { label: lab("Inlay and leather seat", "التطعيم والمقعد الجلدي"), orbit: "28deg 56deg 0.9m", target: "0m 0.42m 0m" },
  "ottoman-armchair": { label: lab("Turned lattice back", "ظهر بخرط خشبي"), orbit: "12deg 78deg 0.8m", target: "0m 0.60m -0.17m" },
  "standard-chair": { label: lab("Folded steel rear leg", "ساق خلفية من الصلب المطوي"), orbit: "148deg 76deg 1.25m", target: "-0.10m 0.36m -0.06m" },
  "mackintosh-side-chair": { label: lab("Pierced oval headrest", "مسند رأس بيضاوي مفرّغ"), orbit: "14deg 82deg 0.95m", target: "0m 1.2m -0.19m" },
  "casa-calvet": { label: lab("Carved heart-shaped back", "ظهر منحوت على شكل قلب"), orbit: "14deg 80deg 0.89m", target: "0m 0.77m -0.11m" },
  "wassily": { label: lab("Canvas on bent steel tube", "قماش على أنابيب صلب مثنية"), orbit: "32deg 62deg 0.8m", target: "0.22m 0.48m 0.12m" },
  "barcelona-chair": { label: lab("Buttoned leather cushions", "وسائد جلدية مزرّرة"), orbit: "-20deg 55deg 0.85m", target: "0m 0.42m 0m" },
  "wishbone-chair": { label: lab("Paper-cord seat", "مقعد من حبال الورق"), orbit: "28deg 46deg 0.8m", target: "0m 0.45m 0.04m" },
  "eames-armchair": { label: lab("Buttoned leather cushions", "وسائد جلدية مزرّرة"), orbit: "22deg 62deg 0.95m", target: "0m 0.52m -0.05m" },
  "first-chair": { label: lab("Ball armrests", "مسندا ذراع كرويان"), orbit: "38deg 74deg 0.63m", target: "0.2m 0.66m 0m" },
  "renaissance-armchair": { label: lab("Brocade panel in a carved frame", "لوح بروكار في إطار منحوت"), orbit: "12deg 80deg 0.95m", target: "0m 0.90m -0.18m" },
  "chippendale-armchair": { label: lab("Needlework back", "ظهر مطرّز بالإبرة"), orbit: "12deg 80deg 1.05m", target: "0m 0.90m -0.25m" },
  "adam-side-chair": { label: lab("Carved, pierced back", "ظهر منحوت ومفرّغ"), orbit: "14deg 80deg 0.8m", target: "0m 0.76m -0.18m" },
  "empire-desk-chair": { label: lab("Embroidered “N”", "حرف «N» مطرّز"), orbit: "10deg 82deg 0.95m", target: "0m 0.86m -0.20m" },
  "biedermeier-side-chair": { label: lab("Veneered back", "ظهر بقشرة خشبية"), orbit: "14deg 80deg 0.85m", target: "0m 0.70m -0.15m" },
  "morris-chair": { label: lab("Slatted side", "جانب بأضلاع"), orbit: "62deg 74deg 1.05m", target: "0.30m 0.42m 0m" },
  "red-blue-chair": { label: lab("Crossing beams, yellow ends", "عوارض متقاطعة بأطراف صفراء"), orbit: "42deg 72deg 0.8m", target: "0.22m 0.38m 0.18m" },
  "bibendum": { label: lab("Stacked leather rolls", "لفائف جلدية متراكبة"), orbit: "30deg 72deg 0.95m", target: "0m 0.58m -0.05m" },
};
// Degrees each supplied model's own front is turned from the viewer's zero.
const FACE = { "tutankhamun-throne": -90, "klismos": -90, "standard-chair": 90, "barcelona-chair": -45 };

/* What each chair is made of, and where that was checked (December 2026).
   `made`  — materials, [English, Arabic]
   `note`  — shown to visitors when the picture, the model and the text are not
             the same object, or when nothing documents the exact chair
   `tag`   — a label on the picture itself when it shows a different chair
   `src`   — the record the materials come from; null = described from the photograph */
const MADE = {
  "tutankhamun-throne": { made: ["Wood overlaid with sheet gold and silver, inlaid with glass and semi-precious stones", "خشب مغطى بصفائح الذهب والفضة، مطعّم بالزجاج والأحجار شبه الكريمة"], src: ["Inventory JE 62028", "https://www.deutsche-digitale-bibliothek.de/item/RMQC3NTMJD33UDGR2XES7PBDGBCLHT5I"] },
  "klismos": { made: ["Gilded metal frame, black woven seat", "هيكل معدني مذهّب ومقعد منسوج أسود"], note: ["The chair shown is a later metal version. The ancient Greek originals were wooden, and none survives intact.", "الكرسي المعروض نسخة معدنية لاحقة. كانت الكراسي الإغريقية الأصلية خشبية ولم يبقَ منها نموذج كامل."], src: null },
  "curule-armchair": { made: ["Walnut and elm, inlaid with ivory, mother-of-pearl and pewter; leather seat and back", "خشب الجوز والدردار، مطعّم بالعاج والصدف والبيوتر، بمقعد وظهر من الجلد"], src: ["The Met, comparable chair", "https://www.metmuseum.org/art/collection/search/461331"] },
  "renaissance-armchair": { made: ["Carved and turned wood, woven upholstery", "خشب منحوت ومخروط بتنجيد منسوج"], note: ["Described from the photograph; this exact chair is not catalogued. The 3D model is rebuilt from that one photograph: its size (about 1.2 m high) and its back are estimates, and the seat pattern is rebuilt from the chair’s own back panel.", "وُصف من الصورة؛ هذا الكرسي تحديدًا غير مسجّل. أُعيد بناء المجسّم من تلك الصورة وحدها: حجمه (نحو 1.2 م ارتفاعًا) وظهره تقديريان، وأُعيد تكوين نقش المقعد من قماش ظهر الكرسي نفسه."], src: null },
  "ottoman-armchair": { made: ["Turned and carved wood, mother-of-pearl inlay, floral upholstery", "خشب مخروط ومنحوت، مطعّم بالصدف، بتنجيد مزهّر"], note: ["Described from the photograph; the museum record is still to be confirmed.", "وُصف من الصورة؛ ولا يزال سجلّه المتحفي بحاجة إلى تأكيد."], src: null },
  "chippendale-armchair": { made: ["Mahogany, needlework upholstery", "خشب الماهوجني بتنجيد مطرّز"], note: ["The 3D model is rebuilt from the museum’s photographs of this chair.", "أُعيد بناء المجسّم من صور المتحف لهذا الكرسي."], src: ["The Met, 203747", "https://www.metmuseum.org/art/collection/search/203747"] },
  "adam-side-chair": { made: ["Mahogany, red morocco leather (modern)", "خشب الماهوجني، جلد مغربي أحمر (حديث)"], note: ["The 3D model is rebuilt from the museum’s photographs of this chair.", "أُعيد بناء المجسّم من صور المتحف لهذا الكرسي."], src: ["The Met, 841569", "https://www.metmuseum.org/art/collection/search/841569"] },
  "empire-desk-chair": { tag: { photo: ["Photo: Napoleon’s throne, 1804", "الصورة: عرش نابليون، 1804"], "3d": ["Model: Napoleon’s throne, 1804", "المجسّم: عرش نابليون، 1804"] }, made: ["Mahogany, gilt bronze, velvet upholstery", "خشب الماهوجني، برونز مذهّب، تنجيد مخملي"], note: ["The photograph and 3D model show a different chair: a throne armchair made for Napoleon in 1804, in carved gilded wood with ivory balls and embroidered velvet (Louvre, GMTC 2). The model’s cushion top and side panels come from photographs of the throne by Shonagon (CC0). The pattern at the centre of the cushion is redrawn from them, so its exact layout is an interpretation. The back of the chair is an estimate.", "تُظهر الصورة والمجسّم كرسيًا آخر: كرسي عرش صُنع لنابليون عام 1804 من الخشب المنحوت المذهّب بكرات عاجية ومخمل مطرّز (اللوفر، GMTC 2). سطح الوسادة واللوحان الجانبيان في المجسّم مأخوذة من صور للعرش بعدسة Shonagon (CC0). أُعيد رسم النقش في وسط الوسادة استنادًا إليها، فترتيبه الدقيق اجتهاد. ظهر الكرسي من الخلف تقديري."], src: ["The Met, 189339", "https://www.metmuseum.org/art/collection/search/189339"] },
  "biedermeier-side-chair": { made: ["Beech and pine, cherrywood veneer, ebonized mahogany strips, silk seat (modern)", "خشب الزان والصنوبر، قشرة كرز، شرائط ماهوجني مسوّد، مقعد حريري (حديث)"], note: ["The 3D model is rebuilt from the museum’s photographs of this chair.", "أُعيد بناء المجسّم من صور المتحف لهذا الكرسي."], src: ["The Met, 208558", "https://www.metmuseum.org/art/collection/search/208558"] },
  "standard-chair": { made: ["Bent sheet steel and steel tube, oak seat and back", "صلب مطوي وأنابيب صلب، مقعد وظهر من البلوط"], src: ["Vitra", "https://www.vitra.com/en-lp/about-vitra/original/standard"] },
  "morris-chair": { tag: { photo: ["Photo: a later slatted version", "الصورة: نسخة لاحقة بأضلاع"], "3d": ["Model: a later slatted version", "المجسّم: نسخة لاحقة بأضلاع"] }, made: ["Oak, loose cushions on an adjustable back", "خشب البلوط، وسائد منفصلة على ظهر قابل للتعديل"], note: ["The photograph and 3D model show a later slatted oak version with leather cushions, not Webb’s own design. The model’s size (about 1 m high) is an estimate.", "تُظهر الصورة والمجسّم نسخة لاحقة من البلوط بأضلاع ووسائد جلدية، وليست تصميم ويب نفسه. حجم المجسّم (نحو 1 م ارتفاعًا) تقديري."], src: ["V&A, O372099", "https://collections.vam.ac.uk/item/O372099/"] },
  "mackintosh-side-chair": { tag: { photo: ["Photo: a different Mackintosh chair", "الصورة: كرسي آخر لماكنتوش"] }, made: ["Stained oak, upholstered drop-in seat", "خشب بلوط مصبوغ، مقعد منجّد قابل للنزع"], note: ["The 3D model is the 1897 Argyle Street chair described here. The photograph shows a different Mackintosh design.", "المجسّم هو كرسي شارع أرغايل (1897) الموصوف هنا، أما الصورة فتُظهر تصميمًا آخر لماكنتوش."], src: ["V&A, O11281", "https://collections.vam.ac.uk/item/O11281/"] },
  "casa-calvet": { made: ["Carved oak", "خشب بلوط منحوت"], src: ["Vitra Design Museum, MSP-1015", "https://collection.design-museum.de/en/collection/item/41003/"] },
  "red-blue-chair": { made: ["Painted beech frame, plywood seat and back", "هيكل من خشب الزان المطلي، مقعد وظهر من الخشب الرقائقي"], note: ["The 3D model is rebuilt from the photograph and the published size.", "أُعيد بناء المجسّم من الصورة والمقاسات المنشورة."], src: ["Fitzwilliam Museum, 311371", "https://data.fitzmuseum.cam.ac.uk/id/object/311371"] },
  "wassily": { made: ["Nickel-plated steel tube, red cotton canvas", "أنابيب صلب مطلية بالنيكل، قماش قطني أحمر"], src: ["V&A, O114197", "https://collections.vam.ac.uk/item/O114197/"] },
  "bibendum": { made: ["Chromium-plated steel tube, beech frame, leather", "أنابيب صلب مطلية بالكروم، هيكل من الزان، جلد"], note: ["The 3D model is rebuilt from the photograph and the published size.", "أُعيد بناء المجسّم من الصورة والمقاسات المنشورة."], src: ["Stylepark / ClassiCon", "https://stylepark.com/en/classicon/bibendum"] },
  "barcelona-chair": { made: ["Chrome-plated flat steel, leather cushions", "شرائح صلب مطلية بالكروم، وسائد جلدية"], src: ["MoMA, 4369", "https://www.moma.org/collection/works/4369"] },
  "wishbone-chair": { made: ["Oak, hand-woven paper-cord seat", "خشب البلوط، مقعد من حبل ورقي منسوج يدويًا"], src: ["Carl Hansen & Søn", "https://www.carlhansen.com/en/collection/chairs/dining-chairs/ch24"] },
  "eames-armchair": { first: "photo", tag: { "3d": ["Model: Eames Lounge Chair, 1956", "المجسّم: كرسي إيمز للاسترخاء، 1956"] }, made: ["Fiberglass-reinforced polyester shell, steel wire base", "قشرة من البوليستر المقوّى بالألياف الزجاجية، قاعدة من أسلاك الصلب"], note: ["The 3D model shows another Eames design: the 1956 Lounge Chair, in rosewood, leather and aluminum.", "يُظهر المجسّم تصميمًا آخر لإيمز: كرسي الاسترخاء (1956) من خشب الورد والجلد والألومنيوم."], src: ["MoMA, 3361", "https://www.moma.org/collection/works/3361"] },
  "first-chair": { made: ["Metal frame, enameled wood", "هيكل معدني وخشب مطلي بالمينا"], src: ["The Met, 753976", "https://www.metmuseum.org/art/collection/search/753976"] },
};

// Phones keep models for an hour; raise this when a .glb changes so they fetch it again.
const MODELS_VERSION = 15;

export const CHAIRS = [
  {
    slug: "tutankhamun-throne",
    year: "c. 1330s BC",
    model: "assets/models/tutankhamun-throne.glb",
    name: { en: "Tutankhamun’s Golden Throne", ar: "عرش توت عنخ آمون الذهبي" },
    designer: { en: "Unknown Royal Craftsmen", ar: "صنّاع ملكيون مجهولون" },
    era: { en: ["Ancient Egyptian", "New Kingdom, 18th Dynasty", "c. 1330s BC"], ar: ["مصر القديمة", "الدولة الحديثة، الأسرة 18", "نحو 1330 ق.م"] },
    text: {
      en: "A richly decorated armchair from Tutankhamun’s tomb, made of wood covered with chased gold sheets and inlaid with glass, faience and semi-precious stones. The backrest shows Tutankhamun and Ankhesenamun beneath the rays of the Aten. Its materials, symbolism and workmanship make it one of the most celebrated surviving examples of royal furniture from ancient Egypt.",
      ar: "عرش توت عنخ آمون الذهبي من أبرز قطع الأثاث الملكي الباقية من مصر القديمة. صُنع من الخشب المغطى بصفائح الذهب المطروقة والمطعّمة بالزجاج والفيانس والأحجار شبه الكريمة، ويظهر على مسنده الملك توت عنخ آمون والملكة عنخ إسن آمون تحت أشعة آتون. تجمع القطعة بين الوظيفة والرمزية والدقة الحرفية.",
    },
  },
  {
    slug: "klismos",
    model: "assets/models/klismos.glb",
    year: "5th c. BC",
    name: { en: "Klismos Chair", ar: "كرسي الكليسموس" },
    designer: { en: "Unknown Greek Craftsmen", ar: "صنّاع إغريقيون مجهولون" },
    era: { en: ["Ancient Greece", "Classical Period", "5th century BC"], ar: ["اليونان القديمة", "العصر الكلاسيكي", "القرن الخامس ق.م"] },
    text: {
      en: "The klismos is one of the most distinctive seating forms associated with Classical Greece. It is recognized by its curved backrest and outward-sweeping legs, which create a light and elegant profile. No original wooden klismos is known to survive intact; the form is documented through ancient Greek pottery and reliefs, where it appears as a refined domestic seat.",
      ar: "يُعد كرسي الكليسموس من أشهر أشكال الجلوس المرتبطة باليونان الكلاسيكية، ويتميز بمسند ظهر منحني وأرجل مقوسة تمتد إلى الخارج فتمنحه هيئة خفيفة وأنيقة. لم يبقَ نموذج خشبي أصلي كامل معروف، لكن الشكل موثق بوضوح في الفخار والنقوش الإغريقية القديمة.",
    },
  },
  {
    slug: "curule-armchair",
    model: "assets/models/curule-armchair.glb",
    year: "c. 1480–1500",
    name: { en: "Curule Armchair", ar: "الكرسي الكورولي" },
    designer: { en: "Unknown Workshop, Granada", ar: "ورشة مجهولة، غرناطة" },
    era: { en: ["Late Medieval / Early Renaissance", "c. 1480–1500"], ar: ["أواخر العصور الوسطى", "بدايات عصر النهضة", "نحو 1480–1500"] },
    text: {
      en: "This X-frame armchair descends from the ancient Roman curule seat and its medieval successor, the faldistorium. By the late fifteenth century, such chairs had become elaborate status objects, with carved or inlaid frames and luxurious upholstery. The form remained associated with authority and ceremonial use, especially among rulers and senior clergy.",
      ar: "ينحدر هذا الكرسي ذو الإطار المتقاطع من الكرسي الروماني الكورولي، ثم من نموذج «الفالدستوريم» الذي استمر في العصور الوسطى كرمز للسلطة. وبحلول أواخر القرن الخامس عشر أصبحت هذه الكراسي أكثر زخرفة، مع تطعيمات ونقوش وتنجيد فاخر، وظلت مرتبطة بالمكانة والوظائف الاحتفالية.",
    },
  },
  {
    slug: "renaissance-armchair",
    model: "assets/models/renaissance-armchair.glb",
    year: "16th c.",
    name: { en: "Renaissance High-Backed Armchair", ar: "كرسي عصر النهضة عالي الظهر" },
    designer: { en: "Unknown Workshop Tradition", ar: "تقليد ورش مجهول" },
    era: { en: ["Renaissance Period", "16th century"], ar: ["عصر النهضة", "القرن السادس عشر"] },
    text: {
      en: "Renaissance seating developed from earlier medieval forms while adopting more deliberate proportion, carved ornament and classical decorative vocabulary. High-backed chairs became important display objects in elite interiors, often made in walnut and enriched with carving, turned elements, heraldic details or upholstery. The exact chair shown here is treated as a period reference rather than a documented museum object.",
      ar: "تطورت كراسي عصر النهضة من نماذج العصور الوسطى، لكنها اتجهت إلى نسب أكثر وضوحًا وزخارف منحوتة مستوحاة من المفردات الكلاسيكية. وأصبحت الكراسي عالية الظهر عناصر بارزة في الفراغات الراقية، وغالبًا صُنعت من الجوز وزُخرفت بالحفر والعناصر المخروطة والتنجيد.",
    },
  },
  {
    slug: "ottoman-armchair",
    model: "assets/models/ottoman-armchair.glb",
    year: "Ottoman period",
    name: { en: "Ottoman-era Egyptian Armchair", ar: "كرسي مصري من العصر العثماني" },
    designer: { en: "Unknown Egyptian Craftsmen", ar: "صنّاع مصريون مجهولون" },
    era: { en: ["Ottoman-era", "Islamic Cairo", "Ottoman Period"], ar: ["العصر العثماني", "القاهرة الإسلامية"] },
    text: {
      en: "The Gayer-Anderson Museum preserves historic domestic interiors filled with wooden furniture, mashrabiya, cabinets, chairs and decorative objects from different periods and regions. This armchair is used here as a visual reference to the richly carved and furnished interiors associated with historic Cairo; the exact museum object and date require object-level confirmation.",
      ar: "يحفظ متحف جاير أندرسون نماذج متعددة من الأثاث الخشبي والمشربيات والدواليب والكراسي داخل فراغات سكنية تاريخية بالقاهرة. ويُستخدم هذا الكرسي هنا كمرجع بصري للأثاث المزخرف المرتبط بالبيوت التاريخية، مع ضرورة تأكيد تاريخ وهوية القطعة نفسها إذا أُريد نسبها إلى سجل متحفي محدد.",
    },
  },
  {
    slug: "chippendale-armchair",
    model: "assets/models/chippendale-armchair.glb",
    year: "c. 1755",
    name: { en: "Chippendale Rococo Armchair", ar: "كرسي تشيبنديل الروكوكو" },
    designer: { en: "Thomas Chippendale (1718–1779)", ar: "توماس تشيبنديل (1718–1779)" },
    era: { en: ["Rococo", "English Rococo", "c. 1755"], ar: ["الروكوكو", "الروكوكو الإنجليزي", "نحو 1755"] },
    text: {
      en: "This large mahogany armchair follows a Thomas Chippendale design published in The Gentleman and Cabinet-Maker’s Director. Its bold carving, curving silhouette and upholstered seat reflect the English interpretation of French Rococo taste. Chippendale’s published designs helped spread fashionable furniture forms beyond his own workshop and made his name synonymous with eighteenth-century cabinetmaking.",
      ar: "يتبع هذا الكرسي الكبير المصنوع من الماهوجني تصميمًا لتوماس تشيبنديل نُشر في كتابه الشهير The Gentleman and Cabinet-Maker’s Director. وتظهر فيه الخطوط المنحنية والحفر القوي والتنجيد بما يعكس التفسير الإنجليزي لأسلوب الروكوكو الفرنسي، كما ساعدت تصميماته المنشورة على انتشار هذا الأسلوب على نطاق واسع.",
    },
  },
  {
    slug: "adam-side-chair",
    model: "assets/models/adam-side-chair.glb",
    year: "c. 1772",
    name: { en: "Robert Adam Side Chair", ar: "كرسي روبرت آدم الجانبي" },
    designer: { en: "Robert Adam (1728–1792)", ar: "روبرت آدم (1728–1792)" },
    era: { en: ["Neoclassical", "c. 1772"], ar: ["الكلاسيكية الجديدة", "نحو 1772"] },
    text: {
      en: "Designed within Robert Adam’s refined Neoclassical language and supplied by Thomas Chippendale, this chair uses a tapering back, delicate classical ornament and balanced proportions rather than the exuberant curves of Rococo furniture. It demonstrates the late-eighteenth-century shift toward archaeological classicism and coordinated interior design.",
      ar: "ينتمي هذا الكرسي إلى اللغة النيوكلاسيكية الراقية لروبرت آدم ونُفذ ضمن أعمال توماس تشيبنديل. ويعتمد على ظهر متناقص وزخارف كلاسيكية دقيقة ونِسَب متوازنة بدلًا من انحناءات الروكوكو المبالغ فيها، ويعكس التحول في أواخر القرن الثامن عشر نحو الكلاسيكية الأثرية وتكامل الأثاث مع التصميم الداخلي.",
    },
  },
  {
    slug: "empire-desk-chair",
    model: "assets/models/empire-desk-chair.glb",
    year: "1804–1814",
    name: { en: "Empire Desk Chair", ar: "كرسي مكتب الإمبراطورية" },
    designer: { en: "Unknown French Maker", ar: "صانع فرنسي مجهول" },
    era: { en: ["French Empire", "1804–1814"], ar: ["الإمبراطورية الفرنسية", "1804–1814"] },
    text: {
      en: "This mahogany desk chair belongs to the French Empire period and combines functional innovation with formal grandeur. Its rounded back supports the upper body, while the rotating seat and castors improve mobility. Gilt-bronze decoration adds the ceremonial richness associated with Napoleonic interiors; The Met notes that Napoleon used a similar chair at the Tuileries Palace.",
      ar: "ينتمي هذا الكرسي المكتبي المصنوع من الماهوجني إلى طراز الإمبراطورية الفرنسية، ويجمع بين الابتكار الوظيفي والطابع الرسمي الفخم. يوفر الظهر الدائري دعمًا للجسم، بينما يسمح المقعد الدوار والعجلات بالحركة. وتضيف زخارف البرونز المذهب الفخامة المرتبطة بالفراغات النابليونية.",
    },
  },
  {
    slug: "biedermeier-side-chair",
    model: "assets/models/biedermeier-side-chair.glb",
    year: "c. 1815–1820",
    name: { en: "Biedermeier Side Chair", ar: "كرسي بيدرماير الجانبي" },
    designer: { en: "Circle of Josef Danhauser", ar: "من دائرة يوزف دانهاوزر" },
    era: { en: ["Biedermeier", "c. 1815–1820"], ar: ["بيدرماير", "نحو 1815–1820"] },
    text: {
      en: "Biedermeier furniture favored clear lines, refined proportions and richly figured veneers over heavy ornament. This Viennese side chair, attributed to the circle of Josef Danhauser, reflects the period’s combination of aristocratic craftsmanship and growing domestic comfort. Its restrained form illustrates the transition from late Neoclassicism toward the more intimate interiors of the nineteenth century.",
      ar: "فضّل أثاث البيدرماير الخطوط الواضحة والنِسَب الهادئة والقشرة الخشبية الغنية بدلًا من الزخرفة الثقيلة. ويعكس هذا الكرسي الفييني، المنسوب إلى دائرة جوزيف دانهاوزر، الجمع بين الحرفية الراقية والاهتمام المتزايد بالراحة المنزلية، كما يوضح الانتقال من النيوكلاسيكية المتأخرة إلى فراغات القرن التاسع عشر الأكثر حميمية.",
    },
  },
  {
    slug: "standard-chair",
    model: "assets/models/standard-chair.glb",
    year: "1934",
    name: { en: "Standard Chair", ar: "كرسي ستاندرد" },
    designer: { en: "Jean Prouvé (1901–1984)", ar: "جان بروفيه (1901–1984)" },
    era: { en: ["Industrial Modernism", "1934"], ar: ["الحداثة الصناعية", "1934"] },
    text: {
      en: "Jean Prouvé’s Standard Chair makes its structure visible: the front legs use light tubular steel, while the heavily loaded rear legs are formed from stronger bent sheet-steel sections. The seat and back are typically plywood. The design turns an engineering principle into the chair’s visual identity and has become a landmark of twentieth-century industrial furniture.",
      ar: "يُظهر كرسي Standard لجان بروفيه منطقه الإنشائي بوضوح؛ فالأرجل الأمامية من أنابيب فولاذية خفيفة، بينما صُممت الأرجل الخلفية الأكثر تحمّلًا من قطاعات فولاذية مطوية أقوى. ويحوّل التصميم مبدأً هندسيًا مباشرًا إلى هوية بصرية، ليصبح من أهم نماذج الأثاث الصناعي الحديث.",
    },
  },
  {
    slug: "morris-chair",
    model: "assets/models/morris-chair.glb",
    year: "c. 1866",
    name: { en: "Morris Chair", ar: "كرسي موريس" },
    designer: { en: "Philip Webb / Morris & Co.", ar: "فيليب ويب / موريس آند كو" },
    era: { en: ["Arts and Crafts Movement", "Designed c. 1866"], ar: ["حركة الفنون والحرف", "صُمم نحو 1866"] },
    text: {
      en: "The reclining form commonly called the Morris Chair derives from an adjustable-back chair designed by Philip Webb around 1866 and produced by William Morris’s firm, later Morris & Co. Its adjustable back, straightforward timber construction and emphasis on practical comfort aligned with Arts and Crafts ideals, which valued honest materials, skilled workmanship and a reaction against poorly made industrial furniture.",
      ar: "يرجع الشكل القابل للإمالة المعروف باسم Morris Chair إلى كرسي بظهر قابل للتعديل صممه فيليب ويب نحو عام 1866 وأنتجته شركة ويليام موريس، التي عُرفت لاحقًا باسم Morris & Co. ويعكس مسنده القابل للتعديل وبناؤه الخشبي المباشر واهتمامه بالراحة مبادئ حركة الفنون والحرف التي دعت إلى الخامات الصادقة والحرفية الجيدة في مواجهة الإنتاج الصناعي الرديء.",
    },
  },
  {
    slug: "mackintosh-side-chair",
    model: "assets/models/mackintosh-side-chair.glb",
    year: "c. 1897",
    name: { en: "Mackintosh Side Chair", ar: "كرسي ماكنتوش الجانبي" },
    designer: { en: "Charles R. Mackintosh (1868–1928)", ar: "تشارلز ريني ماكينتوش (1868–1928)" },
    era: { en: ["Glasgow Style", "c. 1897"], ar: ["الطراز الاسكتلندي (جلاسكو)", "نحو 1897"] },
    text: {
      en: "Designed in 1897 for Catherine Cranston, this Mackintosh side chair combines Arts and Crafts influence with the emerging geometric language of the Glasgow Style. The tall, disciplined silhouette and carefully controlled ornament show Mackintosh’s ability to balance handcrafted tradition with abstraction, helping move British furniture design toward modernism.",
      ar: "صُمم هذا الكرسي الجانبي عام 1897 لصالح كاثرين كرانستون، ويجمع بين تأثير حركة الفنون والحرف واللغة الهندسية الناشئة لأسلوب جلاسكو. ويُظهر الارتفاع الواضح والانضباط الشكلي والزخرفة المحكومة قدرة ماكنتوش على الجمع بين الحرفية التقليدية والتجريد، ممهدًا الطريق نحو الحداثة.",
    },
  },
  {
    slug: "casa-calvet",
    year: "c. 1902",
    model: "assets/models/casa-calvet.glb",    name: { en: "Armchair “Casa Calvet”", ar: "كرسي «كازا كالڤيت»" },
    designer: { en: "Antoni Gaudí (1852–1926)", ar: "أنطوني غاودي (1852–1926)" },
    era: { en: ["Catalan Modernisme", "Art Nouveau", "c. 1902"], ar: ["الحداثة الكتالونية", "آرت نوفو", "نحو 1902"] },
    text: {
      en: "Gaudí designed this sculptural armchair for Casa Calvet in Barcelona. Carved from oak, its asymmetrical curves and body-responsive form avoid conventional historic ornament and instead grow from the logic of the material and the sitter. The chair demonstrates how Gaudí extended his architectural thinking into furniture, creating an organic language distinct within Catalan Modernisme.",
      ar: "صمم أنطوني غاودي هذا الكرسي النحتي لبيت Casa Calvet في برشلونة. نُحت من خشب البلوط، وتبتعد انحناءاته غير المتماثلة وشكله المتجاوب مع الجسم عن الزخارف التاريخية التقليدية، لتنبع من الخامة وطريقة الجلوس نفسها. ويكشف الكرسي كيف نقل غاودي أفكاره المعمارية إلى الأثاث ضمن الحداثة الكتالونية.",
    },
  },
  {
    slug: "red-blue-chair",
    model: "assets/models/red-blue-chair.glb",
    year: "1918",
    name: { en: "Red Blue Chair", ar: "الكرسي الأحمر والأزرق" },
    designer: { en: "Gerrit Rietveld (1888–1964)", ar: "خيريت ريتفلد (1888–1964)" },
    era: { en: ["De Stijl", "Designed 1918"], ar: ["دي ستايل", "صُمم 1918"] },
    text: {
      en: "Rietveld reduced the chair to a composition of independent horizontal and vertical planes. Designed in 1918, it was later painted in the red, blue, yellow and black palette closely associated with De Stijl. The chair turns furniture into a spatial construction, challenging the idea of the chair as a solid mass and making structure itself the visual language.",
      ar: "اختزل جيريت ريتفيلد الكرسي إلى مجموعة من المستويات الأفقية والرأسية المستقلة. صُمم عام 1918، ثم أضيفت إليه لاحقًا ألوان الأحمر والأزرق والأصفر والأسود المرتبطة بحركة De Stijl. يحول التصميم قطعة الأثاث إلى تركيب فراغي ويجعل الهيكل نفسه هو اللغة البصرية.",
    },
  },
  {
    slug: "wassily",
    model: "assets/models/wassily.glb",
    year: "1925",
    name: { en: "Wassily Armchair (Model B3)", ar: "كرسي واسيلي (B3)" },
    designer: { en: "Marcel Breuer (1902–1981)", ar: "مارسيل بروير (1902–1981)" },
    era: { en: ["Bauhaus", "1925"], ar: ["الباوهاوس", "1925"] },
    text: {
      en: "Breuer’s Wassily Chair translated the strength and lightness of bicycle tubing into furniture. Its plated tubular-steel frame replaces the mass of a traditional club chair with a skeletal structure, while suspended canvas planes form the seat, back and arms. The design became one of the most influential experiments in tubular-steel furniture of the Bauhaus era.",
      ar: "حوّل مارسيل بروير خفة وقوة أنابيب الدراجات إلى لغة أثاث جديدة في كرسي Wassily. يستبدل الهيكل المصنوع من الأنابيب الفولاذية المطلية كتلة الكرسي التقليدي بإطار خفيف، بينما تكوّن شرائط القماش المقعد والظهر والذراعين. وأصبح التصميم من أكثر تجارب الأثاث الأنبوبي تأثيرًا في عصر الباوهاوس.",
    },
  },
  {
    slug: "bibendum",
    model: "assets/models/bibendum.glb",
    year: "1928",
    name: { en: "Bibendum Armchair", ar: "كرسي بيبندوم" },
    designer: { en: "Eileen Gray (1878–1976)", ar: "آيلين غراي (1878–1976)" },
    era: { en: ["Art Deco / Early Modernism", "1928"], ar: ["آرت ديكو", "الحداثة المبكرة", "1928"] },
    text: {
      en: "Eileen Gray’s Bibendum Armchair is built around two large upholstered tubular forms supported on a metal base. Created at the end of the 1920s, it combines the luxury and polish associated with Art Deco with Gray’s increasingly modern concern for geometry, comfort and new materials. Its bold silhouette made it one of her best-known furniture designs.",
      ar: "يتكون كرسي Bibendum لإيلين جراي من عنصرين أسطوانيين كبيرين مبطنين يرتكزان على قاعدة معدنية. صُمم في أواخر عشرينيات القرن العشرين، ويجمع بين فخامة Art Deco واهتمام جراي الحديث بالهندسة والراحة والخامات الجديدة. وقد جعل شكله الجريء منه واحدًا من أشهر تصميماتها.",
    },
  },
  {
    slug: "barcelona-chair",
    model: "assets/models/barcelona-chair.glb",
    finishes: ["black", "ivory"], // black as photographed; MoMA: the 1929 originals were white kid leather
    year: "1929",
    name: { en: "Barcelona Chair", ar: "كرسي برشلونة" },
    designer: { en: "Mies van der Rohe (1886–1969)", ar: "ميس فان دير روه (1886–1969)" },
    era: { en: ["International Style", "1929"], ar: ["الطراز الأممي", "1929"] },
    text: {
      en: "Designed for the German Pavilion at the 1929 Barcelona International Exposition, the Barcelona Chair combines a polished crossed-metal frame with leather cushions. Mies intended it as a formal, monumental seat suitable for the Spanish royal visit. Its precise geometry and luxurious materials turned a ceremonial chair into an enduring icon of modernist design.",
      ar: "صُمم كرسي Barcelona للجناح الألماني في معرض برشلونة الدولي عام 1929، ويجمع بين إطار معدني متقاطع مصقول ووسائد جلدية. أراده ميس فان دير روه مقعدًا رسميًا وفخمًا يليق بزيارة ملك إسبانيا، فتحولت هندسته الدقيقة وخاماته الراقية إلى أحد أشهر رموز التصميم الحداثي.",
    },
  },
  {
    slug: "wishbone-chair",
    model: "assets/models/wishbone-chair.glb",
    year: "1949",
    name: { en: "CH24 Wishbone Chair", ar: "كرسي CH24 ويشبون" },
    designer: { en: "Hans J. Wegner (1914–2007)", ar: "هانس جي فيغنر (1914–2007)" },
    era: { en: ["Danish Modern", "Designed 1949"], ar: ["الحداثة الدنماركية", "صُمم 1949"] },
    text: {
      en: "Wegner’s CH24, known as the Wishbone Chair, combines a steam-bent top rail with a distinctive Y-shaped back and a hand-woven paper-cord seat. Designed in 1949 for Carl Hansen & Søn, it merges traditional joinery with a light, sculptural modern form and has remained in continuous production since its introduction in 1950.",
      ar: "يجمع كرسي CH24 المعروف باسم Wishbone بين مسند علوي منحنٍ بالبخار وظهر مميز على شكل حرف Y ومقعد من الحبل الورقي المنسوج يدويًا. صممه هانس فيجنر عام 1949 لشركة Carl Hansen & Søn، ويمزج بين الوصلات الخشبية التقليدية وخفة التكوين الاسكندنافي الحديث.",
    },
  },
  {
    slug: "eames-armchair",
    // The supplied file is the Eames Lounge Chair (670), not the Molded Plastic
    // Armchair the deck describes; attached at the client's request.
    model: "assets/models/eames-armchair.glb",
    year: "1950",
    name: { en: "Eames Molded Plastic Armchair", ar: "كرسي إيمز البلاستيكي المقولب" },
    designer: { en: "Charles & Ray Eames", ar: "تشارلز وراي إيمز" },
    era: { en: ["Mid-Century Modern", "1950"], ar: ["حداثة منتصف القرن", "1950"] },
    text: {
      en: "The Eames Molded Plastic Armchair developed the idea of a single body-supporting shell that could be paired with different bases. Introduced in 1950 using fiberglass-reinforced plastic, the chair brought industrial materials and mass-production methods into domestic furniture. Its adaptable system, ergonomic shell and accessible manufacturing made it a defining design of the postwar period.",
      ar: "طوّر تشارلز وراي إيمز فكرة قشرة واحدة تستقبل الجسم ويمكن تركيبها على قواعد متعددة. أُطلق الكرسي عام 1950 باستخدام البلاستيك المقوى بالألياف الزجاجية، ونقل خامات وتقنيات الإنتاج الصناعي إلى الأثاث المنزلي. جعل نظامه المرن وشكله المريح وإمكانية إنتاجه على نطاق واسع منه رمزًا لتصميم ما بعد الحرب.",
    },
  },
  {
    slug: "first-chair",
    model: "assets/models/first-chair.glb",
    year: "1983",
    name: { en: "First Chair", ar: "كرسي فيرست" },
    designer: { en: "Michele De Lucchi (b. 1951)", ar: "ميكيله دي لوكي (و. 1951)" },
    era: { en: ["Postmodernism", "Memphis Group", "1983"], ar: ["ما بعد الحداثة", "مجموعة ممفيس", "1983"] },
    text: {
      en: "Created for the Memphis design movement, First Chair rejects conventional visual stability through bright color, exposed metal and a playful, almost diagrammatic structure. Despite its provocative appearance, it was mass-produced and sold at a relatively accessible price. The chair captures Memphis’s challenge to restrained modernism through irony, color and deliberately unconventional form.",
      ar: "صُمم First Chair ضمن حركة Memphis، ويتعمد رفض الاستقرار البصري التقليدي من خلال الألوان القوية والمعدن الظاهر والتكوين المرح شبه التخطيطي. ورغم شكله الاستفزازي فقد أُنتج بكميات كبيرة وبسعر معقول نسبيًا، ويجسد روح Memphis في تحدي الحداثة الصارمة بالسخرية واللون والشكل غير المألوف.",
    },
  },
].map((c, i) => ({
  model: null,
  finishes: [],
  ...c,
  model: c.model ? `${c.model}?v=${MODELS_VERSION}` : null,
  close: CLOSE[c.slug] || null,
  face: FACE[c.slug] || 0,
  first: MADE[c.slug]?.first || null,
  made: MADE[c.slug] || null,
  n: i + 1,
  img: `assets/chairs/wall/${c.slug}.webp?v=2`, // light copy for the niche
  full: `assets/chairs/${c.slug}.webp?v=2`, // full resolution, fetched when the sheet opens
}));
