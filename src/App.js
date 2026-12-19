import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const PUB = process.env.PUBLIC_URL;
const EMAIL = "santana@grind.bot";
const CV = PUB + "/Santana_Kenner_Resume.pdf";

// Grindbot (sole proprietorship). Links to grind.bot keep the referrer on purpose:
// GoatCounter counts no-referrer visits to /bills and /receipts as card QR scans.
const GB = {
  site: "https://grind.bot",
  bills: "https://grind.bot/bills",
  receipts: "https://grind.bot/receipts",
  book: "https://calendly.com/grindbotauto/free-look",
  price: "https://forms.gle/ZjTnZTuziLZmVYBm9",
  instagram: "https://www.instagram.com/grind.bot/",
  email: "hello@grind.bot",
  phone: "(929) 333-4349",
  tel: "tel:+19293334349",
  loomBills: "https://www.loom.com/share/677e0976ae814b7481e7a5b7cdd43725",
  loomReceipts: "https://www.loom.com/share/6d6964ae8e6b42ccb7252785b3fc4f9d",
};
const isGrindbot = (href) => href.startsWith(GB.site);

const Icon = {
  github: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.2 12 2.2ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.92 6h-2.95a15.7 15.7 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.92 8ZM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96ZM4.26 14a8.2 8.2 0 0 1 0-4h3.38a16.5 16.5 0 0 0 0 4H4.26Zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.99 7.99 0 0 1 5.08 16Zm2.95-8H5.08a7.99 7.99 0 0 1 4.33-3.56A15.7 15.7 0 0 0 8.03 8ZM12 19.96A14.1 14.1 0 0 1 10.09 16h3.82A14.1 14.1 0 0 1 12 19.96ZM14.34 14H9.66a14.7 14.7 0 0 1 0-4h4.68a14.7 14.7 0 0 1 0 4Zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56ZM16.36 14a16.5 16.5 0 0 0 0-4h3.38a8.2 8.2 0 0 1 0 4h-3.38Z" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.3L4 7.2V17h16V7.2l-8 5.1ZM5.3 7l6.7 4.3L18.7 7H5.3Z" />
    </svg>
  ),
};

