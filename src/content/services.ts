/**
 * Copy for the single-service pages, in English and Arabic.
 *
 * The Arabic pages are written for Arabic searches («عزل الأسطح», «معالجة النشّ»,
 * «كشف تسرّب المياه») in professional Modern Standard Arabic, keeping local
 * terms such as «النشّ» that Lebanese readers search for. They are not translations
 * of the English pages, and the Arabic site has a dampness page the English
 * site does not.
 *
 * Rules for this copy: no prices, no guarantee terms and no promises the site
 * does not already make. FAQ answers give advice, not commitments.
 */
import type { PageLang } from "@/src/seo/routes";
import type { LedgerFilter } from "./ledger";

export interface ServiceItem {
  title: string;
  text: string;
}

export interface ServiceContent {
  lang: PageLang;
  /** Schema.org serviceType. */
  serviceType: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro: string[];
  signs: { heading: string; items: ServiceItem[] };
  process: { heading: string; steps: ServiceItem[] };
  systems?: { heading: string; intro?: string; items: ServiceItem[] };
  note?: { text: string; link: { label: string; to: string } };
  ledger: { filter: LedgerFilter; heading: string; intro: string; order: "area" | "recent" };
  faq: { heading: string; items: { q: string; a: string }[] };
  cta: { heading: string; text: string; whatsapp: string };
  related: { label: string; to: string }[];
}

