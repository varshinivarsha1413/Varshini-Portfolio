const pageData = {
  about: {
    number: "About",
    title: "About",
    intro: "Product-minded Digital Creator & AI-Assisted Developer working across design, technology and product development.",
    body: ""
  },
  work: {
    number: "Selected work",
    title: "Work",
    
    body: ""
  },
  services: {
    number: "Services",
    title: "Services",
    intro: "Design, development, product, automation and brand services shaped around your goals.",
    body: ""
  },
  contact: {
    number: "Contact",
    title: "Let’s connect",
    intro: "Have an idea, project or collaboration in mind? Tell me what you’re building.",
    body: "<div class=\"contact-layout\"><p class=\"contact-note\">A good conversation is where thoughtful digital work begins.</p><div class=\"contact-options\"><a class=\"contact-option\" href=\"mailto:varshinisharma22@gmail.com\">Send an email <span>↗</span></a><a class=\"contact-option\" href=\"https://wa.me/918341151459\" target=\"_blank\" rel=\"noreferrer\">Message on WhatsApp <span>↗</span></a></div></div>"
  }
};

const app = document.getElementById("app");
const nav = document.getElementById("siteNav");
const menuToggle = document.getElementById("menuToggle");
const themeToggle = document.getElementById("themeToggle");
const cursor = document.getElementById("cursor");
const cursorRing = cursor.querySelector(".cursor-ring");
const cursorCore = cursor.querySelector(".cursor-core");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let pointerX = window.innerWidth / 2;
let pointerY = window.innerHeight / 2;
let ringX = pointerX;
let ringY = pointerY;
let stringMotion = null;
let lastGlitterAt = 0;
let petalField = null;
let homeCardsStage = null;
let homeCards = [];
let birdLandingTimes = [null, null];

const homeMarkup = `
  <section class="landing" aria-label="Varshini Sharma portfolio">
    <div class="card-stage" id="cardStage" aria-label="Explore the portfolio">
      <svg class="card-string" aria-hidden="true" focusable="false" viewBox="0 0 1000 32" preserveAspectRatio="none">
        <defs><linearGradient id="string-metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#89837b"/><stop offset=".24" stop-color="#e9e4da"/><stop offset=".52" stop-color="#a9a39a"/><stop offset=".78" stop-color="#f5f1e8"/><stop offset="1" stop-color="#88827b"/></linearGradient></defs>
        <path class="card-string-path" d="M0 12 Q500 11 1000 12" />
      </svg>
      <div class="string-birds" aria-hidden="true">
        <span class="string-bird string-bird-blue">
          <svg viewBox="0 0 76 82">
            <path class="bird-tail" d="M29 54Q21 62 18 72q8-4 15-12m5-6q8 8 9 16l-13-9"/>
            <g class="bird-wing-wrap bird-wing-wrap-left"><path class="bird-wing" d="M20 36Q5 40 8 55q2 9 14 10l8-10Z"/><path class="bird-wing-detail" d="M13 43q5 8 12 15m-14-7q6 6 13 10"/></g>
            <g class="bird-wing-wrap bird-wing-wrap-right"><path class="bird-wing" d="M56 36q15 4 12 19-2 9-14 10l-8-10Z"/><path class="bird-wing-detail" d="M63 43q-5 8-12 15m14-7q-6 6-13 10"/></g>
            <path class="bird-body" d="M23 35q1-8 7-12h16q8 5 8 15v15q-1 13-16 16Q23 66 22 53Z"/>
            <path class="bird-belly" d="M29 43q9-7 18 0 5 9 0 21-8 7-17 0-6-11-1-21Z"/>
            <path class="bird-head" d="M21 22Q21 5 38 5q17 0 17 17 0 14-17 17-17-3-17-17Z"/>
            <path class="bird-face-light" d="M27 14q3-6 10-6t11 6q-10-4-21 0Z"/>
            <ellipse class="bird-eye-white" cx="31" cy="22" rx="4.4" ry="5.6"/><ellipse class="bird-eye-white" cx="45" cy="22" rx="4.4" ry="5.6"/>
            <circle class="bird-eye-pupil" cx="31" cy="22" r="2.15"/><circle class="bird-eye-pupil" cx="45" cy="22" r="2.15"/>
            <circle class="bird-eye-glint" cx="30.3" cy="21.2" r=".75"/><circle class="bird-eye-glint" cx="44.3" cy="21.2" r=".75"/>
            <path class="bird-eye-closed" d="M26.8 23Q31 18 35.2 23M40.8 23Q45 18 49.2 23"/>
            <path class="bird-beak bird-beak-closed" d="m34 28 4 5 4-5q-4-3-8 0Z"/><path class="bird-beak-open-upper" d="M34 28q4-3 8 0l-4 4Z"/><path class="bird-mouth" d="M34.2 30.4q3.8 2.6 7.6 0l-.8 3q-3 2.2-6 0Z"/><path class="bird-beak-open-lower" d="M34.5 32q3.5 1.6 7 0l-3.5 3.2Z"/>
            <path class="bird-feet" d="M32 65v8m0-3-4 3m4-3 4 3m8-8v8m0-3-4 3m4-3 4 3"/>
            <path class="bird-feather" d="M27 47q2 5 5 7m17-7q-2 5-5 7M32 57q6 3 12 0"/>
          </svg>
          <span class="bird-greeting">Hi!</span>
        </span>
        <span class="string-bird string-bird-red">
          <svg viewBox="0 0 76 82">
            <path class="bird-tail" d="M29 54Q21 62 18 72q8-4 15-12m5-6q8 8 9 16l-13-9"/>
            <g class="bird-wing-wrap bird-wing-wrap-left"><path class="bird-wing" d="M20 36Q5 40 8 55q2 9 14 10l8-10Z"/><path class="bird-wing-detail" d="M13 43q5 8 12 15m-14-7q6 6 13 10"/></g>
            <g class="bird-wing-wrap bird-wing-wrap-right"><path class="bird-wing" d="M56 36q15 4 12 19-2 9-14 10l-8-10Z"/><path class="bird-wing-detail" d="M63 43q-5 8-12 15m14-7q-6 6-13 10"/></g>
            <path class="bird-body" d="M23 35q1-8 7-12h16q8 5 8 15v15q-1 13-16 16Q23 66 22 53Z"/><path class="bird-belly" d="M29 43q9-7 18 0 5 9 0 21-8 7-17 0-6-11-1-21Z"/>
            <path class="bird-head" d="M21 22Q21 5 38 5q17 0 17 17 0 14-17 17-17-3-17-17Z"/><path class="bird-face-light" d="M27 14q3-6 10-6t11 6q-10-4-21 0Z"/>
            <ellipse class="bird-eye-white" cx="31" cy="22" rx="4.4" ry="5.6"/><ellipse class="bird-eye-white" cx="45" cy="22" rx="4.4" ry="5.6"/>
            <circle class="bird-eye-pupil" cx="31" cy="22" r="2.15"/><circle class="bird-eye-pupil" cx="45" cy="22" r="2.15"/><circle class="bird-eye-glint" cx="30.3" cy="21.2" r=".75"/><circle class="bird-eye-glint" cx="44.3" cy="21.2" r=".75"/>
            <path class="bird-eye-closed" d="M26.8 23Q31 18 35.2 23M40.8 23Q45 18 49.2 23"/>
            <path class="bird-beak bird-beak-closed" d="m34 28 4 5 4-5q-4-3-8 0Z"/><path class="bird-beak-open-upper" d="M34 28q4-3 8 0l-4 4Z"/><path class="bird-mouth" d="M34.2 30.4q3.8 2.6 7.6 0l-.8 3q-3 2.2-6 0Z"/><path class="bird-beak-open-lower" d="M34.5 32q3.5 1.6 7 0l-3.5 3.2Z"/><path class="bird-feet" d="M32 65v8m0-3-4 3m4-3 4 3m8-8v8m0-3-4 3m4-3 4 3"/>
            <path class="bird-feather" d="M27 47q2 5 5 7m17-7q-2 5-5 7M32 57q6 3 12 0"/>
          </svg>
          <span class="bird-greeting bird-greeting-red">Hello!</span>
        </span>
        <svg class="falling-feather feather-one" viewBox="0 0 18 30"><path d="M15 2C4 5 1 14 5 25q4-8 10-23ZM5 25l7-13M7 20l-3-3m4 0-2-3m4 0-2-3"/></svg>
        <svg class="falling-feather feather-two" viewBox="0 0 18 30"><path d="M15 2C4 5 1 14 5 25q4-8 10-23ZM5 25l7-13M7 20l-3-3m4 0-2-3m4 0-2-3"/></svg>
      </div>
      <article class="hanging-card card-about" data-card="about" tabindex="0" aria-label="About card. Click to open About or turn for a quote.">
        <span class="card-wire" aria-hidden="true"></span><span class="metal-clip" aria-hidden="true"><i></i></span>
        <div class="card-inner">
          <section class="card-face card-front" aria-label="About card front">
            <div class="card-artwork artwork-about"><img class="about-portrait" src="/assets/about-portrait-artwork.png" alt="Illustrated portrait of a woman in profile, with flowing dark hair and soft pastel shapes." /></div>
            <span class="front-title">About</span><span class="front-copy">A blend of technology, design and creativity.</span>
            <svg class="about-sweep" viewBox="0 0 78 18" aria-hidden="true"><path d="M1 14C14 3 26 3 38 10s22 8 39-4" /></svg>
            <button class="flip-trigger" type="button" aria-expanded="false" aria-label="Turn About card to reveal a quote"></button>
          </section>
          <section class="card-face card-back" aria-label="About card quote">
            <blockquote class="card-quote">“Curiosity is where my best work begins.”</blockquote>
            <a class="back-link" href="/about" data-route>Meet Varshini <span>↗</span></a>
          </section>
        </div>
      </article>

      <article class="hanging-card card-work" data-card="work" tabindex="0" aria-label="Work card. Click to open Work or turn for a quote.">
        <span class="card-wire" aria-hidden="true"></span><span class="metal-clip" aria-hidden="true"><i></i></span>
        <div class="card-inner">
          <section class="card-face card-front" aria-label="Work card front">
            <div class="card-artwork artwork-work" aria-hidden="true"><div class="work-card-slideshow"><img src="/assets/work-estate.jpg" alt="" style="--slide-index:0" /><img src="/assets/work-estate-vb.jpg" alt="" style="--slide-index:1" /><img src="/assets/work-atelier.jpg" alt="" style="--slide-index:2" /><img src="/assets/work-cafe.jpg" alt="" style="--slide-index:3" /><img src="/assets/work-eira.png" alt="" style="--slide-index:4" /><img src="/assets/work-clinic.jpg" alt="" style="--slide-index:5" /><img src="/assets/work-ringomango.webp" alt="" style="--slide-index:6" /><img src="/assets/work-gramaahar-still-life.jpg" alt="" style="--slide-index:7" /></div></div>
            <span class="front-title">Work</span><span class="front-copy">Two live sites, six demos and one product in progress.</span>
            <button class="flip-trigger" type="button" aria-expanded="false" aria-label="Turn Work card to reveal a quote"></button>
          </section>
          <section class="card-face card-back" aria-label="Work card quote">
            <blockquote class="card-quote">“Every project is a chance to make an idea real.”</blockquote>
            <a class="back-link" href="/work" data-route>View selected work <span>↗</span></a>
          </section>
        </div>
      </article>

      <article class="hanging-card card-services" data-card="services" tabindex="0" aria-label="Services card. Click to open Services or turn for a quote.">
        <span class="card-wire" aria-hidden="true"></span><span class="metal-clip" aria-hidden="true"><i></i></span>
        <div class="card-inner">
          <section class="card-face card-front" aria-label="Services card front">
            <div class="card-artwork artwork-services" aria-hidden="true"><img class="card-art-image" src="/assets/services-card-woman-rose.png" alt="" loading="eager" decoding="async" /></div>
            <span class="front-title">Services</span><span class="front-copy">From first thought to finished experience.</span>
            <button class="flip-trigger" type="button" aria-expanded="false" aria-label="Turn Services card to reveal a quote"></button>
          </section>
          <section class="card-face card-back" aria-label="Services card quote">
            <blockquote class="card-quote">“Good design makes the next step feel clear.”</blockquote>
            <a class="back-link" href="/services" data-route>Explore services <span>↗</span></a>
          </section>
        </div>
      </article>

      <article class="hanging-card card-contact" data-card="contact" tabindex="0" aria-label="Contact card. Click to open Contact or turn for a quote.">
        <span class="card-wire" aria-hidden="true"></span><span class="metal-clip" aria-hidden="true"><i></i></span>
        <div class="card-inner">
          <section class="card-face card-front" aria-label="Contact card front">
            <div class="card-artwork artwork-contact" aria-hidden="true"><img class="card-art-image" src="/assets/contact-artwork-generated.png" alt="" loading="eager" decoding="async" /></div>
            <span class="front-title">Contact</span><span class="front-copy">A space to start something meaningful.</span>
            <button class="flip-trigger" type="button" aria-expanded="false" aria-label="Turn Contact card to reveal a quote"></button>
          </section>
          <section class="card-face card-back" aria-label="Contact card quote">
            <blockquote class="card-quote">“The best ideas get better when they’re shared.”</blockquote>
            <a class="back-link" href="/contact" data-route>Start a conversation <span>↗</span></a>
          </section>
        </div>
      </article>
    </div>
  </section>`;

