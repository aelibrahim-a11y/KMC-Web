import { Link } from "react-router-dom";
import PolicyPage from "@/src/components/PolicyPage";
import { SITE } from "@/src/seo/site";

const mail = <a href={`mailto:${SITE.email}`} className="text-blue-ink underline underline-offset-4 hover:text-ink">{SITE.email}</a>;

export default function Privacy() {
  return (
    <PolicyPage
      eyebrow="Privacy"
      title="Privacy notice"
      intro="What this website collects about you, and what happens to the messages you send us. In short: the website itself keeps nothing you type."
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
          heading: "No cookies, analytics or trackers",
          body: (
            <p>
              The website does not set cookies, does not use analytics or advertising trackers, and does not
              store anything you type in your browser. Fonts and images are served from our own website, not
              from third parties.
            </p>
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