export const SERVICES: Record<string, ServiceContent> = {
  // ─────────────────────────── English ───────────────────────────
  "/roof-waterproofing": {
    lang: "en",
    serviceType: "Roof waterproofing",
    eyebrow: "Roof waterproofing · Lebanon",
    title: "Roof waterproofing in Lebanon,",
    accent: "specified for your roof.",
    intro: [
      "Most roof leaks in Lebanon don't start in the middle of the roof. They start at the details: around drains, at the foot of parapet walls, under the bases of water tanks and solar panels, and at the edges of old patch repairs.",
      "KMC inspects the roof first and finds where the water gets in. Then we specify a system for that roof, supervise the work, and flood-test the finished roof before handover.",
    ],
    signs: {
      heading: "Signs your roof needs attention",
      items: [
        { title: "Stains after the first rain", text: "Damp patches or peeling paint on the top-floor ceiling that grow with each storm." },
        { title: "A tired membrane", text: "Blisters, cracks, open laps, or a surface gone brittle in the sun." },
        { title: "Water that stays", text: "Ponds still standing two days after rain: the falls or the drains are not doing their job." },
        { title: "Cracks around the details", text: "Gaps around drains, parapets and pipes, and under the bases of water tanks and solar panels." },
        { title: "Repairs that don't last", text: "A patch every winter, and every winter the leak comes back: the cause was never found." },
      ],
    },
    process: {
      heading: "How KMC waterproofs a roof",
      steps: [
        { title: "Inspection", text: "We walk the roof, check the drains and details, and look at the ceiling below. Where the source isn't obvious, a flood test or thermal imaging finds it." },
        { title: "Specification", text: "We choose the system for the roof's exposure, use and surface: a terrace people walk on, a plant area and a roof garden each need something different. KMC is not a manufacturer's agent." },
        { title: "Preparation", text: "Failed layers come off, the screed and falls are repaired, and the surface is cleaned and primed. Most of the failures we see start here." },
        { title: "Application", text: "Details first: drains, upstands, joints and pipes through the roof. Then the open areas. The work is supervised on site." },
        { title: "Flood test", text: "Before tiles or a protection layer go on, we hold water on the finished roof and check the ceiling below." },
        { title: "Follow-up", text: "Periodic checks catch mechanical damage, blocked drains and failed sealant before they turn into leaks." },
      ],
    },
    systems: {
      heading: "Systems we specify",
      intro: "There is no single best roof system. Each one has a job it does well.",
      items: [
        { title: "Bituminous membranes", text: "Torch-applied sheets with a long track record. Well suited to large flat roofs under tiles or a protection layer." },
        { title: "Liquid-applied systems", text: "A seamless coating with no laps, good on roofs crowded with details. It is the system recorded on most roofs in KMC's ledger." },
        { title: "PVC and TPO membranes", text: "Lightweight single-ply sheets that stand up to the sun. Suited to large roofs and roof gardens." },
        { title: "Self-adhered membranes", text: "Cold-applied sheets for sites where an open flame is not allowed." },
      ],
    },
    ledger: {
      filter: "roof",
      heading: "Roof projects in the ledger",
      intro: "Every project below is recorded in KMC's project ledger. These are the largest by area.",
      order: "area",
    },
    faq: {
      heading: "Questions about roof waterproofing",
      items: [
        {
          q: "How much does roof waterproofing cost in Lebanon?",
          a: "It depends on the roof's area, whether the old layers can stay or must come off, how many details there are (drains, tanks, solar-panel bases, parapets) and which system suits the roof. A price per square metre given without seeing the roof is a guess, which is why KMC prices after an inspection.",
        },
        {
          q: "Which waterproofing is best for a flat roof in Lebanon?",
          a: "There is no single best system. A roof under tiles, an exposed roof, a terrace people walk on and a roof crowded with tanks and pipes each call for a different choice. The best system is the one specified for that roof and applied on a properly prepared surface.",
        },
        {
          q: "When is the best time to waterproof a roof?",
          a: "In the dry months, from late spring to early autumn, because most systems need a dry surface to bond. If a leak starts in mid-winter, a temporary repair can hold until the weather allows the full job.",
        },
        {
          q: "What is a flood test?",
          a: "Once the waterproofing is finished, the drains are blocked and water is held on the roof, usually for 24 to 48 hours, while the ceiling below is checked. If nothing comes through, the tiles or protection layer can go on.",
        },
        {
          q: "Can new waterproofing go over the old layers?",
          a: "Sometimes, if the existing layer is still bonded and dry. Often it has to come off. The inspection decides: covering a failed layer usually traps water under the new one.",
        },
        {
          q: "What should a roof waterproofing guarantee include?",
          a: "Ask for it in writing, naming the system, the area covered, the term and exactly what is covered. A guarantee that names none of these is hard to rely on.",
        },
      ],
    },
    cta: {
      heading: "Leaking now, or before the next rain?",
      text: "Tell us what you see and where. We'll arrange an inspection and explain the cause before we propose a repair.",
      whatsapp: "Hello KMC, I'd like an inspection for a roof leak.",
    },
    related: [
      { label: "Leak detection", to: "/leak-detection" },
      { label: "Basement waterproofing", to: "/basement-waterproofing" },
      { label: "All services", to: "/services" },
    ],
  },

  "/basement-waterproofing": {
    lang: "en",
    serviceType: "Basement waterproofing",
    eyebrow: "Basement waterproofing · Lebanon",
    title: "Basements, parking and retaining walls,",
    accent: "designed against the water behind them.",
    intro: [
      "Below ground, water pushes from the outside: groundwater, soil soaked after rain, and water running down the face of the wall. Basements, underground parking, lift pits and retaining walls all face it.",
      "KMC designs below-ground waterproofing to BS 8102, the British code of practice for protecting structures against water from the ground. It sets out three types of protection, and high-risk spaces often combine two.",
    ],
    signs: {
      heading: "Signs of water below ground",
      items: [
        { title: "Damp at the base of walls", text: "Dark patches or peeling paint low on basement walls, worse after rain." },
        { title: "White salts", text: "A white, powdery bloom on concrete or plaster: water is moving through the wall and leaving salts behind." },
        { title: "Water at the joints", text: "Seepage where the wall meets the floor, or along the joints between concrete pours." },
        { title: "Wet lift pits and sumps", text: "Standing water in lift pits or around pumps." },
        { title: "A musty smell", text: "Damp air that never clears in storage rooms and parking levels." },
      ],
    },
    process: {
      heading: "How KMC approaches a basement",
      steps: [
        { title: "Assessment", text: "Groundwater, soil, and the use of the space: parking, storage or rooms people use, and how much dampness that use can tolerate." },
        { title: "Design", text: "We choose the type of protection, or a combination, and specify the details that usually fail: joints, pipes through the wall and pits." },
        { title: "New building or existing", text: "In new construction the best protection goes on from outside, before backfilling. In an existing basement we work from inside: crystalline treatment, crack and joint injection, or a drained cavity." },
        { title: "Supervision and checks", text: "Joints and transitions are where basements leak, so they are inspected before they are covered up." },
      ],
    },
    systems: {
      heading: "The three types of protection in BS 8102",
      items: [
        { title: "Type A · Barrier", text: "A membrane, bentonite or coating on the wall that keeps water out. Best applied from outside, before backfilling." },
        { title: "Type B · Structurally integral", text: "Watertight concrete with sealed joints, often with crystalline additives and waterstops." },
        { title: "Type C · Drained cavity", text: "A cavity membrane inside the wall collects the water that gets through and leads it to a sump and pump. Useful on existing basements that cannot be reached from outside." },
      ],
    },
    ledger: {
      filter: "below-ground",
      heading: "Underground walls and parking decks in the ledger",
      intro: "Below-ground and parking work recorded in KMC's project ledger.",
      order: "recent",
    },
    faq: {
      heading: "Questions about basement waterproofing",
      items: [
        {
          q: "Can a basement be waterproofed from the inside?",
          a: "Often, yes. Crystalline treatments, crack and joint injection, or a drained cavity system (Type C) all work from inside. Protection from outside is better, but on an existing building it usually means excavating, so an internal solution is often the practical one.",
        },
        {
          q: "What is BS 8102?",
          a: "The British Standard code of practice for protecting below-ground structures against water from the ground. It describes three types of protection (barrier, structurally integral and drained) and how to choose between them by risk and by the use of the space.",
        },
        {
          q: "Why does water come in where the wall meets the floor?",
          a: "Because that is usually a construction joint: the floor and the wall were cast at different times. Unless the joint was sealed with a waterstop, it is a path for water under pressure. Injection can seal it afterwards.",
        },
        {
          q: "Is damp in a basement always a leak?",
          a: "No. Cool basement walls can collect condensation in warm, humid weather, and some walls draw moisture up from the ground. Each needs a different solution, so the cause has to be identified first.",
        },
        {
          q: "When should waterproofing be planned in a new building?",
          a: "During design, before excavation. KMC reviews drawings, specifications and bills of quantities so the protection is designed in, rather than added after the first leak.",
        },
      ],
    },
    cta: {
      heading: "Water in a basement or parking level?",
      text: "Send us photos and tell us when it appears. We'll arrange an inspection and set out the options.",
      whatsapp: "Hello KMC, water is coming into a basement or parking level.",
    },
    related: [
      { label: "Leak detection", to: "/leak-detection" },
      { label: "Roof waterproofing", to: "/roof-waterproofing" },
      { label: "All services", to: "/services" },
    ],
  },

  "/leak-detection": {
    lang: "en",
    serviceType: "Leak detection",
    eyebrow: "Leak detection · Lebanon",
    title: "Find the leak",
    accent: "before you break anything.",
    intro: [
      "A stain on a ceiling is rarely right under the leak. Water travels along slabs, joints and pipes before it shows, so a repair made where the stain is often misses the cause.",
      "KMC investigates first. We trace where the water comes from (the roof, the facade, a pipe, the ground or condensation), explain what we found, and recommend the repair it needs.",
    ],
    signs: {
      heading: "Where leaks usually come from",
      items: [
        { title: "The roof", text: "Stains on the top-floor ceiling that appear or grow with rain." },
        { title: "Facade and windows", text: "Damp around window frames or on outside walls, worst in wind-driven rain." },
        { title: "Plumbing", text: "Stains that appear without rain, near bathrooms, kitchens or pipe risers." },
        { title: "The ground", text: "Damp low on ground-floor and basement walls, often with white salts." },
        { title: "Condensation", text: "Damp and black mould in cold corners in winter, with no leak at all." },
      ],
    },
    process: {
      heading: "How we trace a leak",
      steps: [
        { title: "History", text: "When does it appear: with rain, all year, only in winter? The pattern alone often narrows down the source." },
        { title: "Survey", text: "We inspect the area and everything above and around it: roof details, facade, pipes and joints." },
        { title: "Testing", text: "Thermal imaging shows where moisture sits behind surfaces. A targeted flood test confirms whether a suspected area is the source, and a spark test finds holes in a membrane." },
        { title: "Diagnosis", text: "We explain the cause and the repair it needs, and we say so plainly when the problem is plumbing or condensation rather than waterproofing." },
        { title: "Repair and retest", text: "If you want us to, we supervise the repair and test again afterwards." },
      ],
    },
    note: {
      text: "Want a first indication before an inspection? The leak diagnostic tool on our Services page asks a few questions about what you see. It does not replace an inspection.",
      link: { label: "Open the leak diagnostic tool", to: "/services" },
    },
    ledger: {
      filter: "repair",
      heading: "Repair and maintenance work in the ledger",
      intro: "Recent repair and maintenance work on existing buildings, recorded in KMC's project ledger.",
      order: "recent",
    },
    faq: {
      heading: "Questions about leak detection",
      items: [
        {
          q: "Is a leak always coming from the roof?",
          a: "No. Facades, window frames, plumbing, the ground and condensation all produce stains that look alike. Repairing the roof when the cause is a pipe solves nothing, which is why the source comes first.",
        },
        {
          q: "Do you have to break tiles to find a leak?",
          a: "Often not. Thermal imaging and targeted flood tests usually narrow down the source. Sometimes a small opening is needed to confirm it before the repair.",
        },
        {
          q: "Is damp a waterproofing problem or a plumbing problem?",
          a: "If it appears only with rain, it is usually the roof or the facade. If it is there all year, or near bathrooms and kitchens, plumbing or condensation are more likely. Testing settles it.",
        },
        {
          q: "Why does the leak only show in winter?",
          a: "Rain is one reason: wind-driven rain reaches facades and joints that stay dry the rest of the year. Condensation is the other: cold walls in a warm, humid home collect water that looks like a leak.",
        },
        {
          q: "Does thermal imaging find every leak?",
          a: "It helps a great deal, but it shows temperature differences, not water itself. We confirm what it suggests with water tests before recommending a repair.",
        },
      ],
    },
    cta: {
      heading: "A stain you can't explain?",
      text: "Send us a photo and tell us when it appears. We'll arrange an inspection and tell you where the water is coming from.",
      whatsapp: "Hello KMC, I'd like a leak investigation.",
    },
    related: [
      { label: "Roof waterproofing", to: "/roof-waterproofing" },
      { label: "Basement waterproofing", to: "/basement-waterproofing" },
      { label: "All services", to: "/services" },
    ],
  },

  // ─────────────────────────── Arabic ───────────────────────────
  "/ar/roof-waterproofing": {
    lang: "ar",
    serviceType: "Roof waterproofing",
    eyebrow: "عزل الأسطح والتراسات · لبنان",
    title: "عزل الأسطح يبدأ",
    accent: "من التفاصيل.",
    intro: [
      "لا يبدأ تسرّب المياه في معظم الأسطح من وسطها، بل من تفاصيلها: حول المزاريب، وعند أسفل جدران السطح، وتحت قواعد خزّانات المياه وألواح الطاقة الشمسية، وعند أطراف الترقيعات القديمة.",
      "لذلك نبدأ بالكشف على السطح وتحديد نقاط دخول المياه، ثم نختار نظام العزل الأنسب له، ونشرف على التنفيذ، ونُجري اختبار الغمر قبل التسليم.",
    ],
    signs: {
      heading: "متى ينبغي فحص السطح؟",
      items: [
        { title: "بقع بعد الأمطار الأولى", text: "رطوبة أو طلاء متقشّر في سقف الطابق الأخير، تتّسع مع كلّ عاصفة." },
        { title: "عزل قديم متهالك", text: "غشاء عازل منتفخ أو متشقّق، أو حوافّ منفصلة، أو طبقة جفّت وتشقّقت تحت أشعّة الشمس." },
        { title: "مياه راكدة", text: "برك تبقى على السطح بعد يومين من المطر، ما يدلّ على خلل في الميول أو في تصريف المزاريب." },
        { title: "تشقّقات حول التفاصيل", text: "فجوات حول المزاريب والأنابيب وجدران السطح، وتحت قواعد الخزّانات وألواح الطاقة الشمسية." },
        { title: "ترقيع لا يدوم", text: "ترقيع كلّ شتاء، وعودة النشّ كلّ شتاء: دليل على أنّ السبب الحقيقي لم يُحدَّد بعد." },
      ],
    },
    process: {
      heading: "مراحل عزل السطح",
      steps: [
        { title: "الكشف", text: "نعاين السطح ونفحص المزاريب والتفاصيل، ونتفقّد السقف من الداخل. وإذا لم يتّضح مصدر التسرّب، نحدّده باختبار الغمر أو بالتصوير الحراري." },
        { title: "المواصفات", text: "نختار النظام وفق طبيعة السطح: هل هو معرّض للشمس، أم مخصّص للاستخدام والمشي، أم تعلوه خزّانات ومعدّات، أم حديقة. ولأنّنا لا نمثّل أيّ شركة مواد، يأتي الاختيار وفق حاجة السطح لا وفق العلامة التجارية." },
        { title: "التحضير", text: "نزيل الطبقات التالفة، ونصلح الطبقة الأساسية والميول، ثم ننظّف السطح ونهيّئه. فمعظم أعطال العزل التي نعاينها تعود إلى سوء التحضير." },
        { title: "التنفيذ", text: "نبدأ بالتفاصيل: المزاريب والزوايا والفواصل والأنابيب البارزة من السطح، ثم نستكمل بقيّة المساحة، والعمل كلّه بإشراف مباشر في الموقع." },
        { title: "اختبار الغمر", text: "قبل تركيب البلاط أو طبقة الحماية، نغمر السطح بالمياه ونراقب السقف من الداخل." },
        { title: "المتابعة", text: "زيارات دورية تكشف الأضرار والمزاريب المسدودة ومواد الختم المتآكلة قبل أن تتحوّل إلى تسرّب." },
      ],
    },
    systems: {
      heading: "الأنظمة التي نعتمدها",
      intro: "لا يوجد نظام واحد يصلح لكلّ الأسطح؛ فلكلّ نظام استخداماته.",
      items: [
        { title: "الأغشية البيتومينية", text: "لفائف تُلصق بالحرارة، ولها سجلّ طويل في الاستخدام. تناسب الأسطح الكبيرة التي سيُركَّب فوقها بلاط أو طبقة حماية." },
        { title: "العزل السائل", text: "طبقة متّصلة بلا فواصل، تناسب الأسطح الكثيرة التفاصيل، وهو النظام المسجّل على معظم الأسطح في سجلّ مشاريعنا." },
        { title: "أغشية PVC وTPO", text: "أغشية خفيفة مقاومة لأشعّة الشمس، تناسب الأسطح الواسعة وحدائق الأسطح." },
        { title: "الأغشية ذاتية اللصق", text: "تُركَّب على البارد من دون لهب، للمواقع التي يُمنع فيها استخدام النار." },
      ],
    },
    ledger: {
      filter: "roof",
      heading: "أسطح من سجلّ مشاريعنا",
      intro: "جميع المشاريع أدناه مسجّلة في سجلّ مشاريع KMC، مرتّبةً من الأكبر مساحةً.",
      order: "area",
    },
    faq: {
      heading: "أسئلة شائعة حول عزل الأسطح",
      items: [
        {
          q: "كم تبلغ كلفة عزل السطح في لبنان؟",
          a: "تختلف الكلفة بحسب مساحة السطح، وما إذا كان العزل القديم سيُزال أو يُبقى عليه، وعدد التفاصيل من مزاريب وخزّانات وقواعد ألواح شمسية وجدران، ونوع النظام المناسب. أيّ سعر للمتر المربّع قبل معاينة السطح يبقى تقديرياً، لذلك نقدّم التسعير بعد الكشف.",
        },
        {
          q: "ما أفضل نظام لعزل الأسطح في لبنان؟",
          a: "لا يوجد نظام واحد هو الأفضل في كلّ الحالات. فالسطح المغطّى بالبلاط يختلف عن السطح المكشوف، والتراس المخصّص للمشي يختلف عن سطح تكثر فيه الخزّانات والأنابيب. الأفضل هو النظام الذي يُختار لسطحك تحديداً، ويُركَّب على سطح أُحسن تحضيره.",
        },
        {
          q: "ما الوقت الأنسب لعزل السطح؟",
          a: "الأشهر الجافّة، من أواخر الربيع حتى مطلع الخريف، لأنّ معظم الأنظمة تحتاج إلى سطح جافّ لتلتصق جيداً. وإذا ظهر التسرّب في منتصف الشتاء، يمكن إجراء إصلاح مؤقّت إلى أن يسمح الطقس بتنفيذ العمل كاملاً.",
        },
        {
          q: "ما هو اختبار الغمر؟",
          a: "بعد الانتهاء من العزل، نسدّ المزاريب ونغمر السطح بالمياه لمدّة تتراوح عادةً بين 24 و48 ساعة، ونراقب السقف من الداخل. فإذا لم تظهر أيّ قطرة، ننتقل إلى طبقة الحماية أو البلاط.",
        },
        {
          q: "هل يمكن تركيب العزل الجديد فوق القديم؟",
          a: "أحياناً، إذا كان العزل القديم سليماً وملتصقاً وجافّاً. لكنّه في معظم الحالات يجب أن يُزال، والكشف هو ما يحسم ذلك، لأنّ العزل الجديد فوق طبقة تالفة يحبس المياه تحته.",
        },
        {
          q: "ماذا يجب أن تتضمّن كفالة عزل السطح؟",
          a: "اطلبها مكتوبة، على أن تحدّد اسم النظام والمساحة والمدّة وما تشمله بدقّة. فالكفالة التي تُغفل هذه التفاصيل يصعب الاعتماد عليها.",
        },
      ],
    },
    cta: {
      heading: "هل يتسرّب الماء من سطحك الآن، أم تستعدّ للشتاء المقبل؟",
      text: "أخبرنا بما تلاحظه وأين. نرتّب موعداً للكشف، ونشرح لك السبب قبل أن نقترح أيّ إصلاح.",
      whatsapp: "مرحباً، أودّ حجز كشف على تسرّب في السطح.",
    },
    related: [
      { label: "معالجة النشّ والرطوبة", to: "/ar/damp-treatment" },
      { label: "كشف تسرّب المياه", to: "/ar/leak-detection" },
      { label: "تواصل معنا", to: "/ar/contact" },
    ],
  },

  "/ar/damp-treatment": {
    lang: "ar",
    serviceType: "Damp treatment",
    eyebrow: "معالجة النشّ والرطوبة · لبنان",
    title: "نحدّد مصدر النشّ",
    accent: "قبل أن نعالجه.",
    intro: [
      "لا يظهر النشّ دائماً في موضع المشكلة. فالمياه تتسرّب عبر الخرسانة والفواصل وحول الأنابيب قبل أن تظهر بقعةً على الجدار أو السقف. لهذا يُخفي الطلاء والترقيع المشكلة بضعة أشهر، ثم تعود.",
      "نبدأ بتحديد السبب، ثم نعالجه من أساسه. وإذا تبيّن أنّ السبب تسرّب من الأنابيب أو تكاثف، لا خلل في العزل، نصارحك بذلك.",
    ],
    signs: {
      heading: "أكثر أسباب النشّ شيوعاً",
      items: [
        { title: "السطح", text: "بقع في سقف الطابق الأخير تتّسع مع الأمطار." },
        { title: "الواجهات والنوافذ", text: "رطوبة حول النوافذ أو على الجدران الخارجية، تشتدّ مع الأمطار المصحوبة بالرياح." },
        { title: "الأنابيب", text: "بقع تظهر من دون مطر، قرب الحمّامات والمطابخ أو على مسارات الأنابيب." },
        { title: "الرطوبة الصاعدة من الأرض", text: "في أسفل جدران الطابق الأرضي، وترافقها أملاح بيضاء وطلاء متقشّر." },
        { title: "التكاثف", text: "في الشتاء، على الجدران الباردة وفي الزوايا، ويرافقه عفن أسود، حتى من دون أيّ تسرّب." },
        { title: "المياه الجوفية", text: "في الطوابق السفلية والمواقف، ولا سيّما عند التقاء الجدران بالأرضية." },
      ],
    },
    process: {
      heading: "مراحل معالجة النشّ",
      steps: [
        { title: "الاستماع إليك", text: "متى يظهر النشّ؟ مع المطر، أم طوال السنة، أم في الشتاء فقط؟ توقيت ظهوره وحده يقرّبنا من المصدر." },
        { title: "الكشف", text: "نفحص موضع البقعة وكلّ ما فوقها وحولها: السطح والواجهة والأنابيب والفواصل." },
        { title: "الفحوصات", text: "تصوير حراري لرصد الرطوبة خلف الجدران، واختبار غمر لمنطقة محدّدة للتحقّق ممّا إذا كانت هي المصدر." },
        { title: "العلاج وفق السبب", text: "عزل السطح أو إصلاح تفاصيله، أو حقن الشقوق والفواصل، أو العزل البلّوري للجدران والخرسانة من الداخل، أو عزل الجدران الواقعة تحت مستوى الأرض." },
        { title: "إعادة الفحص", text: "بعد العلاج نعيد الفحص، للتأكّد من أنّ المصدر قد أُغلق فعلاً." },
      ],
    },
    ledger: {
      filter: "repair",
      heading: "أعمال إصلاح وصيانة من سجلّ مشاريعنا",
      intro: "أحدث أعمال الإصلاح والصيانة في مبانٍ قائمة، مسجّلة في سجلّ مشاريع KMC.",
      order: "recent",
    },
    faq: {
      heading: "أسئلة شائعة حول النشّ",
      items: [
        {
          q: "لماذا يعود النشّ كلّ شتاء رغم إعادة الطلاء؟",
          a: "لأنّ الطلاء يغطّي البقعة ولا يقطع طريق المياه. وما دام المصدر قائماً، ستعود الرطوبة لتظهر تحت الطلاء الجديد.",
        },
        {
          q: "هل النشّ مشكلة عزل أم مشكلة أنابيب؟",
          a: "إذا كان يظهر مع المطر فقط، فالسبب على الأرجح السطح أو الواجهة. أمّا إذا كان قائماً طوال السنة، أو قرب حمّام أو مطبخ، فالأرجح أنّه من الأنابيب أو من التكاثف. والفحص هو ما يحسم الأمر.",
        },
        {
          q: "هل يمكن معالجة النشّ من دون تكسير؟",
          a: "في حالات كثيرة، نعم: نحدّد المصدر بالتصوير الحراري واختبارات المياه، ونعالج بالحقن أو بالعزل من الداخل. وفي حالات أخرى قد يلزم فتح محدود للتحقّق قبل الإصلاح.",
        },
        {
          q: "ما هذه البقع البيضاء على الجدار؟",
          a: "هي أملاح تحملها المياه وتترسّب عند تبخّرها من الجدار، ما يعني أنّ رطوبة تعبر الجدار. ولا يزيلها المسح ولا الطلاء.",
        },
        {
          q: "هل العفن الأسود في الزوايا نشّ؟",
          a: "ليس دائماً. ففي الشتاء تتكثّف رطوبة الهواء على الجدران الباردة، فيتكوّن العفن من دون أيّ تسرّب. وعلاجه بالتهوئة والعزل الحراري لا بالعزل المائي، وسنخبرك بذلك إذا كان هو السبب.",
        },
      ],
    },
    cta: {
      heading: "بقعة لا تعرف مصدرها؟",
      text: "أرسل إلينا صورة وأخبرنا متى تظهر. نرتّب موعداً للكشف، ونحدّد لك السبب قبل أيّ علاج.",
      whatsapp: "مرحباً، لديّ مشكلة نشّ وأودّ حجز كشف.",
    },
    related: [
      { label: "كشف تسرّب المياه", to: "/ar/leak-detection" },
      { label: "عزل الأسطح", to: "/ar/roof-waterproofing" },
      { label: "تواصل معنا", to: "/ar/contact" },
    ],
  },

  "/ar/leak-detection": {
    lang: "ar",
    serviceType: "Leak detection",
    eyebrow: "كشف تسرّب المياه · لبنان",
    title: "نحدّد مصدر التسرّب",
    accent: "قبل أيّ تكسير.",
    intro: [
      "نادراً ما تقع البقعة الظاهرة في السقف تحت مصدر التسرّب مباشرة. فالمياه تنتقل فوق البلاطة وعبر الفواصل وحول الأنابيب قبل أن تظهر، ولذلك كثيراً ما يُخطئ الإصلاحُ الموضعيّ السببَ الحقيقي.",
      "نتتبّع المياه إلى مصدرها: السطح، أو الواجهة، أو الأنابيب، أو الأرض، أو التكاثف. ثم نشرح لك ما وجدناه والإصلاح المطلوب.",
    ],
    signs: {
      heading: "من أين يأتي التسرّب عادةً؟",
      items: [
        { title: "السطح", text: "بقع في سقف الطابق الأخير تظهر أو تتّسع مع المطر." },
        { title: "الواجهات والنوافذ", text: "رطوبة حول إطارات النوافذ أو على الجدران الخارجية، تزداد مع الأمطار والرياح." },
        { title: "الأنابيب", text: "بقع تظهر من دون مطر، قرب الحمّامات والمطابخ أو على مسارات الأنابيب." },
        { title: "الأرض", text: "رطوبة في أسفل جدران الطابق الأرضي والطوابق السفلية، ترافقها غالباً أملاح بيضاء." },
        { title: "التكاثف", text: "رطوبة وعفن أسود في الزوايا الباردة شتاءً، من دون أيّ تسرّب." },
      ],
    },
    process: {
      heading: "كيف نتتبّع التسرّب",
      steps: [
        { title: "تاريخ المشكلة", text: "متى تظهر البقعة؟ مع المطر، أم طوال السنة، أم في الشتاء فقط؟ الإجابة وحدها تضيّق الاحتمالات." },
        { title: "الكشف", text: "نفحص المنطقة وكلّ ما فوقها وحولها: تفاصيل السطح والواجهة والأنابيب والفواصل." },
        { title: "الفحوصات", text: "يُظهر التصوير الحراري الرطوبة الكامنة خلف الأسطح، ويؤكّد اختبار الغمر الموضعي ما إذا كانت المنطقة هي المصدر، فيما يكشف فحص الشرارة الثقوب في طبقة العزل." },
        { title: "التشخيص", text: "نشرح لك السبب والإصلاح المطلوب. وإذا تبيّن أنّ المشكلة في الأنابيب أو التكاثف لا في العزل، نصارحك بذلك." },
        { title: "الإصلاح وإعادة الفحص", text: "إن رغبت، نشرف على الإصلاح ونعيد الفحص بعده." },
      ],
    },
    note: {
      text: "هل تريد تقييماً أولياً قبل الكشف؟ تطرح عليك أداة التشخيص في صفحة الخدمات أسئلة قصيرة عمّا تلاحظه (باللغة الإنكليزية). تعطيك مؤشّراً أولياً، لكنّها لا تُغني عن الكشف.",
      link: { label: "افتح أداة التشخيص", to: "/services" },
    },
    ledger: {
      filter: "repair",
      heading: "أعمال إصلاح وصيانة من سجلّ مشاريعنا",
      intro: "أحدث أعمال الإصلاح والصيانة في مبانٍ قائمة، مسجّلة في سجلّ مشاريع KMC.",
      order: "recent",
    },
    faq: {
      heading: "أسئلة شائعة حول كشف التسرّب",
      items: [
        {
          q: "هل يأتي التسرّب دائماً من السطح؟",
          a: "لا. فالواجهات وإطارات النوافذ والأنابيب والرطوبة الأرضية والتكاثف كلّها تُحدث بقعاً متشابهة. وإصلاح السطح لا يجدي إذا كان السبب في الأنابيب، لذلك نبدأ دائماً بتحديد المصدر.",
        },
        {
          q: "هل يجب تكسير البلاط لتحديد التسرّب؟",
          a: "ليس دائماً. ففي معظم الحالات، يضيّق التصوير الحراري واختبارات الغمر الموضعية نطاق البحث. وقد يلزم أحياناً فتح محدود للتأكّد قبل الإصلاح.",
        },
        {
          q: "لماذا لا يظهر التسرّب إلا في الشتاء؟",
          a: "السبب الأوّل هو المطر، ولا سيّما المصحوب بالرياح، إذ يبلغ واجهات وفواصل تبقى جافّة بقيّة السنة. والسبب الثاني هو التكاثف: فالجدران الباردة في منزل دافئ ورطب تتجمّع عليها مياه تشبه التسرّب.",
        },
        {
          q: "هل يكشف التصوير الحراري كلّ التسرّبات؟",
          a: "يساعد كثيراً، لكنّه يُظهر فروق الحرارة لا المياه نفسها. لذلك نؤكّد نتائجه باختبارات المياه قبل اقتراح أيّ إصلاح.",
        },
        {
          q: "ما الفرق بين كشف التسرّب ومعالجة النشّ؟",
          a: "الكشف هو تحديد مصدر المياه، والمعالجة هي الإصلاح بعد معرفة السبب. يمكننا تنفيذ الكشف وحده، أو الكشف والمعالجة معاً.",
        },
      ],
    },
    cta: {
      heading: "تريد معرفة من أين تدخل المياه؟",
      text: "أرسل إلينا صورة للبقعة وأخبرنا متى تظهر. نرتّب موعداً للكشف، ونحدّد لك مصدر المياه.",
      whatsapp: "مرحباً، أودّ حجز كشف لتحديد مصدر تسرّب المياه.",
    },
    related: [
      { label: "معالجة النشّ والرطوبة", to: "/ar/damp-treatment" },
      { label: "عزل الأسطح", to: "/ar/roof-waterproofing" },
      { label: "تواصل معنا", to: "/ar/contact" },
    ],
  },
};
