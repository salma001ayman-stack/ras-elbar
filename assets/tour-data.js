/* ==========================================================================
   tour-data.js — what the guide says. Chairs themselves live in wall-data.js.
   --------------------------------------------------------------------------
   q / a   one question and its short answer, [English, Arabic]. Every answer is
           drawn from the chair's text, materials note or source in wall-data.js.
   to      the chair this one leads to, and why.
   Keys are the numbers on the printed labels (= n in wall-data.js).
   ========================================================================== */

/* The ministry's logo, first in the intro. null = its name is set in type instead.
   To use the real one: save it in assets/brand/ and write its path here. */
export const MINISTRY = { logo: null, name: ["Ministry of Communications and Information Technology", "وزارة الاتصالات وتكنولوجيا المعلومات"] };

/* The physical wall: 3 rows of 7. `from` is the side chair 1 hangs on.
   Change it to "left" if the wall is hung the other way round. */
export const WALL = { cols: 7, from: "right" };

export const TALK = {
  1: { name: ["Tutankhamun’s Golden Throne", "عرش توت عنخ آمون الذهبي"], by: ["Unknown royal craftsmen", "صنّاع ملكيون مجهولون"], when: ["c. 1330 BC", "نحو 1330 ق.م"],
       q: ["How can a chair say, without words, that whoever sits on it is a king?", "إزاي كرسي يقول من غير كلام إن اللي قاعد عليه ملك؟"],
       a: ["It was covered in gold, with the king and queen drawn on its back.", "غطّاه دهب، ورسم على ضهره الملك والملكة."],
       to: [8, "Another gilded throne, 3,000 years later", "عرش مذهّب تاني، بعد 3000 سنة"] },
  2: { name: ["Klismos Chair", "كرسي الكليسموس"], by: ["Unknown Greek craftsmen", "صنّاع إغريقيون مجهولون"], when: ["5th century BC", "القرن الخامس ق.م"],
       q: ["Can a chair be as light and graceful as a drawing?", "ممكن الكرسي يبقى خفيف ورشيق كأنه رسمة؟"],
       a: ["Yes. And drawings on Greek pottery are what saved its shape for us.", "أيوه. ورسوم الفخار الإغريقي هي اللي حفظت لنا شكله."],
       to: [9, "Curved legs again, over 2,000 years later", "أرجل مقوّسة تاني، بعد أكتر من 2000 سنة"] },
  3: { name: ["Curule-style folding chair", "كرسي مفصلي من الطراز الكورولي"], by: ["Unknown workshop, Granada", "ورشة مجهولة، غرناطة"], when: ["c. 1480–1500", "نحو 1480–1500"],
       q: ["Without a throne, how do you look like someone with power?", "لو مفيش عرش، إزاي تبان صاحب سلطة؟"],
       a: ["Crossed legs, an idea that inherited its prestige from Rome.", "رجلين متقاطعة، فكرة ورثت هيبتها من روما."],
       to: [17, "The same crossed frame, in steel", "نفس الإطار المتقاطع، بس معدن"] },
  4: { name: ["High-backed Renaissance chair", "كرسي عصر النهضة عالي الظهر"], by: ["Unknown workshop tradition", "تقليد ورش مجهول"], when: ["16th century", "القرن السادس عشر"],
       q: ["What makes a chair a masterpiece everyone looks at?", "إيه اللي يخلي الكرسي تحفة الكل يبص عليها؟"],
       a: ["Carved wood, and columns twisted like rope.", "خشب محفور، وأعمدة ملفوفة زي الحبال."],
       to: [5, "More turned wood", "خشب مخروط كمان"] },
  5: { name: ["Egyptian chair of the Ottoman era", "كرسي مصري من العصر العثماني"], by: ["Unknown Egyptian craftsmen", "صنّاع مصريون مجهولون"], when: ["Ottoman era", "العصر العثماني"],
       q: ["How does the spirit of old Cairo houses get into a chair?", "إزاي روح بيوت القاهرة القديمة تدخل في كرسي؟"],
       a: ["Through turned wood, like the old mashrabiyas.", "بالخشب المخروط، زي مشربيات زمان."],
       to: [4, "Turned wood from another place", "خشب مخروط من مكان تاني"] },
  6: { name: ["Chippendale Rococo chair", "كرسي تشيبنديل الروكوكو"], by: ["After a design by Thomas Chippendale (1718–1779)", "عن تصميم توماس تشيبنديل (1718–1779)"], when: ["c. 1755", "نحو 1755"],
       q: ["How does one design reach many workshops?", "إزاي تصميم واحد يوصل لورش كتير؟"],
       a: ["The designer put it in a book, and workshops made it from there.", "المصمم حطه في كتاب، والورش نفذت منه."],
       to: [7, "Same supplier, opposite taste", "نفس المورّد، وذوق عكسه تمامًا"] },
  7: { name: ["Robert Adam chair", "كرسي روبرت آدم"], by: ["Robert Adam (1728–1792)", "روبرت آدم (1728–1792)"], when: ["c. 1772", "نحو 1772"],
       q: ["Why shouldn’t a chair share the spirit of its room?", "ليه الكرسي مايبقاش من نفس روح المكان؟"],
       a: ["The architect drew the chair just as he drew the room.", "المعماري رسم الكرسي زي ما بيرسم الأوضة."],
       to: [2, "The ancient world it looked back to", "العالم القديم اللي استوحى منه"] },
  8: { name: ["Napoleon’s Throne", "عرش نابليون"], by: ["Jacob-Desmalter, after a design by Percier and Fontaine", "جاكوب ديمالتيه، عن تصميم بيرسييه وفونتين"], when: ["1804", "1804"],
       q: ["A new emperor needs a throne. What gets written on it?", "إمبراطور جديد محتاج عرش. يتكتب عليه إيه؟"],
       a: ["One letter: N. And the round back became a symbol of power.", "حرف واحد: N. والضهر المدوّر بقى رمز للسلطة."],
       to: [17, "Another seat fit for royalty", "مقعد تاني يليق بالملوك"] },
  9: { name: ["Biedermeier chair", "كرسي بيدرماير"], by: ["Circle of Josef Danhauser", "من دائرة يوزف دانهاوزر"], when: ["c. 1815–1820", "نحو 1815–1820"],
       q: ["And if the chair is for a home, not a palace?", "ولو الكرسي للبيت، مش للقصر؟"],
       a: ["Calm lines, for a home that wants to rest.", "خطوط هادية، لبيت عايز يرتاح."],
       to: [18, "Calm lines again, over a century later", "خطوط هادية تاني، بعد أكتر من قرن"] },
  10: { name: ["Standard Chair", "كرسي ستاندرد"], by: ["Jean Prouvé (1901–1984)", "جان بروفيه (1901–1984)"], when: ["1934", "1934"],
       q: ["When you sit, where does your weight go?", "لما بتقعد، وزنك بيروح فين؟"],
       a: ["To the back legs, so he made them stronger.", "على الرجلين اللي ورا، علشان كده عملهم أقوى."],
       to: [15, "Another chair of tubular steel", "كرسي تاني من أنابيب الصلب"] },
  11: { name: ["Morris Chair", "كرسي موريس"], by: ["Philip Webb, for Morris & Co.", "فيليب ويب، لشركة موريس آند كو"], when: ["Sold from c. 1869", "بيع منذ نحو 1869"],
       q: ["Why doesn’t a chair’s back lean with you?", "ليه ضهر الكرسي مايميلش معاك؟"],
       a: ["This one’s does. The idea started in a country carpenter’s workshop.", "خلّى الضهر يميل. والفكرة بدأت من ورشة نجار في الريف."],
       to: [19, "Another chair built for comfort", "كرسي تاني معمول للراحة"] },
  12: { name: ["Argyle Chair", "كرسي أرجايل"], by: ["Charles Rennie Mackintosh (1868–1928)", "تشارلز ريني ماكنتوش (1868–1928)"], when: ["1897", "1897"],
       q: ["Can a chair make you a little room among people?", "ممكن كرسي يعملك أوضة صغيرة وسط الناس؟"],
       a: ["Yes, with a tall back that shuts out the crowd.", "أيوه، بضهر طويل يعزلك عن الزحمة."],
       to: [13, "Another architect’s chair", "كرسي معماري تاني"] },
  13: { name: ["Casa Calvet Chair", "كرسي كاسا كالفيت"], by: ["Antoni Gaudí (1852–1926)", "أنطوني غاودي (1852–1926)"], when: ["c. 1902–1904", "نحو 1902–1904"],
       q: ["Does a chair have to have a straight line in it?", "هو لازم الكرسي يبقى فيه خط مستقيم؟"],
       a: ["No. Here the wood looks as if it grew on its own.", "لأ. الخشب هنا كأنه نبت لوحده."],
       to: [12, "Another architect’s chair", "كرسي معماري تاني"] },
  14: { name: ["Red and Blue Chair", "الكرسي الأحمر والأزرق"], by: ["Gerrit Rietveld (1888–1964)", "جيريت ريتفيلد (1888–1964)"], when: ["1918 (colours c. 1923)", "1918 (الألوان نحو 1923)"],
       q: ["Can you sit on a painting?", "ينفع تقعد على لوحة؟"],
       a: ["Yes: coloured panels, and you sit on them.", "أيوه: ألواح ملونة، وتقعد عليها."],
       to: [20, "Another chair that plays with colour", "كرسي تاني بيلعب بالألوان"] },
  15: { name: ["Wassily Chair (Model B3)", "كرسي فاسيلي (موديل B3)"], by: ["Marcel Breuer (1902–1981)", "مارسيل بروير (1902–1981)"], when: ["1925", "1925"],
       q: ["What do a bicycle and a chair have in common?", "إيه اللي يجمع العجلة بالكرسي؟"],
       a: ["Tubes. The same tubes as a bicycle became a chair.", "المواسير. نفس مواسير العجلة بقت كرسي."],
       to: [16, "Steel tube, dressed in leather", "أنابيب صلب، لابسة جلد"] },
  16: { name: ["Bibendum Chair", "كرسي بيبندوم"], by: ["Eileen Gray (1878–1976)", "إيلين جراي (1878–1976)"], when: ["1928", "1928"],
       q: ["If a chair wanted to hug you, what shape would it be?", "لو الكرسي عايز يحضنك، شكله هيبقى إيه؟"],
       a: ["Rolls of leather wrapped around you.", "أسطوانات جلد ملفوفة حواليك."],
       to: [17, "Leather and steel, a year later", "جلد ومعدن، بعدها بسنة"] },
  17: { name: ["Barcelona Chair", "كرسي برشلونة"], by: ["Mies van der Rohe (1886–1969)", "ميس فان دير روه (1886–1969)"], when: ["1929", "1929"],
       q: ["A king is coming to visit. What do you seat him on?", "ملك جاي يزورك. تقعّده على إيه؟"],
       a: ["Crossed metal and leather, made to receive the King of Spain.", "معدن متقاطع وجلد، اتعمل لاستقبال ملك إسبانيا."],
       to: [3, "Where the crossed frame came from", "أصل الإطار المتقاطع"] },
  18: { name: ["CH24 Wishbone Chair", "كرسي ويشبون CH24"], by: ["Hans Wegner (1914–2007)", "هانس فيجنر (1914–2007)"], when: ["1949", "1949"],
       q: ["How does a modern chair keep the touch of the hand?", "إزاي كرسي حديث يفضل فيه لمسة الإيد؟"],
       a: ["A Y-shaped back, and a hand-woven seat.", "ضهر على شكل حرف Y، وقعدة منسوجة بالإيد."],
       to: [2, "Another woven seat", "مقعد منسوج تاني"] },
  19: { name: ["Eames Lounge Chair", "كرسي إيمز لاونج"], by: ["Charles and Ray Eames", "تشارلز وراي إيمز"], when: ["1956", "1956"],
       q: ["Besides the chair, what does comfort need?", "الراحة ناقصها إيه غير الكرسي؟"],
       a: ["A footrest, moulded wood and warm leather.", "مسند للرجلين، وخشب متشكل، وجلد دافي."],
       to: [16, "More deep leather", "جلد مريح كمان"] },
  20: { name: ["First Chair", "كرسي فيرست"], by: ["Michele De Lucchi (born 1951)", "ميكيله دي لوكي (مواليد 1951)"], when: ["1983", "1983"],
       q: ["Who says a chair has to be serious?", "ومين قال إن الكرسي لازم يبقى جد؟"],
       a: ["A disc and two balls: a chair that plays with the rules.", "قرص وكورتين: كرسي بيلعب مع القواعد."],
       to: [14, "The colours that came before", "الألوان اللي سبقته"] },
  21: { name: ["Naseem Armchair", "كرسي نسيم"], by: ["Khaled Tarek", "خالد طارق"], when: ["2024", "2024"],
       q: ["Can a mashrabiya become a chair?", "ممكن المشربية تبقى كرسي؟"],
       a: ["Yes, and one of ITI’s own designed it.", "أيوه، وصممه واحد من ITI."] },
};

