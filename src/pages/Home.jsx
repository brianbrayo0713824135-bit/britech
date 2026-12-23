import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  Globe2,
  Layers,
  LifeBuoy,
  MessageCircle,
  MoveUpRight,
  Network,
  Palette,
  PenTool,
  ShoppingBag,
  Sparkles,
  Wifi,
  Workflow,
} from "lucide-react";
import { HeroScene } from "../components/Hero3D";
import { Wizard, buildWhatsappUrl, WHATSAPP_DISPLAY } from "../components/Wizard";
import { pageJsonLd, useMeta } from "../lib/meta";

const services = [
  {
    icon: PenTool,
    number: "01",
    title: "Professional website design",
    text: "Clear, distinctive interface designs that present your brand, guide visitors and make the next step obvious.",
    tags: ["UI/UX", "Brand fit", "Responsive"],
    page: "/web-design",
  },
  {
    icon: Code2,
    number: "02",
    title: "Website development",
    text: "Fast, accessible websites built with clean code, sensible structure and a focus on real results.",
    tags: ["Front-end", "Performance", "SEO basics"],
    page: "/web-development",
  },
  {
    icon: ShoppingBag,
    number: "03",
    title: "E-commerce website development",
    text: "Online stores with product discovery, simple checkout and a shopping experience that converts.",
    tags: ["Product catalog", "Checkout", "Payments"],
    page: "/ecommerce-development",
  },
  {
    icon: Layers,
    number: "04",
    title: "Custom web applications",
    text: "Purpose-built platforms, dashboards and portals built around the way your business actually works.",
    tags: ["Web apps", "Dashboards", "Integrations"],
    page: "/software-development",
  },
  {
    icon: Cpu,
    number: "05",
    title: "Software development",
    text: "Practical software for repetitive processes, internal operations and the systems that keep a business moving.",
    tags: ["Business systems", "APIs", "Automation"],
    page: "/software-development",
  },
  {
    icon: Network,
    number: "06",
    title: "MikroTik configuration & networking",
    text: "Router configuration, network design and troubleshooting that make your connection reliable and understandable.",
    tags: ["MikroTik", "Network setup", "Troubleshooting"],
    page: "/networking-solutions",
  },
  {
    icon: Wifi,
    number: "07",
    title: "ISP solutions, hotspot & PPPoE",
    text: "Hotspot and PPPoE setups for ISPs and businesses, with management approaches suited to the operation.",
    tags: ["Hotspot", "PPPoE", "ISP management"],
    page: "/networking-solutions",
  },
  {
    icon: Workflow,
    number: "08",
    title: "Business automation & integrations",
    text: "Connect tools and automate repetitive work so your team spends less time on manual tasks.",
    tags: ["Workflows", "Integrations", "Forms"],
    page: "/business-automation",
  },
  {
    icon: LifeBuoy,
    number: "09",
    title: "Technical IT support",
    text: "Practical support, diagnostics, software setup and troubleshooting for people and small teams.",
    tags: ["Troubleshooting", "Setup", "Consulting"],
    page: "/it-support",
  },
  {
    icon: Palette,
    number: "10",
    title: "Digital branding & graphic design",
    text: "Consistent visual identities, brand assets and graphics that make your business feel deliberate.",
    tags: ["Brand identity", "Graphics", "Visual design"],
    page: "/branding",
  },
];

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

const steps = [
  { n: "01", t: "Discover", d: "We understand your idea, goals, audience and what success should look like." },
  { n: "02", t: "Shape", d: "We plan the experience, visual direction and the right technical approach." },
  { n: "03", t: "Build", d: "We develop, test and refine the solution across the devices that matter." },
  { n: "04", t: "Launch", d: "We help you go live, hand over clearly and plan what comes next." },
];

const homeTitle =
  "BRITECH Technologies | Web Design, Software & Networking Solutions in Kenya";
const homeDescription =
  "BRITECH Technologies builds professional websites, e-commerce platforms, custom software, business automation and MikroTik networking solutions in Kenya.";
const homeCanonical = "https://britech.ispflow.co.ke/";