const workProjects = [
  { title: "Real Estate", category: "Property websites · Two experiences", status: "DEMO SITES", statusClass: "demo", type: "real-estate", image: "/assets/work-estate.jpg", alt: "Two real estate website previews" },
  { title: "ATELIER", category: "Interior design", status: "DEMO SITE", statusClass: "demo", url: "https://atelier-id.vercel.app/", image: "/assets/work-atelier.jpg", alt: "Neutral-toned interior from ATELIER" },
  { title: "Noir Brew Society", category: "Specialty coffee", status: "DEMO SITE", statusClass: "demo", url: "https://cafe-dusky-xi.vercel.app/", image: "/assets/work-cafe.jpg", alt: "Coffee preparation from Noir Brew Society" },
  { title: "Eira Botanics", category: "Botanical skincare", status: "DEMO SITE", statusClass: "demo", url: "https://eira-five.vercel.app/", image: "/assets/work-eira.png", alt: "Botanical skincare still life from Eira Botanics" },
  { title: "Glow Aesthetics", category: "Aesthetic clinic", status: "DEMO SITE", statusClass: "demo", url: "https://clinic-nine-navy.vercel.app/", image: "/assets/work-clinic.jpg", alt: "Modern treatment space from Glow Aesthetics" },
  { title: "RingoMango", category: "Organic mangoes", status: "LIVE SITE", statusClass: "live", url: "https://ringomango.in/", image: "/assets/work-ringomango.webp", alt: "Fresh ripe mangoes from RingoMango" },
  { title: "Gramaahar", category: "Organic pantry", status: "LIVE SITE", statusClass: "live", url: "https://gramaahar.com/", image: "/assets/work-gramaahar-still-life.jpg", alt: "Organic pantry ingredients including grains, spices, honey, and oil" },
  { title: "Orbimove", category: "Employee transport SaaS · In progress", image: "/assets/work-orbimove.svg", alt: "Orbimove employee transport route map and fleet dashboard" }
];

function renderWorkProject(project, index, duplicate) {
  const hiddenAttrs = duplicate ? ' tabindex="-1" aria-hidden="true"' : "";
  const imageMarkup = project.type === "real-estate"
    ? '<span class="work-estate-pair" aria-hidden="true"><img src="/assets/work-estate.jpg" alt="" loading="eager" decoding="async" /><img src="/assets/work-estate-vb.jpg" alt="" loading="eager" decoding="async" /></span>'
    : '<img src="' + project.image + '" alt="' + project.alt + '" loading="eager" decoding="async" />';
  const statusMarkup = project.status ? '<span class="work-project-status work-project-status-' + project.statusClass + '">' + project.status + '</span>' : "";
  const media = '<span class="work-project-media">' + imageMarkup + statusMarkup + (project.url || project.type === "real-estate" ? "" : '<span class="work-coming-tag">Coming soon</span>') + '</span>';
  const action = project.url ? 'Visit project <b aria-hidden="true">↗</b>' : project.type === "real-estate" ? 'Compare websites <b aria-hidden="true">＋</b>' : 'Product preview <b aria-hidden="true">＋</b>';
  const details = '<span class="work-project-details"><span class="work-project-category">' + project.category + '</span><span class="work-project-title">' + project.title + '</span><span class="work-project-action">' + action + '</span></span>';
  if (project.url) {
    return '<a class="work-project" href="' + project.url + '" target="_blank" rel="noopener noreferrer"' + hiddenAttrs + ' aria-label="Open ' + project.title + ' website in a new tab">' + media + details + '</a>';
  }
  if (project.type === "real-estate") {
    return '<button class="work-project work-project-dialog" type="button" data-real-estate-details' + hiddenAttrs + ' aria-haspopup="dialog" aria-label="Compare the two real estate websites">' + media + details + '</button>';
  }
  return '<button class="work-project work-project-coming" type="button" data-orbimove-details' + hiddenAttrs + ' aria-haspopup="dialog" aria-label="Learn about Orbimove, coming soon">' + media + details + '</button>';
}

function renderWorkSequence(duplicate) {
  return '<div class="work-reel-sequence"' + (duplicate ? ' aria-hidden="true"' : '') + '>' + workProjects.map(function (project, index) {
    return renderWorkProject(project, index, duplicate);
  }).join("") + '</div>';
}

