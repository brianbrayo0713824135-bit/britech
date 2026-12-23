import { Link } from "react-router-dom";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { PageHero, CtaBanner } from "../components/Page";
import { pageJsonLd, useMeta } from "../lib/meta";

const projects = [
  {
    name: "ISPFlow",
    type: "ISP management platform",
    description:
      "A platform direction for internet service providers, covering billing workflows and network operations in a clearer, more manageable way.",
    mark: "IF",
    tone: "violet",
    url: "https://ispflow.co.ke",
  },
  {
    name: "Mapito Plaza",
    type: "E-commerce experience",
    description:
      "An online shopping experience designed around product discovery and simple customer journeys for a busy plaza market.",
    mark: "MP",
    tone: "cyan",
    url: "https://mapitoplaza.ispflow.co.ke",
  },
  {
    name: "Custom digital builds",
    type: "Websites & business systems",
    description:
      "Purpose-built digital experiences shaped around the needs of each business, from a strong online presence to a working internal system.",
    mark: "BR",
    tone: "silver",
    url: "/contact",
  },
];

const title = "Projects & Portfolio | BRITECH Technologies";
const description =
  "Selected BRITECH Technologies projects, including ISPFlow and Mapito Plaza, showing websites, e-commerce experiences and business systems.";
const canonical = "https://britech.ispflow.co.ke/portfolio";

const jsonLd = pageJsonLd({
  "@type": "CollectionPage",
  name: "BRITECH Technologies Projects",
  url: canonical,
  description,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://britech.ispflow.co.ke/" },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: canonical },
    ],
  },
});

export default function Portfolio() {
  useMeta({ title, description, canonical, jsonLd });
  return (
    <>
      <PageHero
        kicker="SELECTED WORK"
        title="Projects in motion."
        lead="A look at platforms and digital experiences connected to BRITECH Technologies, showing the kinds of problems the work is designed to solve."
        primaryLabel="Start a project"
        primaryTo="/contact"
        secondaryLabel="About BRITECH"
        secondaryTo="/about"
      />

      <div className="page-content">
        <section className="page-section">
          <h2>Behind the Projects</h2>
          <div className="founder-card founder-card-inline">
            <div className="founder-photo-wrap">
              <div className="founder-photo-ring" />
              <img
                src="/images/brian-founder.jpg"
                alt="Brian — Founder and Technology Developer at BRITECH Technologies"
                className="founder-photo"
                loading="lazy"
              />
            </div>
            <div className="founder-copy">
              <p className="founder-tagline">Meet the Developer</p>
              <h3>Brian</h3>
              <p className="founder-role">Founder &amp; Technology Developer</p>
              <p>
                Every project showcased below is shaped with direct hands-on involvement — from planning the
                architecture and interface to building reliable digital experiences for real-world use.
              </p>
              <Link className="text-link" to="/about-brian">
                About Brian <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </section>
        <section className="page-section">
          <h2>Selected projects</h2>
          <p className="page-section-intro">
            Each project has its own purpose and story. The links below point to the relevant public sites where
            available.
          </p>
          <div className="project-grid">
            {projects.map((p, i) => (
              <a
                className={`project-card project-${p.tone}`}
                href={p.url}
                target={p.url.startsWith("http") ? "_blank" : undefined}
                rel={p.url.startsWith("http") ? "noreferrer" : undefined}
                key={p.name}
              >
                <div className="project-visual">
                  <div className="project-topline">
                    <span>PROJECT / 0{i + 1}</span>
                    <MoveUpRight size={18} />
                  </div>
                  <div className="project-mark">
                    {p.mark}
                    <i />
                  </div>
                  <div className="project-orbit" />
                  <div className="project-bottomline">
                    <span>BRITECH / DIGITAL</span>
                    <span>0{i + 1}</span>
                  </div>
                </div>
                <div className="project-info">
                  <div>
                    <span className="project-type">{p.type}</span>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                  </div>
                  <ArrowUpRight className="project-arrow" />
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="page-section">
          <h2>What the projects show</h2>
          <div className="page-columns">
            <div>
              <h3>Platforms and operations</h3>
              <p>
                ISPFlow is presented as a platform direction for internet service providers, with attention to billing
                workflows and network operations.
              </p>
            </div>
            <div>
              <h3>Shopping experiences</h3>
              <p>
                Mapito Plaza is an e-commerce experience focused on product discovery and a simple customer journey.
              </p>
            </div>
            <div>
              <h3>Built around the business</h3>
              <p>
                Custom digital builds are shaped around individual needs rather than a one-size-fits-all package.
              </p>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Your project could be next</h2>
          <div className="page-columns">
            <div>
              <h3>Tell us what you need</h3>
              <p>
                Share the goal, the audience and any constraints, and we will discuss the most practical way to build
                or improve your digital solution.
              </p>
            </div>
            <div>
              <h3>Start the conversation</h3>
              <p>
                Use the request form to prepare a WhatsApp message, or chat directly with BRITECH Technologies.
              </p>
              <Link className="text-link" to="/contact">
                Go to contact <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </div>

      <CtaBanner title="Have a project in mind?" text="Tell us what you need and we will work out the right next step together." />
    </>
  );
}