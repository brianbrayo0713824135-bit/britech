import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PageHero, PageSection, IncludeList, CtaBanner } from "../components/Page";
import { pageJsonLd, useMeta } from "../lib/meta";

const title = "About Brian | Founder of BRITECH Technologies";
const description =
  "Brian is the founder of BRITECH Technologies. Learn how he approaches web design, development, software, automation and networking projects in Kenya.";
const canonical = "https://britech.ispflow.co.ke/about-brian";

const jsonLd = pageJsonLd({
  "@type": "AboutPage",
  name: "About Brian",
  url: canonical,
  description,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://britech.ispflow.co.ke/" },
      { "@type": "ListItem", position: 2, name: "About Brian", item: canonical },
    ],
  },
});

export default function AboutBrian() {
  useMeta({ title, description, canonical, jsonLd });
  return (
    <>
      <PageHero
        kicker="ABOUT THE FOUNDER"
        title="The person behind BRITECH."
        lead="Brian is the founder of BRITECH Technologies and the person you work with from the first conversation to the final handover. The approach is simple: understand the problem, build a practical solution and make sure it works."
        primaryLabel="Start a project"
        primaryTo="/contact"
        secondaryLabel="About BRITECH"
        secondaryTo="/about"
      />

      <div className="page-content">
        <div className="founder-card founder-card-inline">
          <div className="founder-photo-wrap">
            <div className="founder-photo-ring" />
            <img
              src="/images/brian-founder.jpg"
              alt="Brian — Founder and Technology Developer at BRITECH Technologies"
              className="founder-photo"
            />
          </div>
          <div className="founder-copy">
            <p className="founder-tagline">We Build. We Connect. We Innovate.</p>
            <h2>Brian</h2>
            <p className="founder-role">Founder &amp; Technology Developer</p>
            <p>
              I focus on building modern websites, e-commerce platforms, custom software, automation workflows
              and MikroTik networking solutions. Every project is shaped around real business goals with direct
              communication and attention to detail.
            </p>
          </div>
        </div>
        <PageSection
          title="Who Brian is"
          intro="BRITECH Technologies is built around a straightforward working relationship: direct communication, honest advice and work that is meant to be used every day."
        >
          <div className="page-columns">
            <div>
              <h3>Independent and practical</h3>
              <p>
                As an independent studio, BRITECH Technologies keeps the process close. Brian works with clients to
                understand their goals, explains options clearly and avoids adding complexity for its own sake. The
                focus is on solutions that are usable, maintainable and suited to the way the business actually works.
              </p>
            </div>
            <div>
              <h3>Wide technical range</h3>
              <p>
                The work covers website design and development, e-commerce, custom web applications, software
                development, business automation and integration, MikroTik networking and ISP solutions, IT support,
                and digital branding.
              </p>
              <Link className="text-link" to="/#services">
                See all services <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </PageSection>

        <PageSection
          title="How projects are approached"
          intro="Every engagement follows the same clear process, so you know what to expect at each stage."
        >
          <div className="include-grid">
            <IncludeList
              title="Understand"
              items={["Listen to the goal and the constraints", "Ask the questions that matter", "Recommend the simplest workable approach"]}
            />
            <IncludeList
              title="Plan"
              items={["Agree scope, timeline and next steps", "Set expectations early", "Keep communication clear"]}
            />
            <IncludeList
              title="Build"
              items={["Develop with attention to detail", "Test across the devices that matter", "Refine based on feedback"]}
            />
            <IncludeList
              title="Hand over"
              items={["Explain how things work", "Support after launch", "Plan sensible growth or changes"]}
            />
          </div>
        </PageSection>

        <PageSection
          title="What you can expect"
          intro="The aim is a working relationship built on clarity and follow-through."
        >
          <div className="page-columns">
            <div>
              <h3>Working style</h3>
              <ul>
                <li>Direct communication with the person doing the work</li>
                <li>Plain-language explanations of options and trade-offs</li>
                <li>A clear scope before work begins</li>
                <li>Honest advice about timing and budget</li>
              </ul>
            </div>
            <div>
              <h3>Work quality</h3>
              <ul>
                <li>Responsive, usable and accessible experiences</li>
                <li>Clean code and sensible structure where possible</li>
                <li>Attention to the details that affect usability</li>
                <li>Solutions that can evolve with your business</li>
              </ul>
            </div>
          </div>
        </PageSection>

        <PageSection title="Work connected to BRITECH" intro="Selected projects show the kind of platforms and digital experiences built under the BRITECH name.">
          <div className="page-columns">
            <div>
              <h3>ISPFlow</h3>
              <p>
                An ISP management platform direction focused on billing workflows and network operations for internet
                service providers.
              </p>
              <a className="text-link" href="https://ispflow.co.ke" target="_blank" rel="noreferrer">
                Visit ispflow.co.ke <ArrowUpRight size={15} />
              </a>
            </div>
            <div>
              <h3>Mapito Plaza</h3>
              <p>
                An e-commerce experience designed around product discovery and simple customer journeys.
              </p>
              <a className="text-link" href="https://mapitoplaza.ispflow.co.ke" target="_blank" rel="noreferrer">
                Visit mapitoplaza.ispflow.co.ke <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </PageSection>
      </div>

      <CtaBanner
        title="Ready to work together?"
        text="Share what you need and Brian will come back with a clear way to move forward."
        buttonLabel="Start a project"
        buttonTo="/contact"
      />
    </>
  );
}