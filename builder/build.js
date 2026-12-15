const fs = require('fs');
const path = require('path');

const CONFIG = require('../site.config.js');
const SERVICES = require('./data/services.js');
const DOCTORS = require('./data/doctors.js');
const EQUIPMENT = require('./data/equipment.js');
const TESTIMONIALS = require('./data/testimonials.js');
const AREAS = require('./data/areas.js');
const BLOG_POSTS = require('./data/blog.js');
const JOBS = require('./data/jobs.js');
const CONDITIONS = require('./data/conditions.js');

const { renderMasterLayout } = require('./templates/layout.js');
const { renderHomePage } = require('./templates/homepage.js');
const { renderServicesOverview, renderServiceDetailPage } = require('./templates/services_pages.js');
const { renderConditionsOverview, renderConditionPage } = require('./templates/conditions_pages.js');
const { renderDoctorsPage } = require('./templates/doctors_page.js');
const { renderEquipmentPage } = require('./templates/equipment_page.js');
const { renderAreasOverview, renderAreaDetailPage } = require('./templates/areas_pages.js');
const { renderPricingPage } = require('./templates/pricing_page.js');
const { renderReviewsPage } = require('./templates/reviews_page.js');
const { renderBookPage } = require('./templates/book_page.js');
const { renderContactPage } = require('./templates/contact_page.js');
const { renderBlogOverview, renderBlogPost } = require('./templates/blog_pages.js');
const { renderAboutPage } = require('./templates/about_page.js');
const { renderCareersOverview, renderJobDetailPage, buildJobPostingSchema, CAREERS_POSTER } = require('./templates/careers_pages.js');
const {
  renderPrivacyPolicy,
  renderDeleteAccount,
  renderTermsAndConditions,
  renderRefundPolicy,
  renderMedicalDisclaimer,
  render404Page
} = require('./templates/policy_pages.js');
const { renderSitemapPage } = require('./templates/sitemap_page.js');
const { TOOLS, GUIDE, renderToolsHub, renderGuide } = require('./templates/tools_pages.js');

// Root output directory
const ROOT_DIR = path.resolve(__dirname, '..');

// Check unresolved placeholders
const unresolvedPlaceholders = [];
if (CONFIG.email && CONFIG.email.includes('[')) unresolvedPlaceholders.push(`email: ${CONFIG.email}`);
if (CONFIG.socialLinks.facebook && CONFIG.socialLinks.facebook.includes('[')) unresolvedPlaceholders.push(`socialLinks.facebook: ${CONFIG.socialLinks.facebook}`);
if (CONFIG.socialLinks.instagram && CONFIG.socialLinks.instagram.includes('[')) unresolvedPlaceholders.push(`socialLinks.instagram: ${CONFIG.socialLinks.instagram}`);
if (CONFIG.ga4Id && CONFIG.ga4Id.includes('[')) unresolvedPlaceholders.push(`ga4Id: ${CONFIG.ga4Id}`);
if (CONFIG.metaPixelId && CONFIG.metaPixelId.includes('[')) unresolvedPlaceholders.push(`metaPixelId: ${CONFIG.metaPixelId}`);
if (CONFIG.googleReviewLink && CONFIG.googleReviewLink.includes('[')) unresolvedPlaceholders.push(`googleReviewLink: ${CONFIG.googleReviewLink}`);

if (unresolvedPlaceholders.length > 0) {
  console.warn('\n⚠️  BUILD WARNING: The following placeholders remain unresolved in site.config.js:');
  unresolvedPlaceholders.forEach(p => console.warn(`   - ${p}`));
  console.warn('   (These placeholders are safely omitted from public HTML and schema.org markup)\n');
}

// Helper to write files with directory creation
function writeHtml(relPath, htmlContent) {
  const fullPath = path.join(ROOT_DIR, relPath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(fullPath, htmlContent, 'utf-8');
  console.log(`Generated: ${relPath}`);
}

// Generate FAQ Schema
function buildFaqSchema(faqs) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  };
}

// Track all generated URLs for sitemap.xml
const sitemapEntries = [];

