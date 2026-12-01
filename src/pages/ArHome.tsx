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
 * Arabic home page, written in professional Modern Standard Arabic for Arabic
 * searches, not translated from the English home page: it leads with diagnosis
 * («نحدّد مصدر النشّ») and sends visitors to the three Arabic service pages.
 * Counted nouns («مشروعاً») assume a project count between 11 and 99.
 */
const projectCount = BUNDLED_PROJECTS.length;

const hero: HeroCopy = {
  eyebrow: "عزل مائي في لبنان · منذ 1971",
  title: "نحدّد مصدر النشّ،",
  accent: "ونعالجه من جذوره.",
  intro:
    "منذ عام 1971، تتولّى شركة قاسم منصور (KMC) عزل الأسطح والطوابق السفلية ومعالجة النشّ في المباني على اختلاف أنواعها. نبدأ بالكشف وتحديد مصدر المياه، ثم نختار النظام الأنسب للمبنى، ونشرف على التنفيذ حتى نتحقّق من جفافه بالكامل.",
  primary: { label: "اطلب كشفاً", to: "/ar/contact" },
  secondary: { label: "سجلّ المشاريع (بالإنكليزية)", to: "/work" },
  stats: [
    { label: "سنة التأسيس", value: "1971" },
    { label: "مشاريع موثّقة", value: `${projectCount}` },
    { label: "م² من الأعمال الموثّقة", value: (BUNDLED_STATS.totalArea || 0).toLocaleString("en-US"), accent: true },
  ],
  captionLabel: "اختبار الغمر",
  caption: "قبل التسليم، نغمر السطح المعزول بالمياه ونراقب منسوبها، للتحقّق من سلامة العزل.",
};

const SERVICES = [
  {
    to: "/ar/roof-waterproofing",
    title: "عزل الأسطح",
    text: "للأسطح والتراسات التي يتسرّب منها الماء مع الأمطار، أو وقايةً قبل ظهور المشكلة. نختار النظام وفق طبيعة السطح، ونختبره قبل التسليم.",
  },
  {
    to: "/ar/damp-treatment",
    title: "معالجة النشّ",
    text: "للجدران والأسقف التي تظهر عليها الرطوبة أو البقع. نحدّد السبب أولاً، سواء أكان السطح أم الواجهة أم الأنابيب أم الأرض أم التكاثف، ثم نعالجه.",
  },
  {
    to: "/ar/leak-detection",
    title: "كشف تسرّب المياه",
    text: "نحدّد من أين تدخل المياه قبل أيّ تكسير أو إصلاح، بالتصوير الحراري واختبارات الغمر.",
  },
];

const WHY = [
  { title: "مهندس معماري يقود العمل", text: "من الكشف إلى المواصفات فالإشراف على التنفيذ. فالعزل عندنا جزء من تصميم المبنى، لا مجرّد مواد." },
  { title: "استقلالية عن العلامات التجارية", text: "لسنا وكلاء لأيّ شركة مواد، لذلك نختار النظام وفق حاجة المبنى لا وفق العلامة التجارية." },
  { title: "نختبر قبل التسليم", text: "نُجري اختبار الغمر قبل تركيب البلاط أو طبقة الحماية، لأنّ العزل يجب أن يُختبر، لا أن يُوعَد به فحسب." },
  { title: "سجلّ موثّق", text: `${projectCount} مشروعاً موثّقاً منذ عام 1972، تشمل مستشفيات وجامعات ومصارف ومباني حكومية ومكاتب ومنازل.` },
];

export default function ArHome() {
  const whatsapp = `${WHATSAPP_CHAT_URL}?text=${encodeURIComponent("مرحباً، أودّ حجز كشف.")}`;
  return (
    // -mt-24 cancels the header offset on <main>, so the photograph starts at the very top, as on the English home.
    <div className="overflow-hidden -mt-24">
      <HomeHero projectCount={projectCount} copy={hero} />

      <motion.section initial={enterFrom({ opacity: 0 })} animate={{ opacity: 1 }} className="bg-paper py-20 md:py-28">
        <div className="container-custom">
          <span className="eyebrow mb-6">خدماتنا</span>
          <h2 className="max-w-3xl text-4xl md:text-6xl text-ink font-bold">كيف نخدمك؟</h2>
          <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-blue-mist bg-blue-mist md:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.to} className="bg-paper">
                <Link to={s.to} className="group flex h-full flex-col p-8 transition-colors hover:bg-paper-2 md:p-10">
                  <h3 className="text-3xl text-ink font-bold group-hover:text-blue-ink">{s.title}</h3>
                  <p className="mt-4 flex-1 leading-relaxed text-ink-soft">{s.text}</p>
                  <span className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-ink">
                    اعرف المزيد
                    <ArrowRight size={16} className="rotate-180 transition-transform group-hover:-translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-ink-soft">
            هل لديك مشكلة في طابق سفلي أو موقف سيارات؟ اطّلع على صفحة{" "}
            <Link to="/basement-waterproofing" lang="en" className="font-semibold text-blue-ink underline underline-offset-4">Basement waterproofing</Link>{" "}
            (بالإنكليزية)، أو تواصل معنا مباشرةً.
          </p>
        </div>
      </motion.section>

      <section className="border-y border-blue-mist bg-paper-2 py-20 md:py-28">
        <div className="container-custom">
          <span className="eyebrow mb-6">لماذا KMC؟</span>
          <h2 className="max-w-3xl text-4xl md:text-6xl text-ink font-bold">نعالج السبب، لا البقعة.</h2>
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
          <h2 className="text-4xl md:text-6xl text-ink font-bold">معالجة النشّ تبدأ بالكشف.</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">
            أخبرنا بما تلاحظه وأين، وأرسل إلينا صورة إن أمكن. سنتواصل معك لتحديد موعد للكشف.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-sm bg-blue-deep px-9 py-5 font-semibold text-white transition-colors hover:bg-ink">
              تواصل عبر واتساب
            </a>
            <a href={`tel:${SITE.phone}`} className="rounded-sm border border-blue-soft px-9 py-5 font-semibold text-ink transition-colors hover:border-blue-ink hover:text-blue-ink">
              اتّصل: <span className="ltr">{SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
