import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { findRoute, publicPath } from "@/src/seo/routes";

const navLinksAr = [
  { name: "عزل الأسطح", path: "/ar/roof-waterproofing" },
  { name: "معالجة النشّ", path: "/ar/damp-treatment" },
  { name: "كشف التسرّب", path: "/ar/leak-detection" },
  { name: "تواصل معنا", path: "/ar/contact" },
];

const navLinksEn = [
  { name: "About", path: "/about" },
  { name: "Work", path: "/work" },
  { name: "Services", path: "/services" },
  { name: "Sectors", path: "/sectors" },
  { name: "Contact", path: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    // Read the position once on arrival too: a page reloaded part-way down
    // must not show the top-of-page header.
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isArabic = location.pathname === "/ar" || location.pathname.startsWith("/ar/");
  const navLinks = isArabic ? navLinksAr : navLinksEn;
  const homePath = isArabic ? "/ar/" : "/";

  // The same page in the other language, or that language's home page.
  const alternate = findRoute(location.pathname).alternate;
  const switchTo = alternate ? publicPath(findRoute(alternate)) : isArabic ? "/" : "/ar/";
  const switchLabel = isArabic ? "English" : "العربية";

  // Both home pages open on a dark photograph that runs up behind the header, so
  // until the visitor scrolls the logo and links switch to light-on-dark.
  const onHome = location.pathname === "/" || location.pathname === "/ar" || location.pathname === "/ar/";
  const onHero = onHome && !isScrolled;

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-blue-deep via-blue to-gold-soft z-[300] shadow-[0_1px_8px_rgba(56,128,168,0.3)] pointer-events-none"
        style={{ scaleX, transformOrigin: 'left' }}
      />
      <header
      className={cn(
        "fixed top-0 left-0 w-full z-[100] transition-all duration-500 py-6",
        isScrolled ? "bg-white/80 backdrop-blur-md py-4 border-b border-blue-mist shadow-sm" : "bg-transparent"
      )}
    >
      <div className="container-custom flex items-center justify-between">
        <Link to={homePath} className="flex items-center group">
          <img 
            src="/logo-header.webp" 
            alt="KMC | Kassem Mansour Co. waterproofing" 
            width={640}
            height={237}
            fetchPriority="high"
            className={cn(
              "transition-all duration-500 w-auto object-contain",
              isScrolled ? "h-12 md:h-16" : "h-20 md:h-28 drop-shadow-[0_2px_10px_rgba(31,42,51,0.1)]",
              onHero && "brightness-0 invert"
            )} 
          />
        </Link>

        {/* Desktop Nav. From lg up: between md and lg the links and the logo do not fit side by side. */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                isArabic ? "text-[15px] font-semibold transition-colors" : "text-xs font-bold uppercase tracking-[0.2em] transition-colors",
                onHero
                  ? "text-paper/90 hover:text-white"
                  : cn("hover:text-blue-ink", location.pathname === link.path ? "text-blue-ink" : "text-ink-soft")
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to={switchTo}
            lang={isArabic ? "en" : "ar"}
            hrefLang={isArabic ? "en" : "ar"}
            className={cn(
              "transition-colors",
              isArabic ? "text-xs font-bold uppercase tracking-[0.2em]" : "text-[15px] font-semibold",
              onHero ? "text-paper/90 hover:text-white" : "text-ink-soft hover:text-blue-ink"
            )}
          >
            {switchLabel}
          </Link>
          <Link
            to={isArabic ? "/ar/contact" : "/contact"}
            className={cn(
              "px-6 py-3 bg-blue-deep text-white rounded-sm hover:bg-ink transition-all transform active:scale-95 ms-4",
              isArabic ? "text-sm font-semibold" : "text-[10px] font-bold uppercase tracking-[0.25em]"
            )}
          >
            {isArabic ? "اطلب كشفاً" : "Enquire"}
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className={cn("lg:hidden", onHero ? "text-paper" : "text-ink")}
          aria-label={isArabic ? "افتح القائمة" : "Open menu"}
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: isArabic ? "-100%" : "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isArabic ? "-100%" : "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[200] bg-paper flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-16">
              <img src="/logo-header.webp" alt="KMC" width={640} height={237} className="h-16 w-auto" />
              <button onClick={() => setIsMobileMenuOpen(false)} aria-label={isArabic ? "أغلق القائمة" : "Close menu"} className="text-ink">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className={cn("font-display text-ink hover:text-blue transition-colors", isArabic ? "text-4xl" : "text-6xl")}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <Link
                to={switchTo}
                lang={isArabic ? "en" : "ar"}
                hrefLang={isArabic ? "en" : "ar"}
                className="text-lg font-semibold text-blue-ink"
              >
                {switchLabel}
              </Link>
            </div>
            <div className="mt-auto border-t border-blue-soft pt-8">
              <p className="text-xs uppercase tracking-widest text-ink-mute mb-4">{isArabic ? "قاسم منصور · KMC" : "Official Monograph"}</p>
              <p className="font-display italic text-blue text-2xl">{isArabic ? "منذ 1971" : "Since 1971"}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    </>
  );
}
