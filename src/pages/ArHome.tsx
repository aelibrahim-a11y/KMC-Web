import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { enterFrom } from "@/src/lib/firstLoad";
import { WHATSAPP_CHAT_URL } from "@/src/lib/enquiry";
import { SITE } from "@/src/seo/site";
import { BUNDLED_PROJECTS, BUNDLED_STATS } from "@/src/data/projects";
import HomeHero, { type HeroCopy } from "@/src/components/HomeHero";
import LandmarkWork from "@/src/components/LandmarkWork";

/**
 * Arabic home page. Written in semi-formal Lebanese Arabic for Arabic searches,
 * not translated from the English home page: it leads with diagnosis
 * («منلاقي سبب النش») and sends visitors to the three Arabic service pages.
 */
const projectCount = BUNDLED_PROJECTS.length;

const hero: HeroCopy = {
  eyebrow: "عزل مائي في لبنان · منذ 1971",
  title: "منلاقي سبب النش،",
  accent: "ومنسكّرلو الطريق.",
  intro:
    "شركة قاسم منصور (KMC) بتشتغل بعزل الأسطح والطوابق السفلية ومعالجة النش من سنة 1971. منبلّش بالكشف ومنحدّد مصدر المي، بعدين منختار النظام المناسب لبنايتك، ومنشرف عالتنفيذ لحتى نتأكد إنو كل شي ناشف.",
  primary: { label: "اطلب كشف", to: "/ar/contact" },
  secondary: { label: "سجلّ المشاريع (بالإنكليزية)", to: "/work" },
  stats: [
    { label: "سنة التأسيس", value: "1971" },
    { label: "مشروع موثّق", value: `${projectCount}` },
    { label: "م² مسجّلة بالسجلّ", value: (BUNDLED_STATS.totalArea || 0).toLocaleString("en-US"), accent: true },
  ],
  captionLabel: "اختبار الغمر",
  caption: "قبل ما نسلّم، منغمر السطح المعزول بالمي ومنراقب المنسوب، لنتأكد إنو العزل ماسك.",
};

const SERVICES = [
  {
    to: "/ar/roof-waterproofing",
    title: "عزل الأسطح",
    text: "للأسطح والتراسات اللي عم تنش مع الشتي، أو قبل ما تبلّش المشكلة. منختار النظام حسب سطحك، ومنفحصو قبل التسليم.",
  },
  {
    to: "/ar/damp-treatment",
    title: "معالجة النش",
    text: "للحيطان والسقوف اللي فيها رطوبة أو بقع. منعرف السبب أوّل: سطح، واجهة، قساطل، أرض أو تكاثف، وبعدين منعالج.",
  },
  {
    to: "/ar/leak-detection",
    title: "كشف تسرّب المياه",
    text: "منحدّد من وين عم تفوت المي قبل ما تكسّر أو تصلّح، بالتصوير الحراري واختبارات الغمر.",
  },
];

const WHY = [
  { title: "مهندس معماري بيقود الشغل", text: "من الكشف، للمواصفات، للإشراف عالتنفيذ. العزل عنّا جزء من تصميم البناية، مش مجرّد مواد." },
  { title: "ما منمثّل أي ماركة", text: "ما نحنا وكلاء لأي شركة مواد. منختار النظام حسب حاجة البناية، مش حسب الماركة." },
  { title: "منجرّب قبل ما نسلّم", text: "اختبار غمر قبل البلاط أو طبقة الحماية، لأن العزل لازم ينفحص، مش بس ينوعد." },
  { title: "سجلّ موثّق", text: `${projectCount} مشروع بين مستشفيات وجامعات ومصارف ومباني رسمية ومكاتب وبيوت، من سنة 1972.` },
];

export default function ArHome() {
  const whatsapp = `${WHATSAPP_CHAT_URL}?text=${encodeURIComponent("مرحبا، بدّي كشف عزل.")}`;
  return (
    // -mt-24 cancels the header offset on <main>, so the photograph starts at the very top, as on the English home.
    <div className="overflow-hidden -mt-24">
      <HomeHero projectCount={projectCount} copy={hero} />

      <motion.section initial={enterFrom({ opacity: 0 })} animate={{ opacity: 1 }} className="bg-paper py-20 md:py-28">
        <div className="container-custom">
          <span className="eyebrow mb-6">خدماتنا</span>
          <h2 className="max-w-3xl text-4xl md:text-6xl text-ink font-bold">شو فينا نعمللك؟</h2>
          <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-blue-mist bg-blue-mist md:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.to} className="bg-paper">
                <Link to={s.to} className="group flex h-full flex-col p-8 transition-colors hover:bg-paper-2 md:p-10">
                  <h3 className="text-3xl text-ink font-bold group-hover:text-blue-ink">{s.title}</h3>
                  <p className="mt-4 flex-1 leading-relaxed text-ink-soft">{s.text}</p>
                  <span className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-ink">
                    اعرف أكتر
                    <ArrowRight size={16} className="rotate-180 transition-transform group-hover:-translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-ink-soft">
            عندك مشكلة بطابق سفلي أو موقف سيارات؟ شوف صفحة{" "}
            <Link to="/basement-waterproofing" lang="en" className="font-semibold text-blue-ink underline underline-offset-4">Basement waterproofing</Link>{" "}
            (بالإنكليزية)، أو احكينا مباشرة.
          </p>
        </div>
      </motion.section>

      <section className="border-y border-blue-mist bg-paper-2 py-20 md:py-28">
        <div className="container-custom">
          <span className="eyebrow mb-6">ليش KMC؟</span>
          <h2 className="max-w-3xl text-4xl md:text-6xl text-ink font-bold">منشتغل عالسبب، مش عالبقعة.</h2>
          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
            {WHY.map((w) => (
              <div key={w.title} className="border-t border-blue-soft pt-6">
                <h3 className="text-2xl text-ink font-bold">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LandmarkWork lang="ar" />

      <section className="bg-paper py-24 md:py-32">
        <div className="container-custom max-w-3xl text-center">
          <h2 className="text-4xl md:text-6xl text-ink font-bold">إذا عم ينش، منبلّش بالكشف.</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">
            خبّرنا شو عم تشوف ووين، وابعتلنا صورة إذا فيك. منرجع منحكيك لنرتّب موعد.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-sm bg-blue-deep px-9 py-5 font-semibold text-white transition-colors hover:bg-ink">
              احكينا عالواتساب
            </a>
            <a href={`tel:${SITE.phone}`} className="rounded-sm border border-blue-soft px-9 py-5 font-semibold text-ink transition-colors hover:border-blue-ink hover:text-blue-ink">
              اتصل: <span className="ltr">{SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