const PROJECTS = [
  {
    id: "gb-bills",
    tag: "Grindbot · AI + QuickBooks",
    title: "Invoices → QuickBooks",
    blurb: "Supplier invoices in the inbox become QuickBooks bills. No typing.",
    body: [
      "Watches the office Gmail inbox and picks out supplier invoices; invoices from other email accounts work by forwarding.",
      "AI reads the vendor, invoice number, invoice date and amount from the PDF, whatever the layout.",
      "Creates the bill in QuickBooks Online with the PDF attached and the vendor's usual expense account, after a quick review step.",
      "Tested end to end in a QuickBooks Online sandbox on sample supplier invoices.",
    ],
    stack: ["Python", "Gmail API", "Claude API", "QuickBooks Online API"],
    links: [
      { label: "Watch demo", href: GB.loomBills },
      { label: "grind.bot/bills", href: GB.bills },
    ],
  },
  {
    id: "gb-receipts",
    tag: "Grindbot · AI vision",
    title: "Receipts → QuickBooks by Job",
    blurb: "Snap a paper receipt; the cost lands on the right job.",
    body: [
      "Reads a photo of a paper supply-house receipt, including the job name the crew writes on it, misspellings and all.",
      "Matches the note to the right QuickBooks customer and job, and records an expense or bill against it with the photo attached.",
      "Holds anything uncertain (a note that fits two jobs, a possible duplicate) for a person to approve instead of guessing.",
      "Materials cost per job shows up in QuickBooks' Profit and Loss by Customer. Tested end to end in a sandbox on sample receipts.",
    ],
    stack: ["Python", "Claude vision", "QuickBooks Online API"],
    links: [
      { label: "Watch demo", href: GB.loomReceipts },
      { label: "grind.bot/receipts", href: GB.receipts },
    ],
  },
  {
    id: "invoice",
    tag: "AI · Claude API",
    title: "Invoice Checker",
    blurb: "AI reads supplier invoices; rules decide what gets paid.",
    body: [
      "Reads supplier invoice PDFs in any layout with the Claude API, copying values exactly as printed so vendor errors get caught.",
      "Rule-based checks compare each invoice to its purchase order and delivery ticket: price, quantity ordered and delivered, math, and duplicates.",
      "On 5 sample invoices it approved 1 and held 4, catching $8,887 in overcharges, undelivered material, a math error and a duplicate payment.",
      "Files each held invoice as a Jira ticket for Purchasing, Logistics or Accounting, with no duplicates on re-runs.",
    ],
    stack: ["Python", "Claude API", "Pydantic", "Jira REST API", "Procore API"],
    links: [
      { label: "Watch demo", href: "https://www.loom.com/share/decf4c3356a6463d9bc3a10004f79ba3" },
      { label: "Code", href: "https://github.com/sskenner/invoice-checker" },
    ],
  },
  {
    id: "snreport",
    tag: "ServiceNow REST API",
    title: "ServiceNow Report Tool",
    blurb: "Exports any saved report to CSV, even after layout changes.",
    body: [
      "Exports any saved ServiceNow report to CSV through the REST API.",
      "Reads each report's columns at run time, so changing a report's layout doesn't break the export.",
      "Flattens nested fields into readable columns and pages through large reports with automatic retries.",
    ],
    stack: ["Python", "ServiceNow REST API", "Flask", "CSV"],
    links: [{ label: "Watch demo", href: "https://www.loom.com/share/db3b79f609a4496a925d5a46bcd852da" }],
  },
  {
    id: "noheat",
    tag: "Live civic data",
    title: "No Heat NYC",
    blurb: "Is your landlord required to turn the heat on right now?",
    body: [
      "A live site rebuilt every morning from four NYC Open Data datasets and the National Weather Service.",
      "Pages for thousands of buildings with heat complaints, a citywide daily chart, a daily health check, and automatic alerts.",
    ],
    stack: ["Python", "GitHub Actions", "NYC Open Data", "NWS API"],
    links: [
      { label: "Visit site", href: "https://noheatnyc.com" },
      { label: "Code", href: "https://github.com/sskenner/noheatnyc" },
    ],
  },
  {
    id: "asp",
    tag: "NYC 311 API",
    title: "Do I Move My Car?",
    blurb: "A yes-or-no answer for alternate side parking, every hour.",
    body: [
      "An hourly-updated answer on whether NYC alternate side parking is in effect today.",
      "Street-cleaning times for about 3,800 streets, a 7-day outlook, and alerts when the rules are suspended.",
    ],
    stack: ["Python", "NYC 311 API", "GitHub Actions"],
    links: [
      { label: "Visit site", href: "https://doimovemycar.com" },
      { label: "Code", href: "https://github.com/sskenner/doimovemycar" },
    ],
  },
  {
    id: "ticketbot",
    tag: "Browser automation",
    title: "ServiceNow Ticket Bot",
    blurb: "Turns a support call into a finished incident ticket.",
    body: [
      "Captures issue details from a phone, email or chat interaction and creates the ServiceNow incident automatically.",
      "Works through the browser when no API access is available, and cut support ticket click-through in half.",
    ],
    stack: ["Python", "Selenium", "Flask", "ServiceNow"],
    links: [{ label: "Watch demo", href: "https://www.loom.com/share/0979f516528f468cb21eed791fcb2f49" }],
  },
  {
    id: "igotittoo",
    tag: "Nonprofit · co-founder",
    title: "iGotITtoo.org",
    blurb: "Tech education for under-served communities, Google-funded.",
    body: [
      "Co-founded a tech education nonprofit that helps under-served communities use technology to create education and economic opportunity.",
      "Secured $250,000+ in Google grants to scale its tech education services.",
      "Manage teams of specialists and volunteers who support personal, for-profit and nonprofit clients.",
    ],
    stack: ["Program design", "Grant writing", "Team leadership"],
    links: [{ label: "Read the story", href: "https://mashable.com/archive/google-igotittoo" }],
  },
];