function renderWorkPage() {
  return '<section class="destination destination-work" aria-label="Selected work"><div class="work-page-layout"><aside class="work-rail work-rail-left"><a class="work-return" href="/" data-route aria-label="Return to portfolio cards"><span aria-hidden="true">←</span><span class="work-return-label">Cards</span></a><h1>Work</h1><span class="work-rail-note">Selected projects</span></aside><div class="work-reel-window" role="region" aria-label="Scrollable moving reel of selected projects" tabindex="0"><div class="work-reel-track">' + renderWorkSequence(false) + renderWorkSequence(true) + '</div></div><aside class="work-rail work-rail-right"><span class="work-scroll-hint">Scroll to browse · Hover to pause</span></aside></div><dialog class="orbimove-dialog" id="orbimoveDialog" aria-labelledby="orbimoveDialogTitle"><div class="orbimove-dialog-inner"><span class="orbimove-dialog-kicker">PRODUCT IN PROGRESS · COMING SOON</span><form method="dialog"><button class="orbimove-dialog-close" aria-label="Close Orbimove details">×</button></form><h2 id="orbimoveDialogTitle">Orbimove</h2><p class="orbimove-dialog-subtitle">Employee Transportation Management System <span>ETMS</span></p><p class="orbimove-dialog-copy">Orbimove is a SaaS product for employee transportation management, designed to help teams coordinate corporate commutes and transport operations.</p><div class="orbimove-dialog-foot"><span>SAAS PRODUCT</span><span>IN DEVELOPMENT</span></div></div></dialog><dialog class="real-estate-dialog" id="realEstateDialog" aria-labelledby="realEstateDialogTitle"><div class="real-estate-dialog-inner"><header class="real-estate-dialog-header"><span class="real-estate-dialog-kicker">REAL ESTATE · TWO LIVE EXPERIENCES</span><form method="dialog"><button class="orbimove-dialog-close" aria-label="Close real estate websites">×</button></form><h2 id="realEstateDialogTitle">Choose a property experience</h2><p>Hover to preview each direction, then select a site to open it.</p></header><div class="real-estate-dialog-grid"><a class="real-estate-choice" href="https://real-estate-olive-zeta.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Open Aureum Estates website in a new tab"><img src="/assets/work-estate.jpg" alt="Aureum Estates luxury bedroom preview" loading="eager" decoding="async"><span class="real-estate-choice-shade"></span><span class="real-estate-choice-copy"><span>01 · ESTATE COLLECTION</span><strong>Aureum Estates</strong><em>Open website <b aria-hidden="true">↗</b></em></span></a><a class="real-estate-choice" href="https://real-estate-vb.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Open Aurelia Estates website in a new tab"><img src="/assets/work-estate-vb.jpg" alt="Aurelia Estates modern residence preview" loading="eager" decoding="async"><span class="real-estate-choice-shade"></span><span class="real-estate-choice-copy"><span>02 · EDITORIAL REAL ESTATE</span><strong>Aurelia Estates</strong><em>Open website <b aria-hidden="true">↗</b></em></span></a></div></div></dialog></section>';
}

const serviceCatalog = [
  { title: "Web Design & Development", tag: "Websites that look good and work well.", copy: "Modern, responsive websites built around your business goals, audience and requirements.", items: ["Business Websites", "Landing Pages", "Portfolio Websites", "Multi-page Websites", "SaaS Websites", "Website Redesign", "Website Updates & Improvements", "Responsive Web Development", "Website Deployment & Hosting Setup"] },
  { title: "UI/UX & Interface Design", tag: "Interfaces that feel intuitive and effortless.", copy: "Thoughtful interfaces and user experiences designed to make websites and applications easy to navigate and use.", items: ["Website UI/UX Design", "App UI/UX Design", "Dashboard Design", "Wireframes & Layout Planning", "User Flow Planning", "Interface Redesign", "Interactive Prototypes", "Figma-Based Design & Prototyping", "Design Systems & Components", "Usability Improvements"] },
  { title: "AI-Assisted Development", tag: "Turning ideas into functional digital products.", copy: "Bringing designs, ideas and requirements to life through AI-powered development tools and implementation workflows.", items: ["Frontend Development", "Backend Development", "Website Implementation", "Web Application Development", "SaaS Application Development", "Changes to Existing Websites & Applications", "Feature Implementation", "Functionality Improvements", "Database Implementation", "Authentication & User Management", "API Integrations", "Bug Fixing & Troubleshooting", "Code Refinement", "Testing & Refinement"] },
  { title: "Product Ideation & Research", tag: "From rough ideas to clear product direction.", copy: "Helping businesses and founders explore, evaluate and improve their digital product ideas.", items: ["Product Ideation", "Feature Planning", "Competitor & Market Research", "Feature Analysis", "Product Improvement Suggestions", "Product Differentiation Research", "User Flow Improvements", "Product Requirement Planning", "Business & Product Analysis", "Solution Research"] },
  { title: "AI & Workflow Automation", tag: "Less manual work, smarter workflows.", copy: "AI-powered tools and automation solutions that help businesses simplify repetitive tasks and improve operational efficiency.", items: ["Workflow Automation", "Business Process Automation", "AI Assistants for Business Tasks", "AI Chatbots", "Task Automation", "Automated Data Processing", "AI Tool Integration", "Custom AI-Powered Workflows", "Business Workflow Optimisation"] },
  { title: "Graphic & Brand Design", tag: "Visuals that make your brand stand out.", copy: "Creative visual assets and design concepts that communicate your brand and connect with your audience.", items: ["Logo Design", "Social Media Posts & Creatives", "Promotional Graphics", "Posters & Marketing Materials", "Digital Banners", "Brand Visual Concepts", "Theme & Colour Conceptualisation", "Visual Ideation", "Graphic Design", "Digital Marketing Creatives"] }
];

function renderServiceArt(index) {
  const images = [
    { src: "/assets/service-web-development.png", alt: "Web designer and developer workspace with website wireframes and code on two monitors." },
    { src: "/assets/service-uiux-dashboard.png", alt: "A polished financial dashboard interface displayed on a desktop monitor." },
    { src: "/assets/service-ai-assisted-development.png", alt: "A human hand shaking hands with a white robotic hand against a deep blue background." },
    { src: "/assets/service-research.jpg", alt: "Product research materials, customer journeys, and feature planning sheets." },
    { src: "/assets/service-ai-workflow-automation.png", alt: "Hands typing on a laptop with chatbot and messaging interface graphics." },
    { src: "/assets/service-graphic-brand-design.png", alt: "A sunny graphic design workspace with a laptop, logo sketches, color swatches and stationery." }
  ];
  const image = images[index];
  return '<img class="service-art-image" src="' + image.src + '" alt="' + image.alt + '" loading="lazy" decoding="async">';
}
function renderServicesPage() {
  const items = serviceCatalog.map(function (service, index) {
    const id = "service-panel-" + (index + 1);
    const tabId = "service-tab-" + (index + 1);
    const bullets = service.items.map(function (item) { return "<li>" + item + "</li>"; }).join("");
    return '<div class="service-item" data-service-item="' + index + '"><button class="service-tab" id="' + tabId + '" type="button" role="tab" aria-selected="false" aria-expanded="false" aria-controls="' + id + '" tabindex="' + (index === 0 ? '0' : '-1') + '"><span class="service-tab-index">' + String(index + 1).padStart(2, "0") + '</span><span class="service-tab-title">' + service.title + '</span></button><div class="service-expanded" id="' + id + '" role="tabpanel" aria-labelledby="' + tabId + '" hidden><div class="service-art">' + renderServiceArt(index) + '<span class="service-art-index">' + String(index + 1).padStart(2, "0") + '</span></div><div class="service-detail"><button class="service-close" type="button" data-service-close aria-label="Close ' + service.title + ' details">×</button><span class="service-detail-kicker">' + String(index + 1).padStart(2, "0") + ' / SERVICE</span><h2>' + service.title + '</h2><p class="service-tagline">' + service.tag + '</p><p class="service-copy">' + service.copy + '</p><ul class="service-items">' + bullets + '</ul></div></div></div>';
  }).join("");
  return '<section class="services-page" aria-labelledby="servicesTitle"><header class="services-heading"><div><span class="services-eyebrow">Services</span><h1 id="servicesTitle">What I can do for you.</h1></div><p>DESIGN <i>·</i> DEVELOPMENT <i>·</i> PRODUCT <i>·</i> AUTOMATION <i>·</i> BRAND</p></header><div class="services-selector" role="tablist" aria-label="Services" aria-orientation="horizontal">' + items + '</div><footer class="services-closing"><p>Not sure what you need? Tell me about your idea and we’ll figure it out together.</p><a href="/contact" data-route>Let’s talk <span aria-hidden="true">↗</span></a></footer></section>';
}

function bindServicesPage() {
  const selector = app.querySelector(".services-selector");
  if (!selector) return;
  const tabs = Array.from(selector.querySelectorAll(".service-tab"));
  let activeIndex = -1;
  function setRovingTab(index) {
    tabs.forEach(function (tab, tabIndex) { tab.setAttribute("tabindex", tabIndex === index ? "0" : "-1"); });
  }
  function activate(index, focusTab) {
    activeIndex = index;
    selector.classList.add("has-active");
    tabs.forEach(function (tab, tabIndex) {
      const active = tabIndex === index;
      const item = tab.closest(".service-item");
      item.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.setAttribute("aria-expanded", String(active));
      tab.setAttribute("tabindex", active ? "0" : "-1");
      item.querySelector(".service-expanded").hidden = !active;
    });
    if (focusTab) tabs[index].focus();
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener("focus", function () { setRovingTab(index); });
    tab.addEventListener("click", function () {
      if (activeIndex === index) close(index, false);
      else activate(index, false);
    });
    tab.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") { event.preventDefault(); focusTab((index + 1) % tabs.length); }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); focusTab((index + tabs.length - 1) % tabs.length); }
      if (event.key === "Home") { event.preventDefault(); focusTab(0); }
      if (event.key === "End") { event.preventDefault(); focusTab(tabs.length - 1); }
    });
    tab.closest(".service-item").querySelector("[data-service-close]").addEventListener("click", function () { close(index, true); });
  });

  const servicesPage = selector.closest(".services-page");
  if (servicesPage) {
    servicesPage.addEventListener("click", function (event) {
      if (activeIndex < 0) return;
      const activeItem = selector.querySelector(".service-item.is-active");
      if (activeItem && !activeItem.contains(event.target)) close(activeIndex, false);
    });
  }

  function focusTab(index) {
    setRovingTab(index);
    tabs[index].focus();
  }
  function close(index, returnFocus) {
    activeIndex = -1;
    selector.classList.remove("has-active");
    tabs.forEach(function (tab, tabIndex) {
      const item = tab.closest(".service-item");
      item.classList.remove("is-active");
      tab.setAttribute("aria-selected", "false");
      tab.setAttribute("aria-expanded", "false");
      item.querySelector(".service-expanded").hidden = true;
      tab.setAttribute("tabindex", tabIndex === index ? "0" : "-1");
    });
    if (returnFocus) tabs[index].focus();
  }
}

function renderContactPage() {
  return `<section class="contact-page" aria-labelledby="contactTitle"><div class="contact-page-layout"><div class="contact-invitation"><span class="contact-eyebrow">OPEN TO GOOD IDEAS</span><blockquote><p>Have an idea?</p><p>Let’s make it matter.</p></blockquote><span class="contact-quote-rule"></span><p class="contact-invitation-note">Share your idea. We can shape the next step together.</p></div><div class="contact-side"><div class="contact-phone" aria-hidden="true"><svg viewBox="0 0 200 360" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="handset-shell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#73777b"/><stop offset=".16" stop-color="#27292c"/><stop offset=".44" stop-color="#111214"/><stop offset=".7" stop-color="#3d2529"/><stop offset="1" stop-color="#161719"/></linearGradient><linearGradient id="handset-edge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dce8f1" stop-opacity=".56"/><stop offset=".18" stop-color="#aeb4b9" stop-opacity=".1"/><stop offset=".82" stop-color="#b97b79" stop-opacity=".12"/><stop offset="1" stop-color="#faf8f4" stop-opacity=".5"/></linearGradient><linearGradient id="handset-grip" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#090a0b"/><stop offset=".48" stop-color="#343639"/><stop offset=".54" stop-color="#141517"/><stop offset="1" stop-color="#08090a"/></linearGradient></defs><g class="contact-phone-swing"><path class="phone-cord" d="M100 0c-2 8 13 9 10 17s-17 9-14 17 18 9 14 17-18 10-14 18 17 10 13 18-16 9-13 17 16 9 13 17-14 9-11 17 12 9 11 17"/><path class="phone-cord-highlight" d="M101 1c-1 7 8 9 6 15s-11 8-9 14 12 8 9 14-12 9-9 15 11 8 9 14-11 8-9 14 11 9 8 15-10 8-8 14 10 8 8 14-9 8-7 14 8 8 7 14"/><path class="phone-receiver-shadow" d="M76 128c-13 4-22 16-22 31v20c0 15 9 27 23 31l7 2v88l-7 2c-14 4-23 16-23 31v20c0 15 11 27 26 27h40c15 0 26-12 26-27v-20c0-15-9-27-23-31l-7-2v-88l7-2c14-4 23-16 23-31v-20c0-15-11-27-26-31z" transform="translate(2 5)"/><path class="phone-receiver" d="M76 122c-13 4-22 16-22 31v20c0 15 9 27 23 31l7 2v88l-7 2c-14 4-23 16-23 31v20c0 15 11 27 26 27h40c15 0 26-12 26-27v-20c0-15-9-27-23-31l-7-2v-88l7-2c14-4 23-16 23-31v-20c0-15-11-27-26-31z"/><path class="phone-receiver-surface" d="M77 130c-9 3-15 12-15 23v19c0 11 7 20 18 23l13 4v101l-13 4c-11 3-18 12-18 23v18c0 10 7 19 17 22"/><path class="phone-grip" d="M87 208v80"/><ellipse class="phone-speaker" cx="100" cy="155" rx="23" ry="12"/><ellipse class="phone-speaker" cx="100" cy="329" rx="23" ry="12"/><g class="phone-speaker-holes"><circle cx="87" cy="152" r="1.4"/><circle cx="94" cy="149" r="1.4"/><circle cx="101" cy="148" r="1.4"/><circle cx="108" cy="149" r="1.4"/><circle cx="115" cy="152" r="1.4"/><circle cx="87" cy="158" r="1.4"/><circle cx="94" cy="161" r="1.4"/><circle cx="101" cy="162" r="1.4"/><circle cx="108" cy="161" r="1.4"/><circle cx="115" cy="158" r="1.4"/><circle cx="87" cy="326" r="1.4"/><circle cx="94" cy="323" r="1.4"/><circle cx="101" cy="322" r="1.4"/><circle cx="108" cy="323" r="1.4"/><circle cx="115" cy="326" r="1.4"/><circle cx="87" cy="332" r="1.4"/><circle cx="94" cy="335" r="1.4"/><circle cx="101" cy="336" r="1.4"/><circle cx="108" cy="335" r="1.4"/><circle cx="115" cy="332" r="1.4"/></g></g></svg></div><span class="contact-eyebrow">CONTACT ME</span><h1 id="contactTitle">Let’s connect.</h1><a class="contact-email" href="https://mail.google.com/mail/?view=cm&fs=1&to=varshinisharma22%40gmail.com" target="_blank" rel="noopener noreferrer">varshinisharma22@gmail.com <span aria-hidden="true">↗</span></a><form class="contact-form" id="contactForm"><label class="contact-field">Your name<input name="name" type="text" autocomplete="name" placeholder="Type your name" required /></label><label class="contact-field">Your email<input name="email" type="email" autocomplete="email" placeholder="Type your email" required /></label><label class="contact-field contact-idea-field">Tell me about your idea <span>(optional)</span><textarea name="idea" rows="1" placeholder="Type here…" aria-label="Tell me about your idea, optional"></textarea></label><p class="contact-form-note">Gmail will open with your note ready to review and send.</p><button class="contact-send" type="submit">Compose your note in Gmail <span aria-hidden="true">↗</span></button></form></div></div></section>`;
}

function bindContactPage() {
  const form = app.querySelector("#contactForm");
  if (!form) return;
  const phone = app.querySelector(".contact-phone");
  const contactScene = app.querySelector(".contact-page");
  if (phone && contactScene && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let targetAngle = 0;
    let currentAngle = 0;
    let angularVelocity = 0;
    let animationFrame = 0;
    let releaseTimer = 0;
    function animateHandset() {
      if (!phone.isConnected) { animationFrame = 0; return; }
      angularVelocity = (angularVelocity + (targetAngle - currentAngle) * .1) * .68;
      currentAngle += angularVelocity;
      phone.style.setProperty("--cursor-sway", currentAngle.toFixed(2) + "deg");
      if (Math.abs(targetAngle - currentAngle) > .015 || Math.abs(angularVelocity) > .015) {
        animationFrame = window.requestAnimationFrame(animateHandset);
      } else {
        currentAngle = targetAngle;
        angularVelocity = 0;
        phone.style.setProperty("--cursor-sway", currentAngle.toFixed(2) + "deg");
        animationFrame = 0;
      }
    }
    function aimHandset(event) {
      if (event.pointerType === "touch") return;
      const rect = phone.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const proximity = Math.max(0, 1 - Math.hypot(dx, dy) / Math.max(240, rect.width * 1.8));
      const movementAngle = Math.max(-6, Math.min(6, (event.movementX || 0) * .3));
      targetAngle = movementAngle * proximity;
      phone.classList.toggle("is-cursor-active", proximity > .025);
      window.clearTimeout(releaseTimer);
      if (proximity > .025) releaseTimer = window.setTimeout(releaseHandset, 130);
      if (!animationFrame) animationFrame = window.requestAnimationFrame(animateHandset);
    }
    function releaseHandset() {
      window.clearTimeout(releaseTimer);
      targetAngle = 0;
      phone.classList.remove("is-cursor-active");
      if (!animationFrame) animationFrame = window.requestAnimationFrame(animateHandset);
    }
    contactScene.addEventListener("pointermove", aimHandset, { passive: true });
    contactScene.addEventListener("pointerleave", releaseHandset, { passive: true });
  }
  const idea = form.querySelector("textarea[name=idea]");
  idea.addEventListener("input", function () {
    idea.style.height = "auto";
    idea.style.height = Math.max(32, idea.scrollHeight) + "px";
  });
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const sender = String(formData.get("email") || "").trim();
    const message = String(formData.get("idea") || "").trim();
    const subject = "Portfolio enquiry from " + name;
    const body = "Hi Varshini,\n\n" + (message || "I would like to get in touch about a project.") + "\n\nMy name: " + name + "\nMy email: " + sender;
    const composeUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent("varshinisharma22@gmail.com") + "&su=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    if (window.matchMedia("(pointer: coarse)").matches) {
      const recipient = "varshinisharma22@gmail.com";
      const appParams = new URLSearchParams({ to: recipient, subject: subject, body: body }).toString();
      const androidDevice = /Android/i.test(navigator.userAgent);
      const iosDevice = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

      if (androidDevice) {
        const mailtoUrl = "mailto:" + recipient + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        const androidIntent = mailtoUrl.replace(/^mailto:/, "intent:") +
          "#Intent;scheme=mailto;action=android.intent.action.SENDTO;package=com.google.android.gm;" +
          "S.android.intent.extra.SUBJECT=" + encodeURIComponent(subject) + ";" +
          "S.android.intent.extra.TEXT=" + encodeURIComponent(body) + ";" +
          "S.browser_fallback_url=" + encodeURIComponent(composeUrl) + ";end";
        window.location.assign(androidIntent);
        return;
      }

      if (iosDevice) {
        window.location.assign("googlegmail:///co?" + appParams);
        window.setTimeout(function () {
          if (!document.hidden) window.location.assign(composeUrl);
        }, 1200);
        return;
      }

      window.location.assign(composeUrl);
      return;
    }
    window.open(composeUrl, "_blank", "noopener,noreferrer");
  });
}