const homeJsonLd = pageJsonLd({
  "@type": "Service",
  name: "BRITECH Technologies",
  serviceType: "Technology studio",
  provider: { "@type": "Organization", name: "BRITECH Technologies" },
  areaServed: { "@type": "Country", name: "Kenya" },
  url: homeCanonical,
  description: homeDescription,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: homeCanonical },
    ],
  },
});

export default function Home() {
  useMeta({
    title: homeTitle,
    description: homeDescription,
    canonical: homeCanonical,
    jsonLd: homeJsonLd,
  });

  return (
    <>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pulse" /> INDEPENDENT TECHNOLOGY STUDIO <span className="eyebrow-line" />
          </div>
          <h1>
            We build what
            <br />
            moves you <span className="gradient-text">forward.</span>
          </h1>
          <p className="hero-lead">
            Immersive websites, intelligent software and connected technology — engineered with motion, detail and
            purpose to move your ideas forward.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/contact">
              Request a service <ArrowUpRight size={17} />
            </Link>
            <Link className="button button-quiet" to="/portfolio">
              See selected work <ArrowRight size={16} />
            </Link>
          </div>
          <div className="hero-proof">
            <div className="proof-icon">
              <Sparkles size={17} />
            </div>
            <span>
              <strong>Built around your goals.</strong>
              <br />
              Designed with care. Made to work.
            </span>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-label art-label-top">
            <span>BR / 001</span>
            <span>CREATIVE TECHNOLOGY</span>
          </div>
          <HeroScene />
          <div className="art-label art-label-bottom">
            <span className="tiny-dot" /> IDEAS INTO REALITY <span>EST. BY BRIAN</span>
          </div>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
        </div>
        <div className="hero-foot">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
        </div>
      </section>

      <section className="intro section" id="about">
        <div className="section-kicker">01 / A LITTLE ABOUT US</div>
        <div className="intro-grid">
          <h2>
            Technology should make life <span className="muted">simpler, smarter and more connected.</span>
          </h2>
          <div className="intro-body">
            <p>
              I'm Brian, the person behind BRITECH Technologies. I bring together creative thinking and practical
              technical skills to build digital solutions that solve real problems.
            </p>
            <p>
              Whether you need a strong online presence, a custom platform, a better-connected network or help making
              technology work for your business, let's make it happen.
            </p>
            <Link className="text-link" to="/about">
              Tell me more about BRITECH <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="stat-strip">
          <div>
            <strong>01</strong>
            <span>One point of contact</span>
          </div>
          <div>
            <strong>
              05<span>+</span>
            </strong>
            <span>Areas of expertise</span>
          </div>
          <div>
            <strong>∞</strong>
            <span>Room to create</span>
          </div>
        </div>
      </section>

      <section className="founder-section section" id="founder">
        <div className="section-kicker">MEET THE FOUNDER</div>
        <div className="founder-card">
          <div className="founder-photo-wrap">
            <div className="founder-photo-ring" />
            <img
              src="/images/brian-founder.jpg"
              alt="Brian — Founder and Technology Developer at BRITECH Technologies"
              className="founder-photo"
              loading="lazy"
            />
            <span className="founder-badge">
              <span className="pulse" /> BRITECH FOUNDER
            </span>
          </div>
          <div className="founder-copy">
            <p className="founder-tagline">We Build. We Connect. We Innovate.</p>
            <h2>
              Brian <span className="gradient-text">—</span>
            </h2>
            <p className="founder-role">Founder &amp; Technology Developer</p>
            <p>
              I build practical, forward-thinking technology spanning web design, custom software development,
              MikroTik networking and digital innovation. Every project is handled directly from first idea to
              launch so businesses get clear communication and dependable results.
            </p>
            <div className="founder-actions">
              <Link className="button button-primary" to="/about-brian">
                About Brian <ArrowUpRight size={17} />
              </Link>
              <Link className="button button-quiet" to="/portfolio">
                Explore projects <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-head">
          <div>
            <div className="section-kicker">02 / WHAT WE DO</div>
            <h2>
              Useful technology.
              <br />
              <span className="muted">Beautifully delivered.</span>
            </h2>
          </div>
          <p>
            From the first idea to the final details, get the right mix of design, development and technical know-how.
            Every service is explained in plain language, with the next step made clear.
          </p>
        </div>
        <div className="service-list">
          {services.map(({ icon: Icon, number, title, text, tags, page }) => (
            <article className="service-row" key={number}>
              <div className="service-num">{number}</div>
              <div className="service-icon">
                <Icon size={23} />
              </div>
              <div className="service-main">
                <h3>
                  <Link to={page}>{title}</Link>
                </h3>
                <p>{text}</p>
                <div className="tag-list">
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <Link className="round-arrow" to={page} aria-label={`Learn more about ${title}`}>
                <ArrowUpRight size={20} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="statement section">
        <div className="statement-grid">
          <div className="statement-art">
            <div className="statement-ring ring-a" />
            <div className="statement-ring ring-b" />
            <div className="statement-core">
              BR<span>.</span>
            </div>
            <span className="floating-code code-a">&lt;build /&gt;</span>
            <span className="floating-code code-b">0101 1101</span>
            <span className="floating-code code-c">MAKE IT WORK</span>
          </div>
          <div className="statement-copy">
            <div className="section-kicker">03 / HOW WE THINK</div>
            <h2>
              Less friction.
              <br />
              <span className="gradient-text">More possibility.</span>
            </h2>
            <p>
              Good technology isn't about adding complexity. It's about understanding the challenge, choosing the right
              tools and making the result feel effortless.
            </p>
            <div className="principle">
              <span>
                <Check size={16} />
              </span>
              <div>
                <strong>Clarity before complexity</strong>
                <small>Simple experiences with a clear purpose.</small>
              </div>
            </div>
            <div className="principle">
              <span>
                <Check size={16} />
              </span>
              <div>
                <strong>Built for real people</strong>
                <small>Responsive, accessible and practical by design.</small>
              </div>
            </div>
            <div className="principle">
              <span>
                <Check size={16} />
              </span>
              <div>
                <strong>Ready to grow</strong>
                <small>Thoughtful foundations that can evolve with you.</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-head">
          <div>
            <div className="section-kicker">04 / SELECTED WORK</div>
            <h2>
              Ideas in <span className="muted">motion.</span>
            </h2>
          </div>
          <p>
            A glimpse of platforms and digital experiences connected to Brian's work. Each project has its own purpose
            and story.
          </p>
        </div>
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

      <section className="process section" id="process">
        <div className="section-kicker">05 / THE APPROACH</div>
        <div className="process-head">
          <h2>
            From first thought
            <br />
            <span className="muted">to finished product.</span>
          </h2>
          <p>A straightforward process keeps the work focused and the communication clear.</p>
        </div>
        <div className="process-grid">
          {steps.map((x) => (
            <div className="process-item" key={x.n}>
              <span>{x.n}</span>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
              <div className="process-line" />
            </div>
          ))}
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-panel">
          <div className="contact-copy">
            <div className="section-kicker">06 / START YOUR PROJECT</div>
            <h2>
              Let's turn your
              <br />
              <span className="gradient-text">idea into reality.</span>
            </h2>
            <p>
              Use the guided request form and tell us what you need. Your project brief will be prepared and sent
              straight to BRITECH on WhatsApp.
            </p>
            <a
              className="contact-direct"
              href={buildWhatsappUrl("Hello BRITECH Technologies, I would like to discuss a project.")}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={19} /> Chat directly on WhatsApp <ArrowUpRight size={16} />
            </a>
            <div className="contact-note">
              <Globe2 size={15} /> Kenya · Available for projects beyond borders
            </div>
            <div className="contact-number">
              WHATSAPP / CALL <strong>{WHATSAPP_DISPLAY}</strong>
            </div>
            <div className="contact-orb">
              <div className="contact-orb-inner">
                BR<span>.</span>
              </div>
            </div>
          </div>
          <Wizard />
        </div>
      </section>
    </>
  );
}