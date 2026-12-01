import { Link } from "react-router-dom";
import PolicyPage from "@/src/components/PolicyPage";
import { SITE } from "@/src/seo/site";

const link = "text-blue-ink underline underline-offset-4 hover:text-ink";

export default function Legal() {
  return (
    <PolicyPage
      eyebrow="Legal"
      title="Legal notice"
      intro="Who runs this website, and how to read the information on it."
      updated="December 2026"
      sections={[
        {
          heading: "Website operator",
          body: (
            <p>
              Kassem Mansour Co. (KMC), waterproofing consultancy and application, Beirut, Lebanon.
              Email <a href={`mailto:${SITE.email}`} className={link}>{SITE.email}</a>, telephone{" "}
              <a href={`tel:${SITE.phone}`} className={link}>{SITE.phoneDisplay}</a>.
            </p>
          ),
        },
        {
          heading: "Information on this website",
          body: (
            <>
              <p>
                The content of this website is general information about waterproofing and about KMC's work.
                It is not a specification or technical advice for a particular building. Every building needs
                its own inspection before a system is chosen.
              </p>
              <p>
                The leak diagnostic tool gives a first indication from your answers. It does not replace a site
                inspection.
              </p>
            </>
          ),
        },
        {
          heading: "Projects and client names",
          body: (
            <p>
              The <Link to="/work" className={link}>project ledger</Link> comes from KMC's own records. Client
              and building names identify where KMC has worked. They do not mean that those clients endorse
              this website.
            </p>
          ),
        },
        {
          heading: "Images",
          body: (
            <p>Some images on this website are illustrations and do not show a specific KMC project.</p>
          ),
        },
        {
          heading: "Trademarks",
          body: (
            <p>
              Product and brand names such as Sika, Mapei, BASF, BMI and Index belong to their owners. KMC is
              not a manufacturer's agent and chooses systems for each building on their technical merit.
            </p>
          ),
        },
        {
          heading: "Copyright",
          body: (
            <p>
              Text, drawings, the project ledger and the KMC logo are © Kassem Mansour Co. Please ask before
              reproducing them. For how we handle your data, see the{" "}
              <Link to="/privacy" className={link}>privacy notice</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