function renderAboutPage() {
  return `
    <div class="about-page-backdrop" aria-hidden="true"></div>
    <article class="about-page">
      <section class="about-hero" aria-labelledby="aboutHeroTitle">
        <div class="about-intro-panel">
          <h1 id="aboutHeroTitle">A little about me.</h1>
          <p class="about-role">Product-minded Digital Creator <span>&amp;</span> AI-Assisted Developer</p>
          <div class="about-intro-copy">
            <p>I'm a creative problem-solver interested in the intersection of design, technology and product development.</p>
            <p>I enjoy turning ideas into practical digital experiences, from exploring concepts and planning features to shaping interfaces and bringing functionality to life using AI-powered development tools.</p>
            <p>My approach combines product thinking, visual direction, research and hands-on problem-solving. I focus on making digital products useful, intuitive and thoughtfully built.</p>
          </div>
          <ul class="about-tags" aria-label="Areas of practice">
            <li>Design</li><li>Development</li><li>Product thinking</li><li>Creativity</li>
          </ul>
        </div>
      </section>

      <div class="about-content-flow">
        <section class="about-panel about-panel-left" aria-labelledby="aboutWhatTitle">
          <header class="about-panel-heading"><h2 id="aboutWhatTitle">What I do</h2></header>
          <div class="about-do-grid">
            <article class="about-do-item"><span>01</span><div><h3>Digital Design &amp; UI/UX</h3><p>Conceptualising website and application interfaces, planning layouts and shaping visual experiences that feel clear, intuitive and easy to use.</p></div></article>
            <article class="about-do-item"><span>02</span><div><h3>Product Thinking &amp; Development</h3><p>Exploring product ideas, planning features and improving digital products by considering user needs, business goals and practical requirements.</p></div></article>
            <article class="about-do-item"><span>03</span><div><h3>AI-Assisted Development</h3><p>Turning concepts and requirements into functional websites and digital products using AI-powered development tools.</p></div></article>
            <article class="about-do-item"><span>04</span><div><h3>Research &amp; Strategy</h3><p>Studying markets, competitors and product features to identify opportunities, evaluate ideas and find areas for improvement.</p></div></article>
            <article class="about-do-item"><span>05</span><div><h3>Creative Problem-Solving</h3><p>Breaking down complex requirements, exploring different solutions and finding practical ways to make products simpler and more effective.</p></div></article>
          </div>
        </section>

        <section class="about-panel about-panel-right" aria-labelledby="aboutSkillsTitle">
          <header class="about-panel-heading"><h2 id="aboutSkillsTitle">Skills</h2></header>
          <div class="about-skills-grid">
            <article class="about-skill-group"><h3>01 / Design &amp; User Experience</h3><p>UI/UX Conceptualisation, Interface Design, Website Layout Planning, Visual Ideation, Theme &amp; Colour Direction, Interaction Design, Design Concepts, Usability Improvements, Wireframing &amp; Prototyping (AI-assisted)</p></article>
            <article class="about-skill-group"><h3>02 / Product Thinking</h3><p>Product Ideation, Feature Planning, Product Evaluation, Feature Analysis, Product Improvement, User-Focused Problem-Solving, Business Requirement Analysis</p></article>
            <article class="about-skill-group"><h3>03 / Research &amp; Strategy</h3><p>Market Research, Competitor Analysis, Feature Comparison, Target Audience Research, Opportunity Research, Product Evaluation, Product Differentiation</p></article>
            <article class="about-skill-group"><h3>04 / AI-Assisted Development</h3><p>AI-Assisted Frontend Development, AI-Assisted Backend Development, Website Implementation, Database-Related Implementation, Authentication, API Integration (project-dependent), Code Modification, Debugging, Troubleshooting, Testing</p></article>
            <article class="about-skill-group"><h3>05 / Creative &amp; Visual Direction</h3><p>Creative Direction, Visual Ideation, Logo Concepts &amp; Design, Graphic Design, Social Media Creatives, Promotional Design, Theme &amp; Colour Conceptualisation</p></article>
            <article class="about-skill-group"><h3>06 / Project &amp; Workflow Management</h3><p>Project Planning, Task Breakdown, Feature Prioritisation, Workflow Organisation, Development Checklists, Deadline Management, Progress Tracking, Team Coordination</p></article>
          </div>
        </section>

        <section class="about-panel about-panel-left about-tools-panel" aria-labelledby="aboutToolsTitle">
          <header class="about-panel-heading"><h2 id="aboutToolsTitle">Tools &amp; Technologies</h2></header>
          <div class="about-tools-list">
            <div><h3>AI Development</h3><p>Cursor <span>·</span> Antigravity <span>·</span> Codex</p></div>
            <div><h3>AI Assistants</h3><p>ChatGPT <span>·</span> Claude</p></div>
            <div><h3>Development Environment</h3><p>Visual Studio Code</p></div>
            <div><h3>Version Control</h3><p>GitHub</p></div>
            <div><h3>Deployment Platform</h3><p>Vercel</p></div>
            <div><h3>Design &amp; Visual Tools</h3><p>Canva <span>·</span> Figma (Exploring)</p></div>
            <div><h3>Video Editing</h3><p>CapCut</p></div>
          </div>
        </section>

        <section class="about-panel about-panel-right" aria-labelledby="aboutApproachTitle">
          <header class="about-panel-heading"><h2 id="aboutApproachTitle">From an idea to something real.</h2></header>
          <p class="about-approach-copy">Every project starts with understanding the problem. I explore possibilities, research requirements, plan the approach and keep refining until the idea becomes a practical digital solution.</p>
          <ol class="about-steps"><li><span>01</span><div><strong>Understand</strong><small>Clarify the problem, goals and requirements.</small></div></li><li><span>02</span><div><strong>Research</strong><small>Explore the market, users and existing solutions.</small></div></li><li><span>03</span><div><strong>Ideate</strong><small>Generate ideas and explore possible approaches.</small></div></li><li><span>04</span><div><strong>Plan</strong><small>Set features, priorities and workflows.</small></div></li><li><span>05</span><div><strong>Design</strong><small>Shape the interface, layout and visual direction.</small></div></li><li><span>06</span><div><strong>Develop</strong><small>Build the approved concept with AI-assisted development tools.</small></div></li><li><span>07</span><div><strong>Test</strong><small>Review functionality, identify issues and evaluate results.</small></div></li><li><span>08</span><div><strong>Refine</strong><small>Polish the experience and make thoughtful improvements.</small></div></li></ol>
        </section>

        <section class="about-panel about-panel-left about-beyond-panel" aria-labelledby="aboutBeyondTitle">
          <header class="about-panel-heading"><h2 id="aboutBeyondTitle">Beyond the pixels and projects.</h2></header>
          <p>Art, gaming, books, music and always learning something new.</p>
        </section>
      </div>
      <a class="about-home-link" href="/" data-route><span aria-hidden="true">↗</span> Back to the hanging cards</a>
    </article>`;
}

function currentRoute() {
  const trimmed = window.location.pathname.replace(/\/+$/, "");
  return trimmed.split("/").pop().toLowerCase();
}

