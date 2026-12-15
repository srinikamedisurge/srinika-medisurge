const CONFIG = require('../../site.config.js');
const BLOG_POSTS = require('../data/blog.js');
const SERVICES = require('../data/services.js');
const { askPriceText, askPriceLink, askPriceBox } = require('./ask_price.js');

// Newest first, so fresh articles get the most prominent links.
const POSTS_BY_DATE = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));

// Up to `limit` other posts, same category first, then newest.
function relatedPosts(post, limit = 3) {
  // Same-language posts first, so Hindi readers are sent to Hindi guides and vice versa.
  const lang = post.lang || 'en-IN';
  const sameLang = POSTS_BY_DATE.filter(p => p.slug !== post.slug && (p.lang || 'en-IN') === lang);
  const otherLang = POSTS_BY_DATE.filter(p => p.slug !== post.slug && (p.lang || 'en-IN') !== lang);
  const others = [...sameLang, ...otherLang];
  const sameCategory = others.filter(p => p.category === post.category);
  const rest = others.filter(p => p.category !== post.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

function renderBlogOverview() {
  return `
    <div class="bg-gradient-to-b from-brand-50 to-white py-12 sm:py-16 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span class="text-xs font-bold text-sky-600 uppercase tracking-wider bg-sky-100 px-3.5 py-1.5 rounded-full border border-sky-200">
          Medical Guides & Health Tips
        </span>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-heading mt-4 mb-4">
          Doorstep Healthcare & Nursing Blog
        </h1>
        <p class="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Expert healthcare advice, clinical recovery guides, and patient care insights written by the Srinika Medisurge medical team under Dr. Piyush Saxena.
        </p>
      </div>
    </div>

    <div class="py-12 sm:py-20 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          ${POSTS_BY_DATE.map(post => `
            <article class="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between group">
              <div>
                <div class="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span class="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 font-bold border border-sky-100">
                    ${post.category}
                  </span>
                  <span><i class="fa-regular fa-clock mr-1"></i>${post.readTime}</span>
                </div>

                <h2 class="text-xl font-bold text-slate-900 group-hover:text-sky-600 transition font-heading mb-3">
                  <a href="/blog/${post.slug}/" class="hover:underline">${post.title}</a>
                </h2>

                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  ${post.excerpt}
                </p>
              </div>

              <div class="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span class="text-slate-500 font-medium">${post.date}</span>
                <a href="/blog/${post.slug}/" class="font-bold text-sky-600 group-hover:text-sky-800 inline-flex items-center gap-1">
                  <span>Read Article</span>
                  <i class="fa-solid fa-arrow-right text-[10px]"></i>
                </a>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function relatedServicesOf(post) {
  return (post.relatedServices || [])
    .map(slug => SERVICES.find(s => s.slug === slug))
    .filter(Boolean);
}

const HI = {
  author: 'लेखक', reviewed: 'चिकित्सकीय समीक्षा', updated: 'अपडेट', faq: 'अक्सर पूछे जाने वाले सवाल',
  relServices: 'लखनऊ में संबंधित होम केयर सेवाएँ', more: 'और होम केयर गाइड',
  ctaH: 'लखनऊ में घर पर इलाज और नर्सिंग चाहिए?',
  ctaP: 'हमारी नर्सिंग टीम और डॉक्टर 30-45 मिनट में आपके घर पहुँचते हैं। सौम्य देखभाल, 100% स्टेराइल सामान और अस्पताल जाने की भागदौड़ नहीं।',
  book: 'डॉक्टर / नर्स बुक करें', wa: 'WhatsApp पर डॉक्टर से बात करें', call: 'कॉल करें'
};
const EN = {
  author: 'Author', reviewed: 'Medically reviewed by', updated: 'Updated', faq: 'Frequently Asked Questions',
  relServices: 'Related Doorstep Services in Lucknow', more: 'More Home Care Guides',
  ctaH: 'Need Expert Healthcare at Home in Lucknow?',
  ctaP: 'Our qualified nursing team and doctors reach your residence within 30-45 minutes. Gentle care, 100% sterile consumables, and zero travel stress.',
  book: 'Book Doorstep Visit', wa: 'WhatsApp Doctor', call: 'Call'
};

// English guide <-> Hindi guide on the same topic. Shown as a "read in the other language" box.
const LANG_PAIRS = [
  ["bedsore-prevention-bedridden-patient-home", "bistar-par-pade-mareez-ki-dekhbhal-ghar-par"],
  ["urinary-catheter-care-at-home-dos-donts", "urine-catheter-ghar-par-dekhbhal"],
  ["post-surgery-wound-dressing-at-home", "ghar-par-ghav-ki-dressing-kaise-karein"],
  ["how-to-choose-home-nurse-attendant-lucknow", "ghar-par-nurse-lucknow-kaise-book-karein"],
  ["doorstep-doctor-visit-vs-hospital-opd-elderly", "ghar-par-doctor-kaise-bulayein-lucknow"],
  ["winter-care-elderly-lucknow-cold-chest-infection", "buzurgon-ki-dekhbhal-ghar-par-lucknow"],
  ["how-to-use-pulse-oximeter-at-home-correctly", "pulse-oximeter-ghar-par-kaise-use-karein"],
  ["oxygen-concentrator-at-home-safety-lucknow", "oxygen-concentrator-ghar-par-sawdhaniyan"],
  ["bp-and-sugar-monitoring-at-home-for-elderly", "bp-sugar-ghar-par-check-buzurg"]
];

// Free tools that sit next to a guide (shown as a "try the free tool" box).
const TOOL_INFO = {
  "vitals-checker": { name: "Vitals Reference Checker", nameHi: "वाइटल्स रेफरेंस चेकर", d: "Compare SpO2, pulse, BP, temperature and sugar readings with common adult ranges.", dHi: "SpO2, नब्ज़, BP, तापमान और शुगर की रीडिंग को सामान्य सीमा से मिलाएँ।", icon: "fa-heart-pulse" },
  "bedsore-risk-checker": { name: "Bedsore Risk Checker", nameHi: "बेडसोर रिस्क चेकर", d: "Nine quick questions to see how closely the skin needs watching.", dHi: "नौ सवालों में जानें कि त्वचा पर कितना ध्यान देना है।", icon: "fa-bed-pulse" },
  "home-care-needs-finder": { name: "Home Care Needs Finder", nameHi: "होम केयर नीड्स फ़ाइंडर", d: "Nurse, attendant, physio or doctor? See what fits your patient.", dHi: "नर्स, अटेंडेंट, फ़िज़ियो या डॉक्टर? देखें मरीज़ को क्या चाहिए।", icon: "fa-user-nurse" },
  "bmi-calculator": { name: "BMI Calculator (Indian cut-offs)", nameHi: "BMI कैलकुलेटर", d: "Find BMI and healthy weight range using Indian cut-offs.", dHi: "भारतीय मानकों से BMI और स्वस्थ वज़न जानें।", icon: "fa-weight-scale" },
  "diet-plan-by-age": { name: "Personal Diet Plan by Age & Weight", nameHi: "उम्र और वज़न के अनुसार डाइट प्लान", d: "Enter age, height and weight to get calories, protein, a sample Indian meal plan, and baby feeding stages.", dHi: "उम्र, लंबाई और वज़न डालें और कैलोरी, प्रोटीन और भारतीय थाली का नमूना प्लान पाएँ।", icon: "fa-utensils" }
};
// Older posts get their free tool here, so their data files stay untouched.
const TOOLS_FOR_OLDER_POSTS = {
  "bedsore-prevention-bedridden-patient-home": ["bedsore-risk-checker"],
  "bistar-par-pade-mareez-ki-dekhbhal-ghar-par": ["bedsore-risk-checker"],
  "stroke-patient-care-at-home-first-weeks": ["home-care-needs-finder"],
  "hospital-discharge-home-care-checklist": ["home-care-needs-finder"],
  "gda-vs-nurse-vs-attendant-home-care": ["home-care-needs-finder"],
  "how-to-choose-home-nurse-attendant-lucknow": ["home-care-needs-finder"],
  "ghar-par-nurse-lucknow-kaise-book-karein": ["home-care-needs-finder"],
  "when-is-bipap-oxygen-support-needed-at-home": ["vitals-checker"],
  "winter-care-elderly-lucknow-cold-chest-infection": ["vitals-checker"],
  "buzurgon-ki-dekhbhal-ghar-par-lucknow": ["vitals-checker"],
  "doorstep-doctor-visit-vs-hospital-opd-elderly": ["vitals-checker"],
  "dengue-fever-care-at-home-lucknow": ["vitals-checker"]
};
function relatedToolsOf(post) {
  const slugs = post.relatedTools || TOOLS_FOR_OLDER_POSTS[post.slug] || [];
  return slugs.map(s => ({ slug: s, ...TOOL_INFO[s] })).filter(t => t.name);
}
function otherLanguagePost(post) {
  for (const [en, hi] of LANG_PAIRS) {
    if (post.slug === en) return POSTS_BY_DATE.find(p => p.slug === hi) || null;
    if (post.slug === hi) return POSTS_BY_DATE.find(p => p.slug === en) || null;
  }
  return null;
}

function renderBlogPost(post) {
  const T = post.lang === 'hi-IN' ? HI : EN;
  const isHi = post.lang === 'hi-IN';
  return `
    <article class="py-12 sm:py-16 bg-white">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Post Header -->
        <header class="mb-10 text-center sm:text-left space-y-4">
          <div class="flex flex-wrap items-center gap-2 justify-center sm:justify-start">
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800 border border-sky-200">
              ${post.category}
            </span>
            <span class="text-xs text-slate-500">
              <i class="fa-regular fa-calendar mr-1"></i> <time datetime="${post.date}">${post.date}</time>
            </span>
            ${post.dateModified && post.dateModified !== post.date ? `
              <span class="text-xs text-slate-500">
                &bull; ${T.updated} <time datetime="${post.dateModified}">${post.dateModified}</time>
              </span>
            ` : ''}
            <span class="text-xs text-slate-500">
              &bull; <i class="fa-regular fa-clock mr-1"></i> ${post.readTime}
            </span>
          </div>

          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-heading leading-tight">
            ${post.title}
          </h1>

          <div class="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center gap-3.5">
            <div class="w-10 h-10 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
              SM
            </div>
            <div class="text-xs text-left">
              <span class="text-slate-400 block uppercase font-bold text-[10px]">${T.author}</span>
              <strong class="text-slate-900 text-sm block">${post.author}</strong>
              <span class="text-slate-500">Srinika Medisurge Doorstep Healthcare, Gomti Nagar, Lucknow</span>
              <span class="text-emerald-700 font-semibold block mt-1">
                <i class="fa-solid fa-user-doctor mr-1"></i> ${T.reviewed} <a href="/doctors/" class="underline hover:text-emerald-900">Dr. Piyush Saxena</a>
              </span>
            </div>
          </div>
        </header>

        <!-- Article Content -->
        <div class="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4 border-b border-slate-200 pb-12">
          ${post.contentHtml}
        </div>

        ${otherLanguagePost(post) ? `
          <a href="/blog/${otherLanguagePost(post).slug}/" class="mt-8 p-4 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 flex items-center gap-3 transition group">
            <i class="fa-solid fa-language text-sky-600 text-xl shrink-0"></i>
            <span class="text-sm">
              <span class="block text-[11px] font-bold text-sky-700 uppercase">${post.lang === 'hi-IN' ? 'Read in English' : 'हिंदी में पढ़ें'}</span>
              <span class="font-bold text-slate-900 group-hover:text-sky-700">${otherLanguagePost(post).title}</span>
            </span>
          </a>
        ` : ''}

        ${relatedToolsOf(post).length > 0 ? `
          <div class="mt-8 p-5 rounded-2xl bg-emerald-50 border border-emerald-200">
            <p class="text-[11px] font-bold text-emerald-700 uppercase mb-3"><i class="fa-solid fa-calculator mr-1"></i> ${isHi ? 'मुफ़्त टूल आज़माएँ' : 'Try the free tool'}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${relatedToolsOf(post).map(t => `
                <a href="/tools/${t.slug}/" class="p-4 rounded-xl bg-white hover:bg-emerald-100/50 border border-emerald-100 transition block group">
                  <span class="text-sm font-bold text-slate-900 group-hover:text-emerald-700 block mb-1"><i class="fa-solid ${t.icon} mr-2 text-emerald-600"></i>${isHi ? t.nameHi : t.name}</span>
                  <span class="text-xs text-slate-500">${isHi ? t.dHi : t.d}</span>
                </a>`).join('')}
              <a href="/tools/home-care-guide/" class="p-4 rounded-xl bg-white hover:bg-emerald-100/50 border border-emerald-100 transition block group">
                <span class="text-sm font-bold text-slate-900 group-hover:text-emerald-700 block mb-1"><i class="fa-solid fa-file-pdf mr-2 text-emerald-600"></i>${isHi ? 'मुफ़्त होम केयर गाइड (प्रिंट करें)' : 'Free printable Home Care Guide'}</span>
                <span class="text-xs text-slate-500">${isHi ? 'डिस्चार्ज चेकलिस्ट, रोज़ का रूटीन और ज़रूरी नंबर।' : 'Discharge checklist, daily routine and emergency numbers.'}</span>
              </a>
            </div>
          </div>
        ` : ''}

        <!-- FAQs Section for Blog Post -->
        ${post.faqs && post.faqs.length > 0 ? `
          <div class="py-10 border-b border-slate-200 space-y-6">
            <h3 class="text-2xl font-bold text-slate-900 font-heading flex items-center gap-2">
              <i class="fa-solid fa-circle-question text-sky-600"></i>
              <span>${T.faq}</span>
            </h3>
            <div class="space-y-4">
              ${post.faqs.map(faq => `
                <div class="faq-item bg-slate-50 rounded-2xl border border-slate-200/80 overflow-hidden">
                  <button onclick="toggleFaq(this)" type="button" class="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-slate-900 text-sm focus:outline-none">
                    <span>${faq.q}</span>
                    <i class="fa-solid fa-chevron-down faq-icon text-slate-400 text-xs shrink-0 transition-transform"></i>
                  </button>
                  <div class="faq-content px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3">
                    ${faq.a}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Related Services -->
        ${relatedServicesOf(post).length > 0 ? `
          <div class="py-10 border-b border-slate-200">
            <h3 class="text-xl font-bold text-slate-900 font-heading mb-4">${T.relServices}</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              ${relatedServicesOf(post).map(s => `
                <a href="/services/${s.slug}/" class="p-4 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 transition block group">
                  <span class="text-sm font-bold text-slate-900 group-hover:text-sky-600 block mb-1">${s.shortTitle}</span>
                  ${askPriceText("text-[11px] text-slate-500")}
                </a>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Related Articles -->
        <div class="py-10 border-b border-slate-200">
          <h3 class="text-xl font-bold text-slate-900 font-heading mb-4">${T.more}</h3>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            ${relatedPosts(post).map(p => `
              <a href="/blog/${p.slug}/" class="p-4 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-300 transition block group">
                <span class="text-[10px] font-bold text-sky-700 uppercase block mb-1">${p.category}</span>
                <span class="text-sm font-bold text-slate-900 group-hover:text-sky-600 block">${p.title}</span>
              </a>
            `).join('')}
          </div>
        </div>

        <!-- Post Footer CTA -->
        <div class="mt-10 p-8 bg-gradient-to-r from-medical-navy via-brand-900 to-medical-teal text-white rounded-3xl text-center space-y-4">
          <h3 class="text-2xl font-extrabold font-heading">
            ${T.ctaH}
          </h3>
          <p class="text-slate-200 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
            ${T.ctaP}
          </p>
          <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a href="/book/" class="px-6 py-3 bg-white text-slate-900 font-bold text-xs sm:text-sm rounded-xl hover:bg-slate-100 transition shadow">
              ${T.book}
            </a>
            <a href="${CONFIG.whatsappUrl}?text=${encodeURIComponent(post.lang === 'hi-IN' ? 'नमस्ते डॉक्टर, मैंने आपका लेख "' + post.shortTitle + '" पढ़ा, मुझे मार्गदर्शन चाहिए।' : 'Namaste Dr. Piyush, I read your article on ' + post.shortTitle + ' and need guidance.')}" target="_blank" rel="noopener noreferrer" class="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm rounded-xl transition shadow flex items-center gap-2">
              <i class="fa-brands fa-whatsapp"></i>
              <span>${T.wa}</span>
            </a>
            <a href="tel:${CONFIG.phone}" class="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm rounded-xl border border-white/30 transition">
              ${T.call} ${CONFIG.phoneFormatted}
            </a>
          </div>
        </div>

      </div>
    </article>
  `;
}

module.exports = {
  POSTS_BY_DATE,
  relatedPosts,
  renderBlogOverview,
  renderBlogPost
};
