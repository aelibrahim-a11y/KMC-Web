import { Link } from "react-router-dom";
import PolicyPage from "@/src/components/PolicyPage";
import { SITE } from "@/src/seo/site";

const mail = <a href={`mailto:${SITE.email}`} className="text-blue-ink underline underline-offset-4 hover:text-ink">{SITE.email}</a>;

export default function Privacy() {
  return (
    <PolicyPage
      eyebrow="Privacy"
      title="Privacy notice"
      intro="What this website collects about you, and what happens to the messages you send us. In short: visits are counted with Google Analytics, and the website itself keeps nothing you type."
      updated="December 2026"
      sections={[
        {
          heading: "Who we are",
          body: (
            <p>
              This website belongs to Kassem Mansour Co. (KMC), a waterproofing consultancy and contractor in
              Beirut, Lebanon. You can reach us at {mail} or {SITE.phoneDisplay}.
            </p>
          ),
        },
        {
          heading: "Analytics",
          body: (
            <>
              <p>
                The website uses Google Analytics to count visits and to see which pages and contact buttons
                people use. This helps us improve the site and see which of our campaigns bring enquiries.
              </p>
              <p>
                Google Analytics sets cookies and records information such as the pages you view, how you
                reached the site, your approximate location (country or city, not your address), and your
                device and browser type. When you tap a WhatsApp, call or email button, we record that the
                button was used, never the content of your message. Google processes this data under its own
                privacy policy.
              </p>
              <p>
                If your browser sends a &ldquo;Do Not Track&rdquo; signal, the website does not load Google
                Analytics. The website uses no advertising trackers, does not store anything you type, and
                serves its fonts and images from our own server.
              </p>
            </>
          ),
        },
        {
          heading: "Enquiry forms and the leak diagnostic tool",
          body: (
            <>
              <p>
                When you choose <strong>Send by email</strong> or <strong>Send by WhatsApp</strong>, the website
                opens your own email app or WhatsApp with your message already written. Nothing is sent until
                you send it yourself, and the website does not keep a copy.
              </p>
              <p>
                Your message then reaches us through that email or WhatsApp service, under its own privacy
                terms.
              </p>
            </>
          ),
        },
        {
          heading: "How we use your messages",
          body: (
            <p>
              We use the details you send us only to reply to you and to prepare an inspection, consultation
              or quotation. We do not sell them or share them with anyone for marketing.
            </p>
          ),
        },
        {
          heading: "Hosting",
          body: (
            <p>
              The website is hosted by Hostinger. Like any web server, it keeps technical logs of requests,
              such as IP address, browser type and the page requested, for security and to keep the site
              running.
            </p>
          ),
        },
        {
          heading: "Your choices",
          body: (
            <p>
              To see, correct or delete a message you have sent us, write to {mail}. For anything else about
              this website, see the <Link to="/legal" className="text-blue-ink underline underline-offset-4 hover:text-ink">legal notice</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