// Pages whose content last changed on a known date. Google only trusts lastmod when it
// tracks real changes, so pages keep their own date instead of all moving on every build.
const DEFAULT_LASTMOD = "2026-10-21";
const CONTENT_UPDATED = "2026-10-22";
const TOOLS_DATE = "2026-11-29"; // free tools, new guides, review strips and tool links added
const CONDITIONS_DATE = "2026-11-17"; // condition landing pages added // related-guide and nearby-area links added

function registerSitemap(url, priority = "0.8", changefreq = "weekly", lastmod = DEFAULT_LASTMOD) {
  sitemapEntries.push({
    url: `${CONFIG.siteUrl}${url}`,
    lastmod,
    priority,
    changefreq
  });
}

console.log("=== STARTING FULL MULTI-PAGE SITE GENERATION ===");

// 1. HOMEPAGE
const homeFaqs = [
  {
    q: "Are the visiting nurses and staff medically certified?",
    a: "Yes, 100%. All nursing attendants and clinical officers at Srinika Medisurge are certified professionals (GNM/B.Sc Nursing) trained in clinical hygiene, sterile catheterization, painless injection administration, and surgical dressing under the direct oversight of Dr. Piyush Saxena."
  },
  {
    q: "How fast can a nurse reach my house in Lucknow?",
    a: "In Gomti Nagar, Gomti Nagar Extension, and Vibhuti Khand, our average arrival time is 15 to 25 minutes. For other areas like Indira Nagar, Hazratganj, and Mahanagar, arrival is typically within 30 to 45 minutes."
  },
  {
    q: "Do you bring the required medicines and equipment?",
    a: "Our team carries complete sterile consumable kits (sterile gloves, Betadine, gauze, surgical tape, syringes, normal saline, catheter packs). Specific prescribed medicines should be available at home or can be arranged upon prior prescription confirmation."
  },
  {
    q: "Is Dr. Piyush Saxena available for telephonic consultation before visits?",
    a: "Yes. You can directly call +91 8931985484 to explain the patient's condition, surgical history, or immediate symptoms. Dr. Piyush Saxena ensures the exact care requirements are clearly understood before dispatching staff."
  },
  {
    q: "Are home medical services available at night or on weekends?",
    a: "Yes, Srinika Medisurge provides 24/7 on-call emergency doorstep coverage across all 7 days of the week, including holidays and night hours."
  }
];

const homeHtml = renderMasterLayout({
  title: "Home Nursing & Doctor at Home in Lucknow | Srinika Medisurge",
  metaDescription: "Doorstep healthcare & home nursing in Gomti Nagar, Lucknow by Dr. Piyush Saxena. Catheterization, IV drips & wound dressing. Call +91 96530 01359.",
  canonicalUrl: "/",
  currentPath: "/",
  schema: buildFaqSchema(homeFaqs),
  content: renderHomePage()
});
writeHtml("index.html", homeHtml);
registerSitemap("/", "1.0", "daily", TOOLS_DATE);

// 2. SERVICES OVERVIEW
const servicesOverviewHtml = renderMasterLayout({
  title: "Doorstep Healthcare & Nursing Services in Lucknow | Srinika",
  metaDescription: "Explore all doorstep healthcare & nursing services in Lucknow by Srinika Medisurge: Doctor visits, catheterization, wound dressing, IV drips, BiPAP & elderly care.",
  canonicalUrl: "/services/",
  currentPath: "/services/",
  breadcrumbs: [
    { name: "Services", url: "/services/" }
  ],
  content: renderServicesOverview()
});
writeHtml("services/index.html", servicesOverviewHtml);
registerSitemap("/services/", "0.9", "weekly");

