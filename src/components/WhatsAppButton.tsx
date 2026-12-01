import { motion } from "motion/react";
import { useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_CHAT_URL } from "@/src/lib/enquiry";

/**
 * Floating WhatsApp button. It sits in the bottom corner on the reading end of
 * the line: bottom-right on English pages, bottom-left on Arabic ones, so it
 * stays clear of the content that starts on the other side.
 */
export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");
  return (
    <div className="fixed bottom-6 end-6 z-50 flex flex-col items-end group">
      <motion.div
        initial={{ opacity: 0, x: isArabic ? -20 : 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="hidden md:flex mb-3 me-2 px-4 py-2 bg-white rounded-lg shadow-xl border border-blue-mist opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <span className="text-sm font-bold text-blue-ink tracking-tight">{isArabic ? "احكينا عالواتساب" : "Chat on WhatsApp"}</span>
      </motion.div>
      <motion.a
        href={WHATSAPP_CHAT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isArabic ? "احكي KMC عالواتساب" : "Chat with KMC on WhatsApp"}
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
