import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { enterFrom } from "@/src/lib/firstLoad";
import { sendEnquiry, type SendChannel } from "@/src/lib/enquiry";
import { SITE } from "@/src/seo/site";

/**
 * Arabic contact page. Like the English forms, nothing is sent from the site:
 * the message opens ready-written in the visitor's WhatsApp or email app.
 */
const PROBLEMS = ["نشّ في السطح أو التراس", "نشّ أو رطوبة في الجدران", "تسرّب مياه مجهول المصدر", "طابق سفلي أو موقف سيارات", "مشروع جديد أو مواصفات", "مسألة أخرى"];

const field = "w-full rounded-sm border border-blue-soft bg-white px-4 py-3 text-ink focus:border-blue-ink focus:outline-none focus:ring-2 focus:ring-blue-soft";
const label = "mb-2 block text-sm font-semibold text-ink-2";

export default function ArContact() {
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [problem, setProblem] = useState(PROBLEMS[0]);
  const [details, setDetails] = useState("");
  const [sent, setSent] = useState<SendChannel | null>(null);
  const [error, setError] = useState("");

  const send = (channel: SendChannel) => (e?: FormEvent) => {
    e?.preventDefault();
    if (!name.trim()) {
      setError("يرجى كتابة اسمك لنتمكّن من التواصل معك.");
      return;
    }
    setError("");
    const lines = [`الاسم: ${name.trim()}`];
    if (area.trim()) lines.push(`المنطقة: ${area.trim()}`);
    lines.push(`نوع المشكلة: ${problem}`);
    if (details.trim()) lines.push(`التفاصيل: ${details.trim()}`);
    lines.push("", "(مُرسَلة من صفحة التواصل على موقع KMC)");
    const body = lines.join("\n");
    sendEnquiry(channel, { subject: `طلب كشف: ${problem}`, body });
    setSent(channel);
  };

  return (
    <motion.div initial={enterFrom({ opacity: 0 })} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-paper">
      <section className="pt-20 pb-24 md:pt-24">
        <div className="container-custom grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="text-5xl xl:text-6xl text-ink font-bold">
              <span className="eyebrow mb-8 font-body leading-normal">تواصل معنا · بيروت</span>
              أخبرنا بما تلاحظه،
              <br />
              <span className="italic-accent font-medium">وسنتواصل معك.</span>
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-ink-soft">
              صِف لنا ما تلاحظه وأين، ونرتّب موعداً للكشف. تُفتح رسالتك جاهزةً في واتساب أو في بريدك الإلكتروني، ويبقى إرسالها بيدك.
            </p>
            <ul className="mt-10 space-y-4 border-t border-blue-mist pt-8 text-ink-2">
              <li>
                <span className="block text-sm text-ink-mute">واتساب أو اتصال هاتفي</span>
                <a href={`tel:${SITE.phone}`} className="text-xl font-semibold hover:text-blue-ink"><span className="ltr">{SITE.phoneDisplay}</span></a>
              </li>
              <li>
                <span className="block text-sm text-ink-mute">البريد الإلكتروني</span>
                <a href={`mailto:${SITE.email}`} className="text-xl font-semibold hover:text-blue-ink"><span className="ltr">{SITE.email}</span></a>
              </li>
              <li>
                <span className="block text-sm text-ink-mute">المكتب</span>
                <span className="text-xl font-semibold">بيروت، لبنان</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={send("whatsapp")} className="rounded-sm border border-blue-mist bg-paper-2 p-8 md:p-10" noValidate>
              <h2 className="mb-8 text-3xl text-ink font-bold">طلب كشف</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="ar-name" className={label}>الاسم</label>
                  <input id="ar-name" className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required aria-invalid={!!error} aria-describedby={error ? "ar-error" : undefined} />
                </div>
                <div>
                  <label htmlFor="ar-area" className={label}>المنطقة (اختياري)</label>
                  <input id="ar-area" className={field} value={area} onChange={(e) => setArea(e.target.value)} placeholder="مثلاً: الأشرفية، عاليه، طرابلس" />
                </div>
              </div>
              <fieldset className="mt-6">
                <legend className={label}>ما نوع المشكلة؟</legend>
                <div className="flex flex-wrap gap-3">
                  {PROBLEMS.map((p) => (
                    <label key={p} className={`cursor-pointer rounded-sm border px-4 py-2 text-sm transition-colors ${problem === p ? "border-blue-deep bg-blue-deep text-white" : "border-blue-soft bg-white text-ink-soft hover:border-blue-ink"}`}>
                      <input type="radio" name="problem" value={p} checked={problem === p} onChange={() => setProblem(p)} className="sr-only" />
                      {p}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="mt-6">
                <label htmlFor="ar-details" className={label}>ما الذي تلاحظه؟ (اختياري)</label>
                <textarea id="ar-details" rows={5} className={field} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="مثلاً: بقعة في سقف غرفة النوم تتّسع مع المطر، في الطابق الأخير من مبنى عمره 30 عاماً." />
              </div>
              {error && <p id="ar-error" role="alert" className="mt-4 font-semibold text-red-800">{error}</p>}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button type="submit" className="rounded-sm bg-blue-deep px-8 py-4 font-semibold text-white transition-colors hover:bg-ink">إرسال عبر واتساب</button>
                <button type="button" onClick={send("email")} className="rounded-sm border border-blue-soft bg-white px-8 py-4 font-semibold text-ink transition-colors hover:border-blue-ink hover:text-blue-ink">إرسال بالبريد الإلكتروني</button>
              </div>
              {sent && (
                <p role="status" className="mt-6 text-ink-soft">
                  {sent === "whatsapp" ? "فُتحت رسالتك في واتساب. أرسلها من هناك، وسنتواصل معك." : "فُتحت رسالتك في بريدك الإلكتروني. أرسلها من هناك، وسنتواصل معك."}{" "}
                  لم يُفتح شيء؟ اتّصل بنا مباشرةً على <span className="ltr">{SITE.phoneDisplay}</span>.
                </p>
              )}
              <p className="mt-8 text-sm text-ink-mute">
                لا يحتفظ الموقع بأيّ من البيانات التي تكتبها. <Link to="/privacy" lang="en" className="underline underline-offset-4 hover:text-blue-ink">Privacy</Link>
              </p>
            </form>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