// 3. INDIVIDUAL SERVICE PAGES (11 Pages)
SERVICES.forEach(service => {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalProcedure", "Service"],
        "@id": `${CONFIG.siteUrl}/services/${service.slug}/#service`,
        "name": service.title,
        "description": service.summary,
        "provider": {
          "@type": "MedicalBusiness",
          "name": CONFIG.brandName,
          "telephone": CONFIG.phoneTel,
          "url": CONFIG.siteUrl
        },
        "areaServed": {
          "@type": "City",
          "name": "Lucknow"
        }
      },
      buildFaqSchema(service.faqs)
    ].filter(Boolean)
  };

  const servicePageHtml = renderMasterLayout({
    title: service.metaTitle,
    metaDescription: service.metaDescription,
    canonicalUrl: `/services/${service.slug}/`,
    currentPath: `/services/${service.slug}/`,
    breadcrumbs: [
      { name: "Services", url: "/services/" },
      { name: service.shortTitle, url: `/services/${service.slug}/` }
    ],
    schema: serviceSchema,
    content: renderServiceDetailPage(service)
  });

  writeHtml(`services/${service.slug}/index.html`, servicePageHtml);
  registerSitemap(`/services/${service.slug}/`, "0.9", "weekly", service.dateModified || TOOLS_DATE);
});

// 3b. CONDITION LANDING PAGES (/conditions/)
const conditionsOverviewHtml = renderMasterLayout({
  title: "Home Care by Patient Condition in Lucknow | Srinika Medisurge",
  metaDescription: "Home care for stroke, post-surgery, bedridden, elderly, dementia and cancer patients in Lucknow. Nurses, attendants, physiotherapy and doctor visits. Call +91 96530 01359.",
  canonicalUrl: "/conditions/",
  currentPath: "/conditions/",
  breadcrumbs: [
    { name: "Care by Condition", url: "/conditions/" }
  ],
  content: renderConditionsOverview()
});
writeHtml("conditions/index.html", conditionsOverviewHtml);
registerSitemap("/conditions/", "0.9", "weekly", CONDITIONS_DATE);

CONDITIONS.forEach(c => {
  const conditionSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${CONFIG.siteUrl}/conditions/${c.slug}/#webpage`,
        "name": c.title,
        "description": c.metaDescription,
        "inLanguage": "en-IN",
        "about": { "@type": "MedicalCondition", "name": c.name },
        "provider": {
          "@type": "MedicalBusiness",
          "name": CONFIG.brandName,
          "telephone": CONFIG.phoneTel,
          "url": CONFIG.siteUrl
        },
        "areaServed": { "@type": "City", "name": "Lucknow" }
      },
      buildFaqSchema(c.faqs)
    ].filter(Boolean)
  };

  const conditionHtml = renderMasterLayout({
    title: c.metaTitle,
    metaDescription: c.metaDescription,
    canonicalUrl: `/conditions/${c.slug}/`,
    currentPath: `/conditions/${c.slug}/`,
    breadcrumbs: [
      { name: "Care by Condition", url: "/conditions/" },
      { name: c.shortTitle, url: `/conditions/${c.slug}/` }
    ],
    schema: conditionSchema,
    content: renderConditionPage(c)
  });

  writeHtml(`conditions/${c.slug}/index.html`, conditionHtml);
  registerSitemap(`/conditions/${c.slug}/`, "0.9", "weekly", CONDITIONS_DATE);
});

// 4. DOCTORS PAGE
const doctorsSchema = {
  "@context": "https://schema.org",
  "@graph": DOCTORS.map(doc => ({
    "@type": "Physician",
    "name": doc.name,
    "jobTitle": doc.role,
    "medicalSpecialty": doc.schemaSpecialty,
    "description": doc.bio,
    "image": `${CONFIG.siteUrl}/${doc.image}`,
    "telephone": doc.id === "dr-piyush-saxena" ? CONFIG.drPiyushPhoneTel : CONFIG.businessPhoneTel,
    "worksFor": {
      "@type": "MedicalBusiness",
      "name": CONFIG.brandName,
      "telephone": CONFIG.businessPhoneTel
    }
  }))
};

const doctorsHtml = renderMasterLayout({
  title: "Doctors for Home Visit & Online Consult, Lucknow | Srinika",
  metaDescription: "Meet the doctors who do home visits and online consults in Lucknow: Dr. Piyush Saxena, Dr. Harshit Nigam (MD) and team. Call +91 96530 01359.",
  canonicalUrl: "/doctors/",
  currentPath: "/doctors/",
  breadcrumbs: [
    { name: "Doctors", url: "/doctors/" }
  ],
  schema: doctorsSchema,
  content: renderDoctorsPage()
});
writeHtml("doctors/index.html", doctorsHtml);
registerSitemap("/doctors/", "0.8", "monthly");

