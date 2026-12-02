/**
 * Sending an enquiry from the site's forms.
 *
 * The site has no backend, so a form hands the prepared message to an app the
 * visitor already uses: their email client, or WhatsApp. Both go to the
 * contact details in src/seo/site.ts.
 */
import { SITE } from "@/src/seo/site";
import { trackEnquiry } from "./analytics";

export type SendChannel = "email" | "whatsapp";

export interface EnquiryMessage {
  subject: string;
  body: string;
}

/** WhatsApp wants the number as digits only, with country code and no "+". */
const WHATSAPP_NUMBER = SITE.phone.replace(/\D/g, "");

/** Opens a plain WhatsApp chat with KMC (used by the floating button). */
export const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const emailUrl = ({ subject, body }: EnquiryMessage) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** WhatsApp has no subject line, so the subject becomes a bold first line. */
export const whatsappUrl = ({ subject, body }: EnquiryMessage) =>
  `${WHATSAPP_CHAT_URL}?text=${encodeURIComponent(`*${subject}*\n\n${body}`)}`;

/** Must be called from a click handler, or the browser may block the new tab. */
export function sendEnquiry(channel: SendChannel, message: EnquiryMessage): void {
  trackEnquiry(channel === "email" ? "email_click" : "whatsapp_click", "form");
  if (channel === "email") {
    window.location.href = emailUrl(message);
  } else {
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }
}
