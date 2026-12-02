import { Link, useLocation } from "react-router-dom";
import { SOCIAL_PROFILES } from "@/src/seo/site";

const linkCls = "text-sm text-ink-soft hover:text-blue-ink transition-colors";
const labelCls = "text-[10px] font-bold uppercase tracking-widest text-ink-mute";

/** KMC's social profiles, as plain text links (names stay in Latin script on both languages). */
function SocialLinks({ className }: { className: string }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2" lang="en">
      {SOCIAL_PROFILES.map((p) => (
        <li key={p.name}>
          <a href={p.url} target="_blank" rel="noopener noreferrer me" className={className}>
            {p.name}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  const { pathname } = useLocation();
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const romanYear = "MMXXVI";

  if (isArabic) {
    return (
      <footer className="bg-paper border-t border-blue-mist mt-32 py-24 pb-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
            <div>
              <Link to="/ar/" className="mb-8 block">
                <img src="/logo-header.webp" alt="قاسم منصور KMC" width={640} height={237} loading="lazy" decoding="async" className="h-20 w-auto" />
              </Link>
              <p className="text-ink-soft text-sm leading-relaxed max-w-xs">
                استشارات وتنفيذ في العزل المائي بإشراف مهندس معماري، في بيروت وسائر لبنان منذ عام 1971.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className={labelCls}>خدماتنا</h2>
              <Link to="/ar/roof-waterproofing" className={linkCls}>عزل الأسطح</Link>
              <Link to="/ar/damp-treatment" className={linkCls}>معالجة النشّ</Link>
              <Link to="/ar/leak-detection" className={linkCls}>كشف تسرّب المياه</Link>
              <Link to="/work" lang="en" className={linkCls}>سجلّ المشاريع (بالإنكليزية)</Link>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className={labelCls}>العنوان</h2>
              <p className="text-sm text-ink-soft leading-relaxed">بيروت، لبنان</p>
              <a href="tel:+96176717161" className={linkCls}><span className="ltr">+961 76 717 161</span></a>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className={labelCls}>تواصل معنا</h2>
              <a href="mailto:contact@kmc-lb.com" className={linkCls}><span className="ltr">contact@kmc-lb.com</span></a>
              <Link to="/ar/contact" className={linkCls}>اطلب كشفاً</Link>
              <Link to="/" lang="en" hrefLang="en" className={linkCls}>English</Link>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-blue-mist gap-4">
            <p className="text-xs text-ink-mute">© قاسم منصور KMC · بيروت · لبنان · 2026</p>
            <SocialLinks className="text-xs text-ink-mute hover:text-blue-ink transition-colors" />
            <div className="flex gap-8">
              <Link to="/legal" lang="en" className="text-xs text-ink-mute hover:text-blue-ink transition-colors">Legal</Link>
              <Link to="/privacy" lang="en" className="text-xs text-ink-mute hover:text-blue-ink transition-colors">Privacy</Link>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-paper border-t border-blue-mist mt-32 py-24 pb-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="mb-8 block">
              <img src="/logo-header.webp" alt="Kassem Mansour Co." width={640} height={237} loading="lazy" decoding="async" className="h-20 w-auto" />
            </Link>
            <p className="text-ink-soft text-sm leading-relaxed max-w-xs">
              Architect-led waterproofing consultancy and application. Setting the standard in Lebanon since 1971.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className={labelCls}>Practice</h2>
            <Link to="/about" className={linkCls}>About & Founder</Link>
            <Link to="/work" className={linkCls}>Work / Portfolio</Link>
            <Link to="/services" className={linkCls}>Services</Link>
            <Link to="/sectors" className={linkCls}>Sectors</Link>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className={labelCls}>Services</h2>
            <Link to="/roof-waterproofing" className={linkCls}>Roof waterproofing</Link>
            <Link to="/basement-waterproofing" className={linkCls}>Basement waterproofing</Link>
            <Link to="/leak-detection" className={linkCls}>Leak detection</Link>
            <Link to="/ar/" lang="ar" hrefLang="ar" className={linkCls}>العربية</Link>
          </div>

          <div className="flex flex-col gap-4 text-right md:items-end">
            <h2 className={labelCls}>Contact</h2>
            <p className="text-sm text-ink-soft leading-relaxed">Beirut, Lebanon</p>
            <a href="tel:+96176717161" className={linkCls}>+961 76 717 161</a>
            <a href="mailto:contact@kmc-lb.com" className={linkCls}>contact@kmc-lb.com</a>
            <a href="mailto:eng.kassem@kmc-lb.com" className={linkCls}>eng.kassem@kmc-lb.com</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-blue-mist gap-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-ink-mute">
            © Kassem Mansour Co. · Beirut · Lebanon · {romanYear}
          </p>
          <SocialLinks className="text-[10px] uppercase tracking-[0.2em] text-ink-mute hover:text-blue-ink transition-colors" />
          <div className="flex gap-8">
            <Link to="/legal" className="text-[10px] uppercase tracking-[0.2em] text-ink-mute hover:text-blue-ink transition-colors">Legal</Link>
            <Link to="/privacy" className="text-[10px] uppercase tracking-[0.2em] text-ink-mute hover:text-blue-ink transition-colors">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