// 5. EQUIPMENT PAGE
const equipmentHtml = renderMasterLayout({
  title: "Medical Equipment on Rent in Lucknow | BiPAP, Oxygen, Bed",
  metaDescription: "Medical equipment on rent in Lucknow: BiPAP, oxygen concentrators, hospital beds, wheelchairs, walkers, air mattresses and nebulizers. Call +91 96530 01359.",
  canonicalUrl: "/equipment/",
  currentPath: "/equipment/",
  breadcrumbs: [
    { name: "Equipment", url: "/equipment/" }
  ],
  content: renderEquipmentPage()
});
writeHtml("equipment/index.html", equipmentHtml);
registerSitemap("/equipment/", "0.8", "weekly");

// 6. AREAS OVERVIEW
const areasOverviewHtml = renderMasterLayout({
  title: "Areas Served in Lucknow | Home Nursing & Doctor Visits",
  metaDescription: "Doorstep medical & nursing coverage across Lucknow: Gomti Nagar (15-25 min), Extension, Vibhuti Khand, Indira Nagar, Hazratganj, Mahanagar & Aliganj.",
  canonicalUrl: "/areas/",
  currentPath: "/areas/",
  breadcrumbs: [
    { name: "Areas", url: "/areas/" }
  ],
  content: renderAreasOverview()
});
writeHtml("areas/index.html", areasOverviewHtml);
registerSitemap("/areas/", "0.8", "weekly");

// 7. INDIVIDUAL AREA PAGES (10 Pages)
AREAS.forEach(area => {
  const areaSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalBusiness",
        "name": `${CONFIG.brandName} - ${area.name}`,
        "description": area.intro,
        "telephone": CONFIG.phoneTel,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": CONFIG.address.street,
          "addressLocality": "Lucknow",
          "addressRegion": "Uttar Pradesh",
          "postalCode": "226010",
          "addressCountry": "IN"
        },
        "areaServed": {
          "@type": "AdministrativeArea",
          "name": area.name
        }
      },
      buildFaqSchema(area.faqs)
    ].filter(Boolean)
  };

  const areaPageHtml = renderMasterLayout({
    title: area.metaTitle,
    metaDescription: area.metaDescription,
    canonicalUrl: `/areas/${area.slug}/`,
    currentPath: `/areas/${area.slug}/`,
    breadcrumbs: [
      { name: "Areas", url: "/areas/" },
      { name: area.name, url: `/areas/${area.slug}/` }
    ],
    schema: areaSchema,
    content: renderAreaDetailPage(area)
  });

  writeHtml(`areas/${area.slug}/index.html`, areaPageHtml);
  registerSitemap(`/areas/${area.slug}/`, "0.8", "weekly", CONTENT_UPDATED);
});

// 8. PRICING PAGE
const pricingHtml = renderMasterLayout({
  title: "Home Nursing & Doctor Visit Charges Lucknow | Get a Quote",
  metaDescription: "Doorstep doctor visit, nursing, physiotherapy, dressing, catheter care and equipment rental charges in Lucknow. Get the exact price on WhatsApp or call +91 96530 01359.",
  canonicalUrl: "/pricing/",
  currentPath: "/pricing/",
  breadcrumbs: [
    { name: "Pricing", url: "/pricing/" }
  ],
  content: renderPricingPage()
});
writeHtml("pricing/index.html", pricingHtml);
registerSitemap("/pricing/", "0.8", "weekly");

// 9. REVIEWS PAGE
// NOTE: Schema TODO: Do NOT add aggregateRating/Review schema unless a real verifiable Google/Practo review profile source link is plugged in.
const reviewsHtml = renderMasterLayout({
  title: "Patient Reviews & Testimonials Lucknow | Srinika Medisurge",
  metaDescription: "Verified patient reviews and stories for Srinika Medisurge Lucknow. 4.9★ rating by families in Gomti Nagar, Indira Nagar & Vibhuti Khand. Read real experiences.",
  canonicalUrl: "/reviews/",
  currentPath: "/reviews/",
  breadcrumbs: [
    { name: "Reviews", url: "/reviews/" }
  ],
  content: renderReviewsPage()
});
writeHtml("reviews/index.html", reviewsHtml);
registerSitemap("/reviews/", "0.8", "weekly");