/* Where the tour differs from wall-data.js. Chairs 8 and 19: the text there describes
   a different chair from the one shown, so the tour names the chair the visitor sees,
   as the printed labels do. `pic`: the photo shows another chair, so the tour uses a
   picture of the 3D model instead. */
export const SHOWN = {
  8: { name: { en: "Napoleon’s Throne", ar: "عرش نابليون" }, by: ["Made for Napoleon", "صُنع لنابليون"], year: ["1804", "1804"],
       text: ["A throne armchair made for Napoleon in 1804, with gilded posts topped by ivory balls and a round velvet back embroidered with his initial.", "كرسي عرش صُنع لنابليون عام 1804، بقوائم مذهّبة تعلوها كرات عاجية وظهر دائري من المخمل مطرّز بالحرف الأول من اسمه."],
       made: ["Carved gilded wood, ivory, embroidered velvet", "خشب منحوت مذهّب، عاج، مخمل مطرّز"],
       note: ["The 3D model’s cushion top and side panels come from photographs of the throne by Shonagon (CC0). The pattern at the centre of the cushion is redrawn from them, so its exact layout is an interpretation. The back of the chair is an estimate.", "سطح الوسادة واللوحان الجانبيان في المجسّم مأخوذة من صور للعرش بعدسة Shonagon (CC0). أُعيد رسم النقش في وسط الوسادة استنادًا إليها، فترتيبه الدقيق اجتهاد، وظهر الكرسي من الخلف تقديري."],
       src: ["Louvre, GMTC 2", "https://collections.louvre.fr/ark:/53355/cl010117332"] },
  12: { pic: "assets/chairs/tour/mackintosh-side-chair.webp" },
  19: { pic: "assets/chairs/tour/eames-armchair.webp", name: { en: "Eames Lounge Chair", ar: "كرسي إيمز لاونج" }, year: ["1956", "1956"],
       text: ["Charles and Ray Eames introduced the Lounge Chair in 1956: buttoned leather cushions held in curved rosewood shells, on an aluminum base.", "قدّم تشارلز وراي إيمز كرسي اللاونج عام 1956: وسائد جلدية مزرّرة داخل قشرة منحنية من خشب الورد، على قاعدة من الألومنيوم."],
       made: ["Rosewood, leather, aluminum", "خشب الورد، جلد، ألومنيوم"], note: null, src: null },
};

/* The guided routes. `min` is a guess at a relaxed pace, about 1½ minutes a chair. */
export const ROUTES = [
  { id: "quick", stops: [1, 3, 6, 13, 14, 20], min: 10, name: ["The short tour", "الجولة السريعة"], line: ["Six chairs, from a pharaoh to pop colour", "ست كراسي، من الفراعنة للألوان المرحة"] },
  { id: "power", stops: [1, 3, 8, 17], min: 6, name: ["Seats of power", "كراسي السلطة"], line: ["Who sat here, and who had to stand?", "مين قعد هنا، ومين فضل واقف؟"] },
  { id: "new", stops: [10, 14, 15, 16, 17, 19], min: 10, name: ["The modern leap", "قفزة الحداثة"], line: ["Steel, tubes and bold new shapes", "صلب وأنابيب وأشكال جديدة"] },
  { id: "all", stops: Array.from({ length: 20 }, (_, i) => i + 1), min: 30, name: ["The whole wall", "الحيطة كلها"], line: ["Every chair, in label order", "كل الكراسي، بترتيب الليبلات"] },
];