const EXPERIENCE = [
  {
    role: "Founder",
    org: "Grindbot",
    when: "2026 – present",
    points: [
      "Sole proprietorship registered in New York in 2026 (business certificate filed with the county clerk).",
      "Sets up AI automation for small trades contractors: supplier invoices and paper receipts go into QuickBooks with no typing, and costs land on the right job.",
    ],
    links: [
      { label: "grind.bot", href: GB.site },
      { label: "Book a free 20-min look", href: GB.book },
    ],
  },
  {
    role: "Sr. Systems Analyst · Automation Engineering, Virtual Agent Services",
    org: "NYC Health + Hospitals",
    when: "2025 – present",
    points: [
      "Real-time NICE CXone queue alerts that post each waiting call to Webex by webhook, with failsafe branching so a Webex outage can't drop a call.",
      "Python and Selenium bots that watch live call-center and ServiceNow Virtual Agent queues and alert Webex, helping cut wait times and abandoned calls.",
      "Daily ServiceNow and VCC data pipelines feeding the analytics team's Snowflake data stores, replacing 45–60 minutes of manual work a day; one export went from 10–13 minutes to 90 seconds.",
      "SLA alerts in Python and pandas that warn staff before ServiceNow tasks come due, bringing missed SLAs and late communications to zero.",
      "A morning check that confirms every report file arrived and escalates when one is missing; it has caught every missing file before anyone noticed.",
    ],
  },
  {
    role: "Systems Analyst",
    org: "NYC Health + Hospitals",
    when: "2016 – 2025",
    points: [
      "Supported 45,000+ employees and learned where workflows break by working directly with the people using them.",
      "Built a Power Automate Desktop flow that produces the daily abandoned-call report, saving 45–60 minutes of manual work every day.",
      "Automated Excel reports that run several times a day, saving 20–30 minutes a day.",
      "Built a user verification and ticket app that cut support ticket click-through in half.",
    ],
  },
  {
    role: "Contract Django developer",
    org: "Padreno Order Management System",
    when: "2018",
    points: [
      "Built and sold a work-order app for general contractors, with photo, estimate and upcharge uploads, status tracking, email alerts and admin-approved accounts.",
      "Django and PostgreSQL on Heroku with Gunicorn, AWS S3 for uploads, and Stripe subscriptions.",
    ],
  },
  {
    role: "Co-founder",
    org: "iGotITtoo.org",
    when: "ongoing",
    points: ["Secured $250,000+ in Google grants for tech education in under-served communities."],
  },
  {
    role: "Production Agent Engineering training",
    org: "Manifold, The Multiverse School",
    when: "2026 – present",
    points: ["Agentic SDLC, intro to agents, context engineering, and controlling AI spending."],
  },
];

const SKILLS = [
  ["AI and agents", "Claude API, Claude Code, Claude Duet, Google Gemini, Google Antigravity, prompt design, structured extraction from PDFs, output checks"],
  ["Automation", "Python, Selenium, RPA, ETL, Flask, Django, FastAPI, Power Automate, webhooks, REST APIs, scheduled jobs"],
  ["Systems", "ServiceNow (incl. REST API), Jira, Procore, NICE CXone, Webex, Microsoft 365, SharePoint"],
  ["Data", "pandas, SQL, PostgreSQL, Excel automation, CSV and JSON pipelines, dashboards"],
];

const STATS = [
  ["600+ hrs", "saved a year, 24/7"],
  ["$30K+", "staff time saved a year"],
  ["0", "missed SLAs"],
  ["$250K+", "in Google grants"],
];