// 10. BOOK VISIT / ONLINE CONSULTATION PAGE
const bookHtml = renderMasterLayout({
  title: "Book Doorstep Visit or Online Consultation | Srinika Lucknow",
  metaDescription: "Book doorstep medical care or online doctor consultation in Lucknow. 30-45 min rapid nursing dispatch or online video consult with Dr. Piyush Saxena.",
  canonicalUrl: "/book/",
  currentPath: "/book/",
  includeRazorpay: false,
  breadcrumbs: [
    { name: "Book Visit", url: "/book/" }
  ],
  content: renderBookPage()
});
writeHtml("book/index.html", bookHtml);
registerSitemap("/book/", "0.9", "weekly");

// 11. CONTACT PAGE
const contactHtml = renderMasterLayout({
  title: "Contact Srinika Medisurge Lucknow | Call or WhatsApp 24/7",
  metaDescription: "Call or WhatsApp Srinika Medisurge, open 24/7, Gomti Nagar, Lucknow. A doctor or nurse reaches you in 30-45 minutes. +91 96530 01359.",
  canonicalUrl: "/contact/",
  currentPath: "/contact/",
  breadcrumbs: [
    { name: "Contact", url: "/contact/" }
  ],
  content: renderContactPage()
});
writeHtml("contact/index.html", contactHtml);
registerSitemap("/contact/", "0.8", "monthly");

// 12. BLOG OVERVIEW
const blogOverviewHtml = renderMasterLayout({
  title: "Healthcare Blog & Medical Recovery Guides | Srinika Lucknow",
  metaDescription: "Doctor-reviewed home care guides for Lucknow families: dengue care, bedsore prevention, hospital discharge, catheter care, wound dressing, BiPAP & physiotherapy.",
  canonicalUrl: "/blog/",
  currentPath: "/blog/",
  breadcrumbs: [
    { name: "Blog", url: "/blog/" }
  ],
  content: renderBlogOverview()
});
writeHtml("blog/index.html", blogOverviewHtml);
registerSitemap("/blog/", "0.8", "weekly", TOOLS_DATE);

// 13. INDIVIDUAL BLOG POSTS
// Every post page gained related-service and related-article links on CONTENT_UPDATED.
function postModified(post) {
  const own = post.dateModified || post.date;
  return own > TOOLS_DATE ? own : TOOLS_DATE;
}

const reviewer = DOCTORS.find(d => d.id === "dr-piyush-saxena");

BLOG_POSTS.forEach(post => {
  const blogSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.metaDescription,
        "image": `${CONFIG.siteUrl}/assets/images/logo.png`,
        "inLanguage": post.lang || "en-IN",
        "articleSection": post.category,
        "datePublished": post.date,
        "dateModified": post.dateModified || post.date,
        "author": {
          "@type": "Organization",
          "name": post.author,
          "url": CONFIG.siteUrl
        },
        "publisher": {
          "@id": `${CONFIG.siteUrl}/#organization`,
          "@type": "MedicalBusiness",
          "name": CONFIG.brandName,
          "logo": {
            "@type": "ImageObject",
            "url": `${CONFIG.siteUrl}/assets/images/logo.png`
          }
        },
        "mainEntityOfPage": `${CONFIG.siteUrl}/blog/${post.slug}/`
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${CONFIG.siteUrl}/blog/${post.slug}/#webpage`,
        "url": `${CONFIG.siteUrl}/blog/${post.slug}/`,
        "name": post.title,
        "audience": { "@type": "MedicalAudience", "audienceType": "Patient" },
        "lastReviewed": post.dateModified || post.date,
        "reviewedBy": {
          "@type": "Person",
          "name": reviewer.name,
          "jobTitle": reviewer.role,
          "image": `${CONFIG.siteUrl}/${reviewer.image}`,
          "url": `${CONFIG.siteUrl}/doctors/`
        }
      },
      buildFaqSchema(post.faqs)
    ].filter(Boolean)
  };

  const postHtml = renderMasterLayout({
    title: post.metaTitle,
    metaDescription: post.metaDescription,
    canonicalUrl: `/blog/${post.slug}/`,
    currentPath: `/blog/${post.slug}/`,
    breadcrumbs: [
      { name: "Blog", url: "/blog/" },
      { name: post.shortTitle, url: `/blog/${post.slug}/` }
    ],
    schema: blogSchema,
    ogType: "article",
    lang: post.lang || "en-IN",
    ogLocale: post.lang === "hi-IN" ? "hi_IN" : "en_IN",
    articleMeta: { published: post.date, modified: post.dateModified || post.date, section: post.category },
    content: renderBlogPost(post)
  });

  writeHtml(`blog/${post.slug}/index.html`, postHtml);
  registerSitemap(`/blog/${post.slug}/`, "0.7", "monthly", postModified(post));
});