function renderPage() {
  if (stringMotion && stringMotion.observer) stringMotion.observer.disconnect();
  stringMotion = null;
  homeCardsStage = null;
  homeCards = [];
  const route = currentRoute();
  const page = pageData[route];
  if (!page) {
    document.title = "Varshini Sharma | Creative Practice";
    app.innerHTML = homeMarkup;
    document.body.classList.remove("is-destination");
    document.body.classList.remove("is-work-page");
    document.body.classList.remove("is-about-page");
    document.body.classList.remove("is-services-page");
    document.body.classList.remove("is-contact-page");
    document.body.classList.add("is-home");
    document.documentElement.classList.remove("work-page-active");
    document.documentElement.classList.remove("service-page-active");
    document.documentElement.classList.remove("contact-page-active");
    document.documentElement.classList.add("home-theme");
    setNavState("");
    bindCards();
    return;
  }
  document.title = page.title + " | Varshini Sharma";
  document.body.classList.add("is-destination");
  document.body.classList.remove("is-home");
  document.body.classList.toggle("is-work-page", route === "work");
  document.body.classList.toggle("is-about-page", route === "about");
  document.body.classList.toggle("is-services-page", route === "services");
  document.body.classList.toggle("is-contact-page", route === "contact");
  document.documentElement.classList.toggle("work-page-active", route === "work");
  document.documentElement.classList.toggle("service-page-active", route === "services");
  document.documentElement.classList.toggle("contact-page-active", route === "contact");
  document.documentElement.classList.remove("home-theme");
  setNavState(route);
  if (route === "about") {
    document.title = "About Varshini | Varshini Sharma";
    app.innerHTML = renderAboutPage();
    return;
  }
  if (route === "work") {
    app.innerHTML = renderWorkPage();
    const reelWindow = app.querySelector(".work-reel-window");
    let scrollResumeTimer = 0;
    let touchStartY = null;
    reelWindow.addEventListener("scroll", function () {
      const sequenceHeight = reelWindow.scrollHeight / 2;
      if (sequenceHeight > reelWindow.clientHeight && reelWindow.scrollTop >= sequenceHeight) {
        reelWindow.scrollTop = reelWindow.scrollTop % sequenceHeight;
      }
      reelWindow.classList.add("is-scroll-active", "is-scroll-paused");
      window.clearTimeout(scrollResumeTimer);
      scrollResumeTimer = window.setTimeout(function () {
        reelWindow.classList.remove("is-scroll-paused");
      }, 650);
    }, { passive: true });
    reelWindow.addEventListener("wheel", function (event) {
      const sequenceHeight = reelWindow.scrollHeight / 2;
      if (event.deltaY < 0 && reelWindow.scrollTop <= 1 && sequenceHeight > reelWindow.clientHeight) {
        event.preventDefault();
        reelWindow.scrollTop = Math.max(0, sequenceHeight - Math.abs(event.deltaY));
      }
    }, { passive: false });
    reelWindow.addEventListener("touchstart", function (event) {
      touchStartY = event.touches[0] ? event.touches[0].clientY : null;
    }, { passive: true });
    reelWindow.addEventListener("touchend", function (event) {
      const endY = event.changedTouches[0] ? event.changedTouches[0].clientY : null;
      const sequenceHeight = reelWindow.scrollHeight / 2;
      if (touchStartY !== null && endY !== null && endY > touchStartY + 8 && reelWindow.scrollTop <= 1 && sequenceHeight > reelWindow.clientHeight) {
        reelWindow.scrollTop = Math.max(0, sequenceHeight - Math.min(sequenceHeight, endY - touchStartY));
      }
      touchStartY = null;
    }, { passive: true });
    reelWindow.addEventListener("pointerleave", function () {
      reelWindow.classList.remove("is-scroll-active", "is-scroll-paused");
      window.clearTimeout(scrollResumeTimer);
    }, { passive: true });
    return;
  }
  if (route === "services") {
    app.innerHTML = renderServicesPage();
    bindServicesPage();
    return;
  }
  if (route === "contact") {
    app.innerHTML = renderContactPage();
    bindContactPage();
    return;
  }
  app.innerHTML = "<section class=\"destination\"><div class=\"destination-inner\"><div class=\"destination-topline\">" + page.number + "</div><div class=\"destination-heading\"><h1>" + page.title + "</h1><p>" + page.intro + "</p></div><a class=\"return-link\" href=\"/\" data-route><span>←</span> Return to the cards</a><div class=\"destination-body\">" + page.body + "</div></div></section>";
}

