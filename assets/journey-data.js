/* ==========================================================================
   journey-data.js — the words of the journey, [English, Arabic].
   Chairs: wall-data.js (facts) and tour-data.js (question + answer).
   Damietta: damietta-data.js.
   ========================================================================== */
import { CHAIRS } from "./wall-data.js";
import { TALK, SHOWN } from "./tour-data.js";

/* Chair 21 has no 3D model yet; its words and picture come from the journey artifact. */
const NASEEM = {
  n: 21, slug: "naseem", flat: "assets/chairs/naseem.webp", model: null, close: null,
  name: TALK[21].name, by: TALK[21].by, maker: true,
  era: ["ITI Furniture Track 2024", "مسار الأثاث 2024 في ITI"], when: TALK[21].when,
  q: TALK[21].q, a: TALK[21].a,
  text: ["Naseem is an armchair designed by Khaled Tarek in ITI’s Furniture Design and Visualization program. It is inspired by historical and cultural heritage, the arabesque of the mashrabiya: turned wooden pieces form the open lattice of the back and seat, held in a light wooden frame.",
    "نسيم كرسي صممه خالد طارق ضمن برنامج تصميم الأثاث في معهد تكنولوجيا المعلومات ITI. وهو مستوحى من التراث التاريخي والثقافي، من أرابيسك المشربية: قطع خشبية مخروطة تكوّن الشبكة المفتوحة للظهر والمقعد داخل إطار خشبي خفيف."],
  made: ["Turned wood in a light wooden frame", "خشب مخروط داخل إطار خشبي خفيف"], note: null, src: null, photo: null,
};

export const SEATS = [...CHAIRS.map((c) => {
  const o = SHOWN[c.n] || {}, m = c.made || {}, both = (x) => [x.en, x.ar];
  return {
    n: c.n, slug: c.slug, model: c.model, close: c.close, name: TALK[c.n].name, by: TALK[c.n].by, maker: !o.by,
    era: o.text ? null : [c.era.en[0], c.era.ar[0]], when: TALK[c.n].when,
    q: TALK[c.n].q, a: TALK[c.n].a, text: o.text || both(c.text), made: o.made || m.made,
    note: "note" in o ? o.note : o.pic ? null : m.note, src: "src" in o ? o.src : m.src,
    photo: o.pic ? null : c.full, // for chairs 12 and 19 the photo shows a different chair
  };
}), NASEEM];

export const W = {
  title: ["Creativa Ras El Bar", "كريتيفا رأس البر"],
  hi: ["Welcome to", "أهلًا بكم في"], town: ["Ras El Bar", "رأس البر"], place: ["Creativa Ras El Bar", "كريتيفا رأس البر"],
  motto: ["", "نشارك في مستقبلنا...<br>ببناء مهارات شبابنا"], skip: ["Skip", "تخطي"],
  h: [["Damietta is not a city you visit.", "It is a story you discover."], ["دمياط مش مدينة بتزورها...", "دي حكاية بتكتشفها."]],
  pick: ["Where would you like to start?", "تحب تبدأ منين؟"],
  c: ["The story of the chair", "حكاية الكرسي"], cp: ["From Tutankhamun’s throne to the Naseem chair: see how the chair changed.", "من عرش توت عنخ آمون لكرسي نسيم، شوف الكرسي اتطور إزاي."],
  d: ["Live Damietta", "عيش دمياط"], dp: ["Damietta as you have never experienced it.", "تجربة دمياطية كما لم تخضها من قبل."],
  start: ["Start", "ابدأ"], on: ["{a} of {b} found", "اكتشفت {a} من {b}"], again: ["See them again", "شوفها تاني"],
  reset: ["Start over", "ابدأ من الأول"], sure: ["Tap again to clear your discoveries", "دوس تاني علشان تمسح اكتشافاتك"],
  ci: ["Every chair here answered a question of its time. Walk through them in order and see how people changed the way they sit.", "كل كرسي هنا كان إجابة لسؤال في زمنه. امشي معاهم بالترتيب، وشوف الإنسان غيّر قعدته إزاي."],
  first: ["Start with chair 1", "ابدأ بأول كرسي"], cont: ["Continue: chair {n}", "كمّل: كرسي {n}"],
  chair: ["Chair {n}", "كرسي {n}"], show: ["Reveal the chair", "اكشف الكرسي"],
  next: ["Next chair", "الكرسي اللي بعده"], fin: ["You have met them all", "كده قابلتهم كلهم"], finP: ["See your collection", "شوف مجموعتك"],
  by: ["Designer", "المصمم"], era: ["Style", "الطراز"], date: ["Date", "التاريخ"], made: ["Made of", "الخامات"], src: ["Source", "المصدر"], photo: ["The photograph", "الصورة"],
  room: ["In your room", "في أوضتك"], whole: ["Whole chair", "الكرسي كله"], load: ["Loading 3D", "المجسّم بيحمّل"], turn: ["Drag to turn it", "لفّه بصباعك"],
  di: ["This city hides 17 stories. Each one gives you a hint to the next. Ready to look?", "في المدينة دي 17 حكاية مستخبية. كل حكاية هتديك تلميح للي بعدها. جاهز تدوّر؟"],
  dgo: ["Open the first story", "افتح أول حكاية"], don: ["Keep looking", "كمّل البحث"], mine: ["Stories you found", "حكايات اكتشفتها"],
  hint: ["Your hint", "التلميح بتاعك"], hintN: ["Next hint", "التلميح اللي بعده"], help: ["Help me", "ساعدني"], few: ["It is one of these.", "واحد من دول."],
  no: [["Not this one. Read the hint again.", "That one has another story. Keep looking.", "Try another, or ask for help."], ["مش ده. اقرا التلميح تاني.", "ده ليه حكاية تانية. دوّر كمان.", "جرّب غيره، أو اطلب مساعدة."]],
  yes: ["You found it!", "لقيته!"], story: ["Story {n} of 17", "حكاية {n} من 17"],
  dend: ["You discovered the story of Damietta", "اكتشفت حكاية دمياط"], dendP: ["Remember master Mahmoud, who designed a throne chair for a king? Come and see what other kings sat on.<br><br>21 chairs await you. The first is the throne of an Egyptian king, more than 3,300 years old; the last was designed by one of ITI’s own.", "فاكر الأسطى محمود، اللي صمّم كرسي عرش لملك؟ تعالى شوف ملوك تانية قعدت على إيه.<br><br>قدامك 21 كرسي. أولهم عرش ملك مصري عمره أكتر من 3300 سنة، وآخرهم كرسي صممه واحد من ITI."],
  end: ["Every chair has met its answer", "كل كرسي لقى إجابته"], endP: ["The last one was designed by one of ITI’s own. The next one could be yours.", "آخر كرسي صممه واحد من ITI. الكرسي الجاي ممكن يكون بتاعك."],
  card: ["Make a postcard", "اعمل كارت بوستال"], cardP: ["Pick your favourite chair and take it home.", "اختار الكرسي اللي عجبك وخده معاك."],
  mine2: ["My favourite chair", "الكرسي اللي عجبني"], save: ["Save the postcard", "احفظ الكارت"], share: ["Share the postcard", "شارك الكارت"], saved: ["Saved to your downloads", "اتحفظ في التنزيلات"],
  map: ["Take me there", "وصّلني للمكان"], video: ["See the place (video)", "شوف المكان (فيديو)"],

  lost: ["This code is not one of the chairs here.", "الكود ده مش لكرسي من اللي هنا."],
  back: ["All the chairs", "كل الكراسي"], found: ["found", "اتشاف"],
};