// 13b. FREE TOOLS (/tools/) + printable guide
const toolsHubHtml = renderMasterLayout({
  title: "Free Health Tools & Home Care Guide | Srinika Lucknow",
  metaDescription: "Free vitals checker, BMI calculator, bedsore risk checker, home care needs finder and a printable patient care guide from Srinika Medisurge, Lucknow.",
  canonicalUrl: "/tools/",
  currentPath: "/tools/",
  breadcrumbs: [{ name: "Free Tools", url: "/tools/" }],
  content: renderToolsHub()
});
writeHtml("tools/index.html", toolsHubHtml);
registerSitemap("/tools/", "0.8", "monthly", TOOLS_DATE);

TOOLS.forEach(tool => {
  const toolSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${CONFIG.siteUrl}/tools/${tool.slug}/#tool`,
        "name": tool.schemaName,
        "url": `${CONFIG.siteUrl}/tools/${tool.slug}/`,
        "description": tool.metaDescription,
        "applicationCategory": "HealthApplication",
        "operatingSystem": "Any (web browser)",
        "inLanguage": "en-IN",
        "isAccessibleForFree": true,
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
        "publisher": { "@id": `${CONFIG.siteUrl}/#organization` }
      },
      { "@type": "MedicalWebPage", "name": tool.schemaName, "url": `${CONFIG.siteUrl}/tools/${tool.slug}/`, "audience": { "@type": "MedicalAudience", "audienceType": "Patient" }, "reviewedBy": { "@type": "Person", "name": reviewer.name, "jobTitle": reviewer.role, "url": `${CONFIG.siteUrl}/doctors/` } }
    ]
  };
  const toolHtml = renderMasterLayout({
    title: tool.title,
    metaDescription: tool.metaDescription,
    canonicalUrl: `/tools/${tool.slug}/`,
    currentPath: `/tools/${tool.slug}/`,
    breadcrumbs: [
      { name: "Free Tools", url: "/tools/" },
      { name: tool.name, url: `/tools/${tool.slug}/` }
    ],
    schema: toolSchema,
    content: tool.render()
  });
  writeHtml(`tools/${tool.slug}/index.html`, toolHtml);
  registerSitemap(`/tools/${tool.slug}/`, "0.8", "monthly", tool.dateModified || TOOLS_DATE);
});

const guideHtml = renderMasterLayout({
  title: GUIDE.title,
  metaDescription: GUIDE.metaDescription,
  canonicalUrl: `/tools/${GUIDE.slug}/`,
  currentPath: `/tools/${GUIDE.slug}/`,
  breadcrumbs: [
    { name: "Free Tools", url: "/tools/" },
    { name: "Home Care Guide", url: `/tools/${GUIDE.slug}/` }
  ],
  schema: {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Home Patient Care Guide and Checklist",
    "description": GUIDE.metaDescription,
    "inLanguage": "en-IN",
    "datePublished": TOOLS_DATE,
    "dateModified": TOOLS_DATE,
    "author": { "@type": "Organization", "name": CONFIG.brandName, "url": CONFIG.siteUrl },
    "publisher": { "@id": `${CONFIG.siteUrl}/#organization` },
    "mainEntityOfPage": `${CONFIG.siteUrl}/tools/${GUIDE.slug}/`
  },
  content: renderGuide()
});
writeHtml(`tools/${GUIDE.slug}/index.html`, guideHtml);
registerSitemap(`/tools/${GUIDE.slug}/`, "0.8", "monthly", TOOLS_DATE);

