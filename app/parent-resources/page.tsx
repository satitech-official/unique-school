import type { Metadata } from "next";
import { PageHero, SiteChrome } from "../../components/SiteChrome";

export const metadata: Metadata = { title: "Parent resources" };

const resources = [
  ["Admissions and campus visits", "Send an enquiry and confirm available classes, age cut-offs, documents and appointment times with the admissions office.", "Admissions", "/admission"],
  ["Calendar, books and school documents", "Request the current academic calendar, class book list or school disclosure documents from the school office.", "Contact the school", "/contact"],
  ["Transfer certificate", "Use the existing school portal to look up a transfer certificate. Contact the office for help with your admission or roll number.", "Open transfer certificate portal", "https://uniqueschoolbetul.com/transfer_certificate.php"],
  ["School portal help", "Ask the office for login support and access to services available to your account.", "FAQs & Help", "/faq"],
] as const;

export default function ParentResourcesPage() {
  return (
    <SiteChrome>
      <PageHero eyebrow="UNIQUE SCHOOL" title="Parent resources" intro="Find admissions guidance, school documents and parent services." />
      <main className="school-details">
        <section aria-labelledby="parent-services">
          <h2 id="parent-services">Parent services</h2>
          <div className="school-details-grid">
            {resources.map(([title, description, label, href]) => (
              <article key={href}>
                <h3>{title}</h3>
                <p>{description}</p>
                <a href={href}>{label}</a>
              </article>
            ))}
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
