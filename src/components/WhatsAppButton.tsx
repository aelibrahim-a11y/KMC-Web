import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_CHAT_URL } from "@/src/lib/enquiry";

/**
 * Floating WhatsApp button. It sits in the bottom corner on the reading end of
 * the line: bottom-right on English pages, bottom-left on Arabic ones, so it
 * stays clear of the content that starts on the other side.
 *
 * On phones the first screen is full of the hero's own text and calls to
 * action, and a fixed button there covers part of it (the stats row on the
 * home pages). So below the md breakpoint the button waits until the visitor
 * has scrolled 40% of a screen, then fades in. `invisible` also takes it out
 * of the tab order and the accessibility tree while it is hidden. Larger
 * screens always show it.
 */
export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > window.innerHeight * 0.4);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-6 end-6 z-50 flex flex-col items-end group transition-[opacity,transform,visibility] duration-300 ${
        scrolled ? "" : "max-md:invisible max-md:translate-y-3 max-md:opacity-0"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, x: isArabic ? -20 : 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="hidden md:flex mb-3 me-2 px-4 py-2 bg-white rounded-lg shadow-xl border border-blue-mist opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <span className="text-sm font-bold text-blue-ink tracking-tight">{isArabic ? "تواصل عبر واتساب" : "Chat on WhatsApp"}</span>
      </motion.div>
      <motion.a
        href={WHATSAPP_CHAT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isArabic ? "راسل KMC عبر واتساب" : "Chat with KMC on WhatsApp"}
        className="w-14 h-14 bg-blue-deep rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform active:scale-95"
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <MessageCircle size={28} />
      </motion.a>
    </div>
  );
}