function setNavState(route) {
  nav.querySelectorAll("a[data-route]").forEach(function (link) {
    const target = new URL(link.href, window.location.href).pathname.replace(/\/+$/, "").split("/").pop().toLowerCase();
    if (target === route && route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function closeMenu() {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}
function applyTheme(theme, persist) {
  const nextTheme = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  const nextLabel = nextTheme === "dark" ? "light" : "dark";
  themeToggle.setAttribute("aria-label", "Switch to " + nextLabel + " theme");
  themeToggle.setAttribute("title", "Switch to " + nextLabel + " theme");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = nextTheme === "dark" ? "#171719" : "#FAF8F4";
  if (petalField) petalField.syncTheme();
  if (persist) {
    try { localStorage.setItem("portfolio-theme", nextTheme); } catch (_) {}
  }
}
function navigate(path) {
  if (window.location.pathname !== path) history.pushState({}, "", path);
  closeMenu();
  renderPage();
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
}

function bindCards() {
  const stage = document.getElementById("cardStage");
  const stringSvg = stage && stage.querySelector(".card-string");
  const stringPath = stringSvg && stringSvg.querySelector(".card-string-path");
  const birdFlock = stage && stage.querySelector(".string-birds");
  const stringBirds = birdFlock ? Array.from(birdFlock.querySelectorAll(".string-bird")) : [];
  if (stage && stringSvg && stringPath) {
    const cards = Array.from(stage.querySelectorAll(".hanging-card"));
    homeCardsStage = stage;
    homeCards = cards;
    const motion = {
      width: 1000,
      viewportCenter: 500,
      x: 500,
      targetX: 500,
      pull: 0,
      targetPull: 0,
      direction: 1,
      targetDirection: 1,
      previousPointer: null,
      landingAt: birdLandingTimes.slice(),
      observer: null,
      resize: function () {
        const priorStringWidth = stringSvg.style.width;
        stringSvg.style.width = "0px";
        // Size the cord from the laid-out card row so it spans every swipeable card.
        // Ignore the birds and their offscreen flight transforms when measuring it.
        const cardContentWidth = cards.reduce(function (right, card) { return Math.max(right, card.offsetLeft + card.offsetWidth); }, 0) + (parseFloat(window.getComputedStyle(stage).paddingRight) || 0);
        this.width = Math.max(stage.clientWidth, cardContentWidth, 1);
        this.viewportCenter = Math.max(0, Math.min(this.width, stage.scrollLeft + stage.clientWidth / 2));
        stringSvg.style.width = priorStringWidth;
        stringSvg.setAttribute("viewBox", "0 0 " + this.width + " 48");
        stringSvg.style.width = this.width + "px";
        stringSvg.style.height = "48px";
        this.x = Math.min(this.x, this.width);
        this.targetX = Math.min(this.targetX, this.width);
      },
      pointer: function (event) {
        const rect = stage.getBoundingClientRect();
        const localY = event.clientY - rect.top;
        const localX = Math.max(0, Math.min(this.width, event.clientX - rect.left + stage.scrollLeft));
        const distanceToCord = Math.abs(localY - (11.8 + Math.sin(Math.PI * localX / this.width) * 13));
        const proximity = Math.max(0, 1 - distanceToCord / 250);
        const now = performance.now();
        let speed = 0;
        if (this.previousPointer) {
          const elapsed = Math.max(1, now - this.previousPointer.time);
          speed = Math.hypot(event.clientX - this.previousPointer.x, event.clientY - this.previousPointer.y) / elapsed;
        }
        this.previousPointer = { x: event.clientX, y: event.clientY, time: now };
        if (proximity <= 0 || event.clientX < rect.left - 30 || event.clientX > rect.right + 30) {
          this.targetPull = 0;
          return;
        }
        this.targetX = localX;
        this.targetPull = proximity * (.22 + Math.min(.78, speed / 1250));
        this.targetDirection = localY < 11.8 + Math.sin(Math.PI * localX / this.width) * 13 ? -1 : 1;
      },
      update: function (time) {
        this.x += (this.targetX - this.x) * .17;
        this.pull += (this.targetPull - this.pull) * .1;
        this.direction += (this.targetDirection - this.direction) * .1;
        const step = Math.max(16, this.width / 72);
        const points = [];
        const segments = Math.max(24, Math.ceil(this.width / step));
        const phase = time * .001;
        this.viewportCenter = Math.max(0, Math.min(this.width, stage.scrollLeft + stage.clientWidth / 2));
        const lineYAt = (px) => {
          const normalized = px / this.width;
          const tether = Math.sin(Math.PI * normalized);
          const nearPointer = (px - this.x) / Math.max(48, this.width * .1);
          const shoulder = (px - this.x + this.width * .1) / Math.max(72, this.width * .16);
          const cursorPull = Math.exp(-nearPointer * nearPointer) * 21 + Math.sin(phase * 2.5 - nearPointer * 2.1) * Math.exp(-shoulder * shoulder) * 5;
          const idleWave = Math.sin(normalized * 9.5 - phase * 1.15) * 2.05 + Math.sin(normalized * 17 + phase * .72) * .9;
          const naturalSag = 1.8 + tether * 13;
          const birdWeight = this.landingAt.reduce((total, landedAt, index) => {
            if (landedAt === null) return total;
            const elapsed = Math.max(0, time - landedAt);
            const anchor = this.viewportCenter + (index === 0 ? -59 : 71);
            const weight = (index === 0 ? 7.5 : 6.5) * (1 - Math.exp(-elapsed / 180));
            const rebound = 3.2 * Math.exp(-elapsed / 720) * Math.sin(elapsed / 90);
            return total + (weight + rebound) * Math.exp(-Math.pow((px - anchor) / 88, 2));
          }, 0);
          return 10 + naturalSag + idleWave * tether + cursorPull * this.pull * this.direction * tether + birdWeight * tether;
        };
        for (let i = 0; i <= segments; i++) {
          const px = this.width * i / segments;
          points.push({ x: px, y: lineYAt(px) });
        }
        let d = "M" + points[0].x.toFixed(1) + " " + points[0].y.toFixed(2);
        for (let i = 1; i < points.length; i++) {
          const before = points[i - 2] || points[i - 1];
          const start = points[i - 1];
          const end = points[i];
          const after = points[i + 1] || end;
          const c1x = start.x + (end.x - before.x) / 6;
          const c1y = start.y + (end.y - before.y) / 6;
          const c2x = end.x - (after.x - start.x) / 6;
          const c2y = end.y - (after.y - start.y) / 6;
          d += " C" + c1x.toFixed(1) + " " + c1y.toFixed(2) + " " + c2x.toFixed(1) + " " + c2y.toFixed(2) + " " + end.x.toFixed(1) + " " + end.y.toFixed(2);
        }
        stringPath.setAttribute("d", d);
        const stageRect = stage.getBoundingClientRect();
        const centerX = this.viewportCenter;
        const birdPositions = [centerX - 124, centerX + 16];
        const birdHeights = [119, 100];
        stringBirds.forEach(function (bird, index) {
          const birdX = birdPositions[index];
          bird.style.left = birdX + "px";
          bird.style.top = (lineYAt(centerX) - birdHeights[index]) + "px";
        });
        cards.forEach(function (card) {
          const rect = card.getBoundingClientRect();
          const centerX = Math.max(0, Math.min(this.width, rect.left - stageRect.left + stage.scrollLeft + rect.width / 2));
          card.style.setProperty("--cord-anchor", lineYAt(centerX).toFixed(2) + "px");
        }, this);
      }
    };
    stringBirds.forEach(function (bird, index) {
      if (birdLandingTimes[index] !== null) bird.classList.add("is-landed");
    });
    motion.resize();
    motion.update(performance.now());
    if ("ResizeObserver" in window) {
      motion.observer = new ResizeObserver(function () { motion.resize(); });
      motion.observer.observe(stage);
    }
    stringMotion = motion;
    stage.addEventListener("pointerleave", function () {
      motion.targetPull = 0;
      stringBirds.forEach(function (bird) { bird.style.setProperty("--gaze-x", "0px"); bird.style.setProperty("--gaze-y", "0px"); });
    }, { passive: true });
    if (birdFlock) {
      stringBirds.forEach(function (bird, index) {
        bird.addEventListener("animationend", function (event) {
          if (event.animationName === (index === 0 ? "bird-arrive-blue" : "bird-arrive-red")) {
            birdLandingTimes[index] = performance.now();
            motion.landingAt[index] = birdLandingTimes[index];
            bird.classList.add("is-landed");
          }
          if (event.animationName === "bird-arrive-red") birdFlock.classList.add("is-ready");
        });
      });
      stage.addEventListener("pointermove", function (event) {
        if (!birdFlock.classList.contains("is-ready")) return;
        stringBirds.forEach(function (bird) {
          const rect = bird.getBoundingClientRect();
          const dx = event.clientX - (rect.left + rect.width / 2);
          const dy = event.clientY - (rect.top + rect.height / 3);
          const scale = Math.min(1, 3 / Math.max(1, Math.hypot(dx, dy)));
          bird.style.setProperty("--gaze-x", (dx * scale).toFixed(2) + "px");
          bird.style.setProperty("--gaze-y", (dy * scale * .6).toFixed(2) + "px");
        });
      }, { passive: true });
    }
  }

  document.querySelectorAll(".hanging-card").forEach(function (card) {
    const trigger = card.querySelector(".flip-trigger");
    const front = card.querySelector(".card-front");
    const back = card.querySelector(".card-back");
    let hoverTimer = 0;
    const setFlipped = function (flipped) {
      card.classList.toggle("is-flipped", flipped);
      if (trigger.matches("button")) trigger.setAttribute("aria-expanded", String(flipped));
      front.inert = flipped;
      back.inert = !flipped;
    };
    setFlipped(false);
    card.addEventListener("pointerenter", function (event) {
      if (event.pointerType !== "touch" && window.matchMedia("(hover: hover)").matches && !event.target.closest(".flip-trigger")) {
        window.clearTimeout(hoverTimer);
        hoverTimer = window.setTimeout(function () { setFlipped(true); }, 240);
      }
    });
    card.addEventListener("pointerleave", function (event) {
      if (event.pointerType !== "touch") {
        window.clearTimeout(hoverTimer);
        if (!card.contains(document.activeElement)) setFlipped(false);
      }
    });
    trigger.addEventListener("click", function (event) {
      event.stopPropagation();
      const willFlip = !card.classList.contains("is-flipped");
      setFlipped(willFlip);
      if (willFlip) window.setTimeout(function () { const cta = back.querySelector(".back-link"); if (cta) cta.focus(); }, 850);
    });
    card.addEventListener("click", function (event) {
      if (event.target.closest(".flip-trigger, a, button")) return;
      navigate("/" + card.dataset.card);
    });
    card.addEventListener("keydown", function (event) {
      if (event.key === "Escape") { setFlipped(false); trigger.focus(); return; }
      if (event.target === card && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        navigate("/" + card.dataset.card);
      }
    });
    card.addEventListener("pointermove", function (event) {
      if (event.target.closest(".flip-trigger")) window.clearTimeout(hoverTimer);
      if (event.pointerType === "touch" || card.classList.contains("is-flipped")) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.setProperty("--hover-x", (x * 100).toFixed(1) + "%");
      card.style.setProperty("--hover-y", (y * 100).toFixed(1) + "%");
      card.style.setProperty("--hover-tilt", ((x - .5) * 1.6).toFixed(2) + "deg");
    }, { passive: true });
    card.addEventListener("pointerleave", function () {
      card.style.setProperty("--hover-x", "50%");
      card.style.setProperty("--hover-y", "20%");
      card.style.setProperty("--hover-tilt", "0deg");
    }, { passive: true });
  });
}

document.addEventListener("click", function (event) {
  function showDialogWithCursor(dialog) {
    if (!dialog || dialog.open) return;
    dialog.addEventListener("close", function () {
      if (typeof cursor.hidePopover === "function") {
        try { cursor.hidePopover(); } catch (error) { /* Cursor may already be in the document layer. */ }
      }
    }, { once: true });
    dialog.showModal();
    if (typeof cursor.showPopover === "function") {
      try { cursor.showPopover(); } catch (error) { /* Keep the normal cursor if top-layer support is unavailable. */ }
    }
  }
  const orbimoveTrigger = event.target.closest("[data-orbimove-details]");
  if (orbimoveTrigger) {
    const dialog = document.getElementById("orbimoveDialog");
    showDialogWithCursor(dialog);
    return;
  }
  const realEstateTrigger = event.target.closest("[data-real-estate-details]");
  if (realEstateTrigger) {
    const dialog = document.getElementById("realEstateDialog");
    showDialogWithCursor(dialog);
    return;
  }
  if (event.target.matches("#orbimoveDialog")) {
    event.target.close();
    return;
  }
  if (event.target.matches("#realEstateDialog")) {
    event.target.close();
    return;
  }
  const link = event.target.closest("a[data-route]");
  if (!link) return;
  event.preventDefault();
  const path = new URL(link.href, window.location.href).pathname || "/";
  navigate(path);
});

window.addEventListener("popstate", renderPage);
themeToggle.addEventListener("click", function () {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
});
applyTheme(document.documentElement.dataset.theme, false);
menuToggle.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.addEventListener("click", function (event) {
  if (event.target.closest("a")) closeMenu();
});
window.addEventListener("pointermove", function (event) {
  const isHome = document.body.classList.contains("is-home");
  if (petalField) petalField.pointer(event);
  if (isHome) {
    if (event.pointerType !== "touch" && homeCardsStage && homeCardsStage.isConnected) {
      homeCards.forEach(function (card) {
        const rect = card.getBoundingClientRect();
        const dx = Math.max(rect.left - event.clientX, 0, event.clientX - rect.right);
        const dy = Math.max(rect.top - event.clientY, 0, event.clientY - rect.bottom);
        const proximity = Math.max(0, 1 - Math.hypot(dx, dy) / 190);
        card.classList.toggle("is-near-pointer", proximity > .025);
        if (proximity > .025) {
          card.style.setProperty("--card-near-lift", "-" + (1 + proximity * 2.5).toFixed(1) + "px");
          card.style.setProperty("--card-near-glow", "rgba(165,188,214," + (proximity * .3).toFixed(2) + ")");
        }
      });
    }
  } else {
    homeCards.forEach(function (card) { card.classList.remove("is-near-pointer"); });
  }
  if (event.pointerType === "touch") return;
  pointerX = event.clientX;
  pointerY = event.clientY;
  cursor.classList.add("visible");
  const target = event.target.closest("a,button");
  const overWordmark = !!event.target.closest(".wordmark");
  cursor.classList.toggle("wordmark-focus", overWordmark);
  cursor.classList.toggle("hovering", !!target && !overWordmark);
  if (stringMotion) stringMotion.pointer(event);
  if (!overWordmark) emitCursorGlitter(event.clientX, event.clientY);
}, { passive: true });
window.addEventListener("pointerdown", function () { cursor.classList.add("down"); });
window.addEventListener("pointerup", function () { cursor.classList.remove("down"); });
window.addEventListener("pointerleave", function () { cursor.classList.remove("visible","hovering"); });
function animateCursor() {
  ringX += (pointerX - ringX) * .18;
  ringY += (pointerY - ringY) * .18;
  cursorRing.style.transform = "translate3d(" + ringX + "px," + ringY + "px,0) translate(-50%,-50%)";
  cursorCore.style.transform = "translate3d(" + pointerX + "px," + pointerY + "px,0) translate(-50%,-50%)";
  if (stringMotion && !reduceMotion) stringMotion.update(performance.now());
  requestAnimationFrame(animateCursor);
}
function emitCursorGlitter(x, y) {
  const now = performance.now();
  const isHome = document.body.classList.contains("is-home");
  const darkTheme = document.documentElement.dataset.theme === "dark";
  if (reduceMotion || now - lastGlitterAt < (isHome ? 92 : 54)) return;
  lastGlitterAt = now;
  const particle = document.createElement("i");
  particle.className = isHome ? "cursor-glitter cursor-dust" : "cursor-glitter";
  particle.style.left = x + "px";
  particle.style.top = y + "px";
  const angle = Math.random() * Math.PI * 2;
  const distance = isHome ? 5 + Math.random() * 11 : 4 + Math.random() * 10;
  particle.style.setProperty("--glitter-x", Math.cos(angle) * distance + "px");
  particle.style.setProperty("--glitter-y", Math.sin(angle) * distance + "px");
  particle.style.setProperty("--glitter-tone", darkTheme ? (isHome ? "#D9A5A5" : (Math.random() > .5 ? "#B97B79" : "#E7C9C5")) : "#B97B79");
  cursor.appendChild(particle);
  window.setTimeout(function () { particle.remove(); }, 700);
}

function initPetalField() {
  const canvas = document.getElementById("petalCanvas");
  if (!canvas) return;
  const context = canvas.getContext("2d", { alpha: true });
  if (!context) return;

  const blossomPalette = ["#A5BCD6", "#C5D5E3", "#E7C9C5", "#D9A5A5", "#B97B79", "#F5EFC6"];
  const nightBlossomPalette = ["#A5BCD6", "#C5D5E3", "#E7C9C5", "#D9A5A5", "#B97B79", "#F5EFC6"];
  const field = {
    width: 0,
    height: 0,
    scale: 1,
    petals: [],
    baseCount: 0,
    windX: 0,
    windY: 0,
    pointerX: window.innerWidth / 2,
    pointerY: window.innerHeight / 2,
    previous: null,
    lastSpawn: 0,
    lastFrame: 0,
    resize: function () {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(this.width * this.scale);
      canvas.height = Math.round(this.height * this.scale);
      context.setTransform(this.scale, 0, 0, this.scale, 0, 0);
      this.baseCount = Math.max(10, Math.min(38, Math.round(this.width * this.height / 42000)));
      while (this.petals.length < this.baseCount) this.petals.push(this.createPetal(Math.random() * this.width, Math.random() * this.height));
      if (this.petals.length > this.baseCount + 12) this.petals.length = this.baseCount + 12;
      this.paint(performance.now(), 1);
    },
    createPetal: function (x, y, vx, vy) {
      const darkTheme = document.documentElement.dataset.theme === "dark";
      const isSnow = darkTheme && Math.random() < .58;
      const activeBlossomPalette = darkTheme ? nightBlossomPalette : blossomPalette;
      return {
        x: x,
        y: y,
        kind: isSnow ? "snow" : "blossom",
        theme: darkTheme ? "dark" : "light",
        size: isSnow ? 1.1 + Math.random() * 2.3 : 3 + Math.random() * 4.4,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - .5) * (isSnow ? .009 : .018),
        vx: vx === undefined ? (Math.random() - .5) * .22 : vx,
        vy: vy === undefined ? (isSnow ? .15 + Math.random() * .23 : .12 + Math.random() * .27) : vy,
        sway: Math.random() * Math.PI * 2,
        color: isSnow ? (Math.random() > .45 ? "#F3F6F8" : "#C5D5E3") : activeBlossomPalette[Math.floor(Math.random() * activeBlossomPalette.length)],
        alpha: isSnow ? .56 + Math.random() * .3 : darkTheme ? .48 + Math.random() * .28 : .42 + Math.random() * .38
      };
    },
    syncTheme: function () {
      const theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      this.petals = this.petals.map((particle) => {
        if (particle.theme === theme) return particle;
        const next = this.createPetal(particle.x, particle.y, particle.vx, particle.vy);
        next.angle = particle.angle;
        next.sway = particle.sway;
        return next;
      });
      this.paint(performance.now(), 1);
    },
    pointer: function (event) {
      const now = performance.now();
      if (this.previous) {
        const elapsed = Math.max(8, now - this.previous.time);
        const frameRatio = 16.7 / elapsed;
        const dx = event.clientX - this.previous.x;
        const dy = event.clientY - this.previous.y;
        const speed = Math.hypot(dx, dy) / elapsed;
        this.windX = Math.max(-8, Math.min(8, this.windX * .48 + dx * frameRatio * .12));
        this.windY = Math.max(-7, Math.min(7, this.windY * .48 + dy * frameRatio * .1));
        if (!reduceMotion && speed > 1.15 && now - this.lastSpawn > 120 && this.petals.length < this.baseCount + 12) {
          this.petals.push(this.createPetal(event.clientX + (Math.random() - .5) * 14, event.clientY + (Math.random() - .5) * 14, this.windX * .34, this.windY * .34));
          this.lastSpawn = now;
        }
      }
      this.pointerX = event.clientX;
      this.pointerY = event.clientY;
      this.previous = { x: event.clientX, y: event.clientY, time: now };
    },
    paintPetal: function (petal, influence) {
      const size = petal.size;
      context.save();
      context.translate(petal.x, petal.y);
      context.rotate(petal.angle);
      context.globalAlpha = petal.alpha;
      context.fillStyle = petal.color;
      if (petal.kind === "snow") {
        const glow = context.createRadialGradient(0, 0, 0, 0, 0, size * 2.8);
        glow.addColorStop(0, "rgba(255,255,255,.9)");
        glow.addColorStop(.26, "rgba(220,232,241,.5)");
        glow.addColorStop(1, "rgba(220,232,241,0)");
        context.fillStyle = glow;
        context.beginPath();
        context.arc(0, 0, size * 2.8, 0, Math.PI * 2);
        context.fill();
        context.globalAlpha = petal.alpha;
        context.fillStyle = petal.color;
        context.beginPath();
        context.arc(0, 0, size * .48, 0, Math.PI * 2);
        context.fill();
        if (size > 2.35) {
          context.globalAlpha = petal.alpha * .68;
          context.strokeStyle = "#F3F6F8";
          context.lineWidth = .42;
          context.beginPath();
          context.moveTo(-size, 0); context.lineTo(size, 0);
          context.moveTo(0, -size); context.lineTo(0, size);
          context.moveTo(-size * .68, -size * .68); context.lineTo(size * .68, size * .68);
          context.moveTo(size * .68, -size * .68); context.lineTo(-size * .68, size * .68);
          context.stroke();
        }
        context.restore();
        return;
      }
      context.beginPath();
      context.moveTo(-size * 1.25, 0);
      context.bezierCurveTo(-size * .62, -size * (.92 + influence * .12), size * .64, -size * .76, size * 1.3, 0);
      context.bezierCurveTo(size * .72, size * .72, -size * .48, size * .82, -size * 1.25, 0);
      context.fill();
      context.globalAlpha = petal.alpha * .42;
      context.strokeStyle = "#fffaf0";
      context.lineWidth = .45;
      context.beginPath();
      context.moveTo(-size * .7, 0);
      context.quadraticCurveTo(size * .08, -size * .13, size * 1.02, 0);
      context.stroke();
      context.restore();
    },
    paint: function (time, delta) {
      context.clearRect(0, 0, this.width, this.height);
      const radius = Math.min(310, Math.max(190, this.width * .22));
      for (let i = this.petals.length - 1; i >= 0; i--) {
        const petal = this.petals[i];
        const dx = this.pointerX - petal.x;
        const dy = this.pointerY - petal.y;
        const distance = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - distance / radius);
        const gust = influence * influence;
        const isSnow = petal.kind === "snow";
        petal.vx += this.windX * gust * (isSnow ? .026 : .045) * delta;
        petal.vy += this.windY * gust * (isSnow ? .018 : .045) * delta;
        petal.vx += Math.sin(time * .001 + petal.sway + petal.y * .006) * (isSnow ? .004 : .008) * delta;
        petal.vy += (isSnow ? .009 : .012) * delta;
        petal.vx *= Math.pow(.989, delta);
        petal.vy *= Math.pow(.994, delta);
        petal.x += petal.vx * delta;
        petal.y += petal.vy * delta;
        petal.angle += (petal.spin + this.windX * gust * (isSnow ? .0008 : .0018)) * delta;
        if (petal.x < -24) petal.x = this.width + 18;
        else if (petal.x > this.width + 24) petal.x = -18;
        if (petal.y > this.height + 24) { petal.y = -18; petal.x = Math.random() * this.width; }
        else if (petal.y < -24) { petal.y = this.height + 18; petal.x = Math.random() * this.width; }
        this.paintPetal(petal, influence);
      }
    },
    animate: function (time) {
      const elapsed = this.lastFrame ? time - this.lastFrame : 16.7;
      const delta = Math.max(.5, Math.min(2, elapsed / 16.7));
      this.lastFrame = time;
      this.windX *= Math.pow(.94, delta);
      this.windY *= Math.pow(.94, delta);
      this.paint(time, delta);
      requestAnimationFrame((nextTime) => this.animate(nextTime));
    }
  };
  petalField = field;
  field.resize();
  window.addEventListener("resize", function () { field.resize(); }, { passive: true });
  if (!reduceMotion) requestAnimationFrame((time) => field.animate(time));
}

renderPage();
initPetalField();
requestAnimationFrame(animateCursor);



