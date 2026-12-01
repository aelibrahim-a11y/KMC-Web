/**
 * Copy for the single-service pages, in English and Arabic.
 *
 * The Arabic pages are written for Arabic searches («عزل الأسطح», «معالجة النش»,
 * «كشف تسرّب المياه») in semi-formal Lebanese Arabic. They are not translations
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
    title: "عزل السطح بيبلّش",
    accent: "من التفاصيل الصغيرة.",
    intro: [
      "أغلب النش بالأسطح ما بيجي من نص السطح. بيجي من التفاصيل: حول المزاريب، عند أسفل حيطان السطح، تحت قواعد الخزانات وألواح الطاقة الشمسية، ومن أطراف الترقيعات القديمة.",
      "منكشف عالسطح قبل أي شي، ومنحدّد من وين عم تفوت المي. بعدها منختار نظام العزل المناسب لسطحك، منشرف عالتنفيذ، ومنعمل اختبار غمر قبل ما نسلّم.",
    ],
    signs: {
      heading: "إيمتى لازم تفحص السطح؟",
      items: [
        { title: "بقع بعد أول شتوة", text: "رطوبة أو دهان عم يتقشّر بسقف الطابق الأخير، وبتكبر مع كل عاصفة." },
        { title: "عزل قديم تعبان", text: "الممبرين منفّخ أو مشقّق، أطرافو مفتوحة، أو صار ناشف وعم يتكسّر من الشمس." },
        { title: "مي بتضلّ واقفة", text: "برك مي بعد يومين من الشتي: يعني الميول أو المزاريب مش عم تشتغل متل ما لازم." },
        { title: "شقوق حول التفاصيل", text: "فتحات حول المزاريب والقساطل وحيطان السطح، وتحت قواعد الخزانات وألواح الطاقة الشمسية." },
        { title: "ترقيعة كل شتوة", text: "كل سنة منرقّع، وكل سنة بيرجع النش: يعني السبب الحقيقي بعدو ما انعرف." },
      ],
    },
    process: {
      heading: "كيف منعزل السطح",
      steps: [
        { title: "الكشف", text: "منمشي عالسطح، منفحص المزاريب والتفاصيل، ومنشوف السقف من تحت. وإذا المصدر مش واضح، منلاقيه باختبار غمر أو بالتصوير الحراري." },
        { title: "المواصفات", text: "منختار النظام حسب وضع سطحك: مكشوف للشمس، في ناس بتمشي عليه، فيه خزانات ومعدّات، أو عليه حديقة. وما منمثّل أي شركة مواد، فالاختيار بيكون حسب السطح مش حسب الماركة." },
        { title: "التحضير", text: "منشيل الطبقات التالفة، منصلّح الطبقة التحتية والميول، ومننضّف السطح ومنحضّرو. أغلب المشاكل اللي منشوفها بتبلّش من هون." },
        { title: "التنفيذ", text: "منبلّش بالتفاصيل: المزاريب، الزوايا، الوصلات، والقساطل الطالعة من السطح، وبعدين باقي المساحة. والشغل كلّو تحت إشراف بالموقع." },
        { title: "اختبار الغمر", text: "قبل البلاط أو طبقة الحماية، منغمر السطح بالمي ومنراقب السقف من تحت." },
        { title: "المتابعة", text: "زيارات دورية بتلقط الضرر، المزاريب المسدودة والمعجون اللي فلّ، قبل ما يصيروا نش." },
      ],
    },
    systems: {
      heading: "الأنظمة اللي منستعملها",
      intro: "ما في نظام واحد بيصلح لكل الأسطح. كل نظام إلو مطرحو.",
      items: [
        { title: "الممبرين الزفتي (البيتومين)", text: "لفّات بتنلزق بالنار وإلها تاريخ طويل. مناسبة للأسطح الكبيرة اللي رح ينحطّ فوقها بلاط أو طبقة حماية." },
        { title: "العزل السائل", text: "طبقة متواصلة بلا وصلات، منيحة للأسطح المليانة تفاصيل. وهوّي النظام المسجّل على أغلب الأسطح بسجلّ مشاريعنا." },
        { title: "أغشية PVC وTPO", text: "أغشية خفيفة بتتحمّل الشمس، مناسبة للأسطح الكبيرة وحدائق الأسطح." },
        { title: "الممبرين اللاصق على البارد", text: "بيتركّب بلا نار، للمواقع اللي ممنوع فيها استعمال اللهب." },
      ],
    },
    ledger: {
      filter: "roof",
      heading: "أسطح من سجلّ مشاريعنا",
      intro: "كل المشاريع تحت مسجّلة بسجلّ مشاريع KMC. هول الأكبر مساحةً.",
      order: "area",
    },
    faq: {
      heading: "أسئلة عن عزل الأسطح",
      items: [
        {
          q: "قدّيش بيكلّف عزل السطح بلبنان؟",
          a: "بيختلف حسب مساحة السطح، وإذا العزل القديم بيضلّ أو لازم ينشال، وعدد التفاصيل (مزاريب، خزانات، قواعد طاقة شمسية، حيطان)، ونوع النظام المناسب. سعر المتر بلا ما نشوف السطح بيكون تخمين، لهيك منسعّر بعد الكشف.",
        },
        {
          q: "شو أحسن عزل للسطح بلبنان؟",
          a: "ما في نظام واحد هوّي الأحسن. السطح اللي تحت البلاط غير المكشوف، والتراس اللي الناس بتمشي عليه غير السطح المليان خزانات وقساطل. الأحسن هوّي النظام اللي انختار لسطحك، وانركّب على سطح محضّر منيح.",
        },
        {
          q: "إيمتى أحسن وقت لعزل السطح؟",
          a: "بالأشهر الناشفة، من آخر الربيع لأول الخريف، لأن أغلب الأنظمة بدها سطح ناشف لتلزق منيح. وإذا بلّش النش بنص الشتي، فينا نعمل تصليح مؤقت لحتى يسمح الطقس بالشغل الكامل.",
        },
        {
          q: "شو يعني اختبار الغمر؟",
          a: "بعد ما يخلص العزل، منسكّر المزاريب ومنغمر السطح بالمي، عادةً بين 24 و48 ساعة، ومنراقب السقف من تحت. إذا ما نزلت ولا نقطة، منكمّل بطبقة الحماية أو البلاط.",
        },
        {
          q: "فيكن تعزلو فوق العزل القديم؟",
          a: "أحياناً، إذا كان القديم بعدو لازق وناشف. بس بأغلب الحالات لازم ينشال. الكشف هوّي اللي بيقرّر، لأن العزل الجديد فوق طبقة تالفة بيحبس المي تحتو.",
        },
        {
          q: "شو لازم تتضمّن ضمانة عزل السطح؟",
          a: "اطلبها مكتوبة، وفيها اسم النظام، المساحة، المدّة، وشو بتغطّي بالضبط. الضمانة اللي ما بتذكر هالتفاصيل صعب تعتمد عليها.",
        },
      ],
    },
    cta: {
      heading: "السطح عم ينش هلّق، أو بدّك تسبق الشتوة الجاية؟",
      text: "خبّرنا شو عم تشوف ووين. منرتّب كشف، ومنشرحلك السبب قبل ما نقترح أي تصليح.",
      whatsapp: "مرحبا، بدّي كشف على نش بالسطح.",
    },
    related: [
      { label: "معالجة النش", to: "/ar/damp-treatment" },
      { label: "كشف تسرّب المياه", to: "/ar/leak-detection" },
      { label: "تواصل معنا", to: "/ar/contact" },
    ],
  },

  "/ar/damp-treatment": {
    lang: "ar",
    serviceType: "Damp treatment",
    eyebrow: "معالجة النش والرطوبة · لبنان",
    title: "منعرف من وين جايي النش،",
    accent: "قبل ما نعالجو.",
    intro: [
      "النش ما بيطلع دايماً مطرح المشكلة. المي بتمشي بالباطون وبالوصلات وحول القساطل قبل ما تبيّن بقعة عالحيط أو عالسقف. لهيك الدهان والترقيع بيخبّو المشكلة كم شهر، وبعدين بترجع.",
      "منبلّش بتحديد السبب، وبعدين منعالجو من أساسو. وإذا طلع السبب قسطل أو تكاثف ومش مشكلة عزل، منقلّك بصراحة.",
    ],
    signs: {
      heading: "أكتر أسباب النش شيوعاً",
      items: [
        { title: "من السطح", text: "بقع بسقف الطابق الأخير بتكبر مع الشتي." },
        { title: "من الواجهة والشبابيك", text: "رطوبة حول الشبابيك أو عالحيط الخارجي، خصوصاً مع الشتي والهوا." },
        { title: "من القساطل", text: "بقع بتطلع بلا شتي، حدّ الحمّامات والمطابخ أو مطرح ما بتمرق القساطل." },
        { title: "رطوبة طالعة من الأرض", text: "بأسفل حيطان الطابق الأرضي، مع أملاح بيضا ودهان عم يتقشّر." },
        { title: "التكاثف (الندى)", text: "بالشتي، عالحيطان الباردة وبالزوايا، ومعو عفن أسود، حتى لو ما في ولا تسرّب." },
        { title: "من تحت الأرض", text: "بالطوابق السفلية والمواقف، خصوصاً عند وصلة الحيط مع الأرض." },
      ],
    },
    process: {
      heading: "كيف منعالج النش",
      steps: [
        { title: "منسمع منك", text: "إيمتى بيطلع النش؟ مع الشتي، طول السنة، أو بس بالشتوية؟ التوقيت لحالو بيقرّبنا من المصدر." },
        { title: "الكشف", text: "منفحص مطرح البقعة وكل شي فوقها وحواليها: السطح، الواجهة، القساطل والوصلات." },
        { title: "الفحوصات", text: "تصوير حراري لنشوف وين في رطوبة ورا الحيط، واختبار غمر لمنطقة معيّنة لنتأكد إذا هيّي المصدر." },
        { title: "العلاج حسب السبب", text: "عزل السطح أو تصليح تفاصيلو، حقن الشقوق والوصلات، عزل كريستالي للحيطان والباطون من جوّا، أو عزل الحيطان اللي تحت الأرض." },
        { title: "إعادة الفحص", text: "بعد العلاج منرجع منفحص، لنتأكد إنو المصدر انسكّر فعلاً." },
      ],
    },
    ledger: {
      filter: "repair",
      heading: "أعمال تصليح وصيانة من سجلّ مشاريعنا",
      intro: "آخر أعمال التصليح والصيانة بأبنية قائمة، مسجّلة بسجلّ مشاريع KMC.",
      order: "recent",
    },
    faq: {
      heading: "أسئلة عن النش",
      items: [
        {
          q: "ليش بيرجع النش كل شتوة بعد ما دهنّا؟",
          a: "لأن الدهان بيغطّي البقعة بس، ما بيسكّر طريق المي. طالما المصدر موجود، الرطوبة رح ترجع وتطلع تحت الدهان الجديد.",
        },
        {
          q: "النش مشكلة عزل ولّا مشكلة قساطل؟",
          a: "إذا بيطلع بس مع الشتي، غالباً السبب السطح أو الواجهة. إذا موجود طول السنة، أو حدّ حمّام أو مطبخ، الأرجح قساطل أو تكاثف. الفحص هوّي اللي بيحسم.",
        },
        {
          q: "في حلّ للنش بلا تكسير؟",
          a: "بحالات كتير إي: منحدّد المصدر بالتصوير الحراري واختبارات المي، ومنعالج بالحقن أو بالعزل من جوّا. وبحالات تانية بيلزم فتح صغير لنتأكد قبل التصليح.",
        },
        {
          q: "شو هالبياض اللي عم يطلع عالحيط؟",
          a: "هيدي أملاح بتطلع مع المي لما تتبخّر من الحيط. يعني في رطوبة عم تمرق بالحيط، وما بتنحلّ لا بالمسح ولا بالدهان.",
        },
        {
          q: "العفن الأسود بالزوايا هوّي نش؟",
          a: "مش دايماً. بالشتي، الحيطان الباردة بتجمّع رطوبة الهوا عليها (تكاثف)، وهيدا بيعمل عفن بلا أي تسرّب. علاجو تهوئة وعزل حراري مش عزل مائي، ومنقلّك هالشي إذا كان هوّي السبب.",
        },
      ],
    },
    cta: {
      heading: "عندك بقعة ما عم تعرف من وين جايي؟",
      text: "ابعتلنا صورة وخبّرنا إيمتى بتطلع. منرتّب كشف، ومنقلّك شو السبب قبل أي علاج.",
      whatsapp: "مرحبا، عندي نش بالبيت وبدّي كشف.",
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
    title: "منلاقي التسرّب",
    accent: "قبل ما تكسّر أي شي.",
    intro: [
      "البقعة اللي عم تشوفها بالسقف نادراً ما تكون تحت التسرّب مباشرة. المي بتمشي عالبلاطة، بالوصلات وحول القساطل قبل ما تبيّن. لهيك التصليح مطرح البقعة كتير مرّات ما بيوصل للسبب.",
      "منفحص ومنلحق المي لمصدرها: السطح، الواجهة، القساطل، الأرض، أو تكاثف. منشرحلك شو لقينا، ومنقلّك شو التصليح اللي بدّو.",
    ],
    signs: {
      heading: "من وين بيكون التسرّب عادةً؟",
      items: [
        { title: "السطح", text: "بقع بسقف الطابق الأخير بتطلع أو بتكبر مع الشتي." },
        { title: "الواجهة والشبابيك", text: "رطوبة حول إطارات الشبابيك أو عالحيط الخارجي، وبتسوء مع الشتي والهوا." },
        { title: "القساطل", text: "بقع بتطلع بلا شتي، حدّ الحمّامات والمطابخ أو على طريق القساطل." },
        { title: "الأرض", text: "رطوبة بأسفل حيطان الطابق الأرضي والطوابق السفلية، وكتير مرّات معها أملاح بيضا." },
        { title: "التكاثف", text: "رطوبة وعفن أسود بالزوايا الباردة بالشتي، بلا أي تسرّب." },
      ],
    },
    process: {
      heading: "كيف منلحق التسرّب",
      steps: [
        { title: "التاريخ", text: "إيمتى بتطلع البقعة؟ مع الشتي، طول السنة، أو بس بالشتوية؟ الجواب لحالو بيضيّق الاحتمالات." },
        { title: "الكشف", text: "منفحص المنطقة وكل شي فوقها وحواليها: تفاصيل السطح، الواجهة، القساطل والوصلات." },
        { title: "الفحوصات", text: "التصوير الحراري بيبيّن وين في رطوبة ورا السطوح. اختبار الغمر لمنطقة محدّدة بيأكّد إذا هيّي المصدر، وفحص الشرارة بيلاقي الثقوب بالعزل." },
        { title: "التشخيص", text: "منشرحلك السبب والتصليح اللي بدّو. وإذا المشكلة قساطل أو تكاثف ومش عزل، منقلّك بصراحة." },
        { title: "التصليح وإعادة الفحص", text: "إذا حابب، منشرف عالتصليح ومنعيد الفحص بعدو." },
      ],
    },
    note: {
      text: "بدّك فكرة أولية قبل الكشف؟ أداة التشخيص على صفحة الخدمات بتسألك كم سؤال عن اللي عم تشوفو (بالإنكليزية). بتعطي مؤشر أوّلي، وما بتغني عن الكشف.",
      link: { label: "افتح أداة التشخيص", to: "/services" },
    },
    ledger: {
      filter: "repair",
      heading: "أعمال تصليح وصيانة من سجلّ مشاريعنا",
      intro: "آخر أعمال التصليح والصيانة بأبنية قائمة، مسجّلة بسجلّ مشاريع KMC.",
      order: "recent",
    },
    faq: {
      heading: "أسئلة عن كشف التسرّب",
      items: [
        {
          q: "التسرّب دايماً جايي من السطح؟",
          a: "لأ. الواجهات، إطارات الشبابيك، القساطل، الأرض والتكاثف، كلّن بيعملو بقع بتشبه بعضها. تصليح السطح إذا السبب قسطل ما بيحلّ شي، لهيك منبلّش بالمصدر.",
        },
        {
          q: "لازم نكسّر البلاط لنلاقي التسرّب؟",
          a: "مش دايماً. التصوير الحراري واختبارات الغمر المحدّدة بتضيّق المصدر بأغلب الحالات. أحياناً بيلزم فتح صغير لنتأكد قبل التصليح.",
        },
        {
          q: "ليش التسرّب بيبيّن بس بالشتي؟",
          a: "الشتي سبب، خصوصاً الشتي مع الهوا اللي بيوصل لواجهات ووصلات بتضلّ ناشفة باقي السنة. والسبب التاني التكاثف: الحيطان الباردة ببيت دافي ورطب بتجمّع مي بتشبه التسرّب.",
        },
        {
          q: "التصوير الحراري بيلاقي كل التسرّبات؟",
          a: "بيساعد كتير، بس بيبيّن فرق الحرارة مش المي نفسها. لهيك منأكّد اللي بيبيّنو باختبارات مي قبل ما نقترح أي تصليح.",
        },
        {
          q: "شو الفرق بين كشف التسرّب ومعالجة النش؟",
          a: "الكشف هوّي تحديد من وين جايي المي. المعالجة هيّي التصليح بعد ما نعرف السبب. فينا نعمل الكشف لحالو، أو الكشف والمعالجة سوا.",
        },
      ],
    },
    cta: {
      heading: "بدّك تعرف من وين عم تفوت المي؟",
      text: "ابعتلنا صورة للبقعة وخبّرنا إيمتى بتطلع. منرتّب كشف، ومنقلّك من وين جايي المي.",
      whatsapp: "مرحبا، بدّي كشف تسرّب مي.",
    },
    related: [
      { label: "معالجة النش", to: "/ar/damp-treatment" },
      { label: "عزل الأسطح", to: "/ar/roof-waterproofing" },
      { label: "تواصل معنا", to: "/ar/contact" },
    ],
  },
};