// 14. ABOUT PAGE
const aboutHtml = renderMasterLayout({
  title: "About Srinika Medisurge Lucknow | Dr. Piyush Saxena Story",
  metaDescription: "Learn how Dr. Piyush Saxena founded Srinika Medisurge to deliver compassionate, sterile doorstep healthcare in Lucknow without exhausting hospital queues.",
  canonicalUrl: "/about/",
  currentPath: "/about/",
  breadcrumbs: [
    { name: "About Us", url: "/about/" }
  ],
  content: renderAboutPage()
});
writeHtml("about/index.html", aboutHtml);
registerSitemap("/about/", "0.8", "monthly");

// 14b. CAREERS PAGES (overview + one page per opening so each carries its own JobPosting schema)
const careersHtml = renderMasterLayout({
  title: "GDA Staff Jobs in Lucknow | Careers at Srinika Medisurge",
  metaDescription: "Srinika Medisurge is hiring Senior GDA Staff and GDA attendants for full-time and part-time home patient care across Lucknow. Apply on WhatsApp in 1 minute.",
  canonicalUrl: "/careers/",
  currentPath: "/careers/",
  ogImage: `${CONFIG.siteUrl}${CAREERS_POSTER.src}`,
  ogImageWidth: CAREERS_POSTER.width,
  ogImageHeight: CAREERS_POSTER.height,
  breadcrumbs: [{ name: "Careers", url: "/careers/" }],
  content: renderCareersOverview()
});
writeHtml("careers/index.html", careersHtml);
registerSitemap("/careers/", "0.7", "weekly", "2026-10-26");

JOBS.forEach(job => {
  const jobHtml = renderMasterLayout({
    title: job.seoTitle,
    metaDescription: job.metaDescription,
    canonicalUrl: `/careers/${job.slug}/`,
    ogImage: `${CONFIG.siteUrl}${CAREERS_POSTER.src}`,
    ogImageWidth: CAREERS_POSTER.width,
    ogImageHeight: CAREERS_POSTER.height,
    currentPath: `/careers/${job.slug}/`,
    breadcrumbs: [
      { name: "Careers", url: "/careers/" },
      { name: job.title, url: `/careers/${job.slug}/` }
    ],
    schema: buildJobPostingSchema(job),
    content: renderJobDetailPage(job)
  });
  writeHtml(`careers/${job.slug}/index.html`, jobHtml);
  registerSitemap(`/careers/${job.slug}/`, "0.6", "weekly", job.datePosted);
});

// 15. TRUST & LEGAL POLICY PAGES
const privacyHtml = renderMasterLayout({
  title: "Privacy Policy | Srinika Medisurge Lucknow",
  metaDescription: "Privacy Policy for Srinika Medisurge: How we collect, store, and protect patient medical data, prescriptions, and personal contact details in Lucknow.",
  canonicalUrl: "/privacy-policy/",
  currentPath: "/privacy-policy/",
  breadcrumbs: [{ name: "Privacy Policy", url: "/privacy-policy/" }],
  content: renderPrivacyPolicy()
});
writeHtml("privacy-policy/index.html", privacyHtml);
registerSitemap("/privacy-policy/", "0.4", "yearly");

const deleteAccountHtml = renderMasterLayout({
  title: "Delete Your Account | Srinika Medisurge",
  metaDescription: "How to delete your Srinika Medisurge patient app account and the profile data saved with it.",
  canonicalUrl: "/delete-account/",
  currentPath: "/delete-account/",
  breadcrumbs: [{ name: "Delete Account", url: "/delete-account/" }],
  content: renderDeleteAccount()
});
writeHtml("delete-account/index.html", deleteAccountHtml);
registerSitemap("/delete-account/", "0.3", "yearly");

const termsHtml = renderMasterLayout({
  title: "Terms and Conditions | Srinika Medisurge Lucknow",
  metaDescription: "Terms and Conditions governing doorstep clinical healthcare, home nursing, medical equipment rentals, and online teleconsultations in Lucknow.",
  canonicalUrl: "/terms-and-conditions/",
  currentPath: "/terms-and-conditions/",
  breadcrumbs: [{ name: "Terms & Conditions", url: "/terms-and-conditions/" }],
  content: renderTermsAndConditions()
});
writeHtml("terms-and-conditions/index.html", termsHtml);
registerSitemap("/terms-and-conditions/", "0.4", "yearly");