function ExtLink({ href, className, children, ...rest }) {
  const rel = isGrindbot(href) ? "noopener" : "noopener noreferrer";
  return (
    // rel always includes noopener; noreferrer is left off only for grind.bot links (see GB above)
    // eslint-disable-next-line react/jsx-no-target-blank
    <a href={href} className={className} target="_blank" rel={rel} {...rest}>
      {children}
    </a>
  );
}

const GB_LINKS = [
  ["Website", "grind.bot", GB.site],
  ["Book", "Free 20-minute look (Calendly)", GB.book],
  ["Price", "Get a fixed price by email (no call)", GB.price],
  ["Email", GB.email, "mailto:" + GB.email],
  ["Phone", GB.phone, GB.tel],
  ["Instagram", "@grind.bot", GB.instagram],
];

function Panel({ panel, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    if (!panel) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    closeRef.current && closeRef.current.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [panel, onClose]);
  if (!panel) return null;

  let title, kicker, content;
  if (panel.type === "project") {
    const p = panel.project;
    kicker = p.tag;
    title = p.title;
    content = (
      <>
        <ul className="points">
          {p.body.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="chips">
          {p.stack.map((s) => (
            <span className="chip" key={s}>
              {s}
            </span>
          ))}
        </div>
        <div className="panel-links">
          {p.links.map((l) => (
            <ExtLink key={l.href} className="btn" href={l.href}>
              {l.label} <span aria-hidden="true">↗</span>
            </ExtLink>
          ))}
        </div>
      </>
    );
  } else if (panel.type === "grindbot") {
    kicker = "my automation business";
    title = "Grindbot";
    content = (
      <>
        <p className="lead">
          You do the job. We do the grind. Grindbot sets up AI automation for small trades contractors, so
          supplier invoices and paper receipts get into QuickBooks without anyone typing them, and every cost
          lands on the right job.
        </p>
        <ul className="points">
          <li>Supplier invoices from email become QuickBooks bills with the PDF attached.</li>
          <li>Paper supply-house receipts become expenses on the right job, with the photo attached.</li>
          <li>Start with a free 20-minute look: we find the task that eats the most time and name one fix and its price.</li>
        </ul>
        <div className="panel-links">
          <ExtLink className="btn" href={GB.loomBills}>
            Demo: invoices → QuickBooks <span aria-hidden="true">↗</span>
          </ExtLink>
          <ExtLink className="btn" href={GB.loomReceipts}>
            Demo: receipts → QuickBooks <span aria-hidden="true">↗</span>
          </ExtLink>
        </div>
        <dl className="skills">
          {GB_LINKS.map(([k, label, href]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>
                {href.startsWith("http") ? <ExtLink href={href}>{label}</ExtLink> : <a href={href}>{label}</a>}
              </dd>
            </div>
          ))}
          <div>
            <dt>Business</dt>
            <dd>
              Grindbot is a sole proprietorship owned by Santana Kenner, registered in New York in 2026 (business
              certificate filed with the county clerk).
            </dd>
          </div>
        </dl>
      </>
    );
  } else if (panel.type === "experience") {
    kicker = "where I've done it";
    title = "Experience";
    content = (
      <div className="timeline">
        {EXPERIENCE.map((x) => (
          <section key={x.role + x.org} className="job">
            <div className="job-head">
              <h3>
                {x.role} <span className="org">· {x.org}</span>
              </h3>
              <span className="when">{x.when}</span>
            </div>
            <ul className="points">
              {x.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            {x.links && (
              <div className="panel-links job-links">
                {x.links.map((l) => (
                  <ExtLink key={l.href} className="btn" href={l.href}>
                    {l.label} <span aria-hidden="true">↗</span>
                  </ExtLink>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    );
  } else {
    kicker = "how I work";
    title = "About";
    content = (
      <>
        <p className="lead">
          I build AI agents and plain, rule-based code that move information between the people doing the
          work, so every team sees the same truth in real time. AI reads the messy documents, emails and PDFs;
          rules make the decisions, so every result can be audited.
        </p>
        <p className="lead">
          Before I automate anything, I ask to see the work done once, ideally as a screen recording. Then I
          sort out what can be automated reliably, what should stay manual, and where the risks are, and build
          the smallest tool that removes the slowdown.
        </p>
        <dl className="skills">
          {SKILLS.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </>
    );
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="panel-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className="close" onClick={onClose} aria-label="Close">
          ✕
        </button>
        <div className="kicker">{"// " + kicker}</div>
        <h2 id="panel-title">{title}</h2>
        {content}
      </div>
    </div>
  );
}

export default function App() {
  // Deep link: ?panel=grindbot | experience | about opens that panel on load
  const [panel, setPanel] = useState(() => {
    const t = new URLSearchParams(window.location.search).get("panel");
    return ["grindbot", "experience", "about"].includes(t) ? { type: t } : null;
  });
  const close = () => setPanel(null);

  return (
    <div className="page">
      <div className="grid-bg" aria-hidden="true" />
      <header className="topbar">
        <div className="brand">
          santana kenner<span className="cursor">_</span>
        </div>
        <nav aria-label="Main">
          <button onClick={() => setPanel({ type: "grindbot" })}>Grindbot</button>
          <button onClick={() => setPanel({ type: "experience" })}>Experience</button>
          <button onClick={() => setPanel({ type: "about" })}>About</button>
          <a href={CV} target="_blank" rel="noopener noreferrer">
            CV ↓
          </a>
        </nav>
      </header>

      <main className="main">
        <section className="hero">
          <div className="photo" style={{ backgroundImage: `url(${PUB}/images/headshot_neon.png)` }} role="img" aria-label="Santana Kenner" />
          <div className="hero-text">
            <p className="prompt">$ whoami</p>
            <h1>
              AI agents <span className="accent">+</span> automation
              <br />
              running <span className="accent">24/7</span>
              <span className="cursor">_</span>
            </h1>
            <p className="sub">
              Automation &amp; AI Integration · Founder,{" "}
              <button className="sub-link" onClick={() => setPanel({ type: "grindbot" })}>
                Grindbot
              </button>{" "}
              · New York, NY
            </p>
            <div className="socials">
              <a href="https://github.com/sskenner" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                {Icon.github}
              </a>
              <a href="https://www.linkedin.com/in/santanakenner" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                {Icon.linkedin}
              </a>
              <ExtLink href={GB.instagram} aria-label="Grindbot on Instagram">
                {Icon.instagram}
              </ExtLink>
              <ExtLink href={GB.site} aria-label="Grindbot website, grind.bot">
                {Icon.globe}
              </ExtLink>
              <a href={"mailto:" + EMAIL} aria-label="Email">
                {Icon.mail}
              </a>
              <a className="email" href={"mailto:" + EMAIL}>
                {EMAIL}
              </a>
            </div>
          </div>
        </section>

        <section className="tiles" aria-label="Projects">
          {PROJECTS.map((p, i) => (
            <button key={p.id} className="tile" onClick={() => setPanel({ type: "project", project: p })}>
              <span className="tile-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="tile-tag">{p.tag}</span>
              <span className="tile-title">{p.title}</span>
              <span className="tile-blurb">{p.blurb}</span>
              <span className="tile-open" aria-hidden="true">
                open →
              </span>
            </button>
          ))}
        </section>

        <section className="stats" aria-label="Highlights">
          {STATS.map(([n, l]) => (
            <div className="stat" key={l}>
              <span className="stat-n">{n}</span>
              <span className="stat-l">{l}</span>
            </div>
          ))}
        </section>
      </main>

      <Panel panel={panel} onClose={close} />
    </div>
  );
}