const refundHtml = renderMasterLayout({
  title: "Refund and Cancellation Policy | Srinika Medisurge",
  metaDescription: "Refund and cancellation guidelines for online doctor video consultations and doorstep medical nursing visits in Lucknow.",
  canonicalUrl: "/refund-and-cancellation-policy/",
  currentPath: "/refund-and-cancellation-policy/",
  breadcrumbs: [{ name: "Refund Policy", url: "/refund-and-cancellation-policy/" }],
  content: renderRefundPolicy()
});
writeHtml("refund-and-cancellation-policy/index.html", refundHtml);
registerSitemap("/refund-and-cancellation-policy/", "0.4", "yearly");

const disclaimerHtml = renderMasterLayout({
  title: "Medical Disclaimer | Srinika Medisurge Lucknow",
  metaDescription: "Clinical and medical disclaimer for Srinika Medisurge: Important information on emergency 108 protocol, home care limitations, and telemedicine guidelines.",
  canonicalUrl: "/medical-disclaimer/",
  currentPath: "/medical-disclaimer/",
  breadcrumbs: [{ name: "Medical Disclaimer", url: "/medical-disclaimer/" }],
  content: renderMedicalDisclaimer()
});
writeHtml("medical-disclaimer/index.html", disclaimerHtml);
registerSitemap("/medical-disclaimer/", "0.4", "yearly");

// 16. HTML SITEMAP PAGE
const sitemapPageHtml = renderMasterLayout({
  title: "Site Map | Srinika Medisurge",
  metaDescription: "Structured sitemap of all pages, doorstep clinical services, doctor directory, Lucknow area guides, and health blog articles on Srinika Medisurge.",
  canonicalUrl: "/sitemap/",
  currentPath: "/sitemap/",
  breadcrumbs: [{ name: "Sitemap", url: "/sitemap/" }],
  content: renderSitemapPage()
});
writeHtml("sitemap/index.html", sitemapPageHtml);
registerSitemap("/sitemap/", "0.3", "monthly", CONTENT_UPDATED);

// 17. CUSTOM 404 PAGE (with noindex)
const notFoundHtml = renderMasterLayout({
  title: "404 - Page Not Found | Srinika Medisurge Lucknow",
  metaDescription: "The requested page was not found. Browse Srinika Medisurge doorstep healthcare services, doctors, and pricing in Lucknow.",
  canonicalUrl: "/404.html",
  currentPath: "/404.html",
  noindex: true,
  content: render404Page()
});
writeHtml("404.html", notFoundHtml);

// 17. SITEMAP.XML
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(e => `  <url>
    <loc>${e.url}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`).join('\n')}
</urlset>`;
fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
console.log(`Generated: sitemap.xml (${sitemapEntries.length} URLs)`);

// 18. ROBOTS.TXT
const robotsTxt = `User-agent: *
Allow: /

# Disallow confirmation / payment thank-you query states and test paths
Disallow: /book/thank-you*
Disallow: /book/confirmation*
Disallow: /admin/
Disallow: /scratch/
Disallow: /builder/

Sitemap: ${CONFIG.siteUrl}/sitemap.xml
`;
fs.writeFileSync(path.join(ROOT_DIR, 'robots.txt'), robotsTxt, 'utf-8');
console.log("Generated: robots.txt");

// 19. VERCEL.JSON
const vercelConfig = {
  "cleanUrls": true,
  "trailingSlash": true,
  "redirects": [
    {
      "source": "/:path*",
      "has": [
        {
          "type": "host",
          "value": "www.srinikamedisurge.in"
        }
      ],
      "destination": "https://srinikamedisurge.in/:path*",
      "permanent": true
    }
  ]
};
fs.writeFileSync(path.join(ROOT_DIR, 'vercel.json'), JSON.stringify(vercelConfig, null, 2), 'utf-8');
console.log("Updated: vercel.json (with cleanUrls and trailingSlash)");

console.log("=== SITE GENERATION COMPLETED SUCCESSFULLY ===");
