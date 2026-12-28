// Free health tools + printable guide (/tools/). All calculators run in the visitor's browser; nothing is sent anywhere.
// General education only: no dose numbers, no prices, no diagnosis. Reference ranges are the widely published adult ones
// and are listed in medical-review-checklist.md for Dr. Piyush Saxena to confirm.
const CONFIG = require('../../site.config.js');

const BTN = 'px-5 py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm rounded-xl shadow-sm transition';
const FIELD = 'w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500';
const LABEL = 'block text-xs font-bold text-slate-600 uppercase tracking-wide mb-1.5';

const DISCLAIMER = `
      <div class="p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl text-sm text-amber-800 leading-relaxed">
        <strong class="block text-amber-900 mb-1"><i class="fa-solid fa-triangle-exclamation mr-2"></i>For information only</strong>
        This tool gives general guidance for adults and does not diagnose any illness or replace a doctor. If the patient has severe breathlessness, chest pain, fainting, confusion, a seizure or heavy bleeding, call <strong>108</strong> or go to the nearest hospital straight away.
      </div>`;

function wa(text) {
  return `${CONFIG.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

function toolShell({ badge, h1, intro, body, faqs, slug, waText, related }) {
  return `
    <div class="bg-gradient-to-b from-brand-50 to-white py-12 sm:py-16 border-b border-slate-200">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span class="text-xs font-bold text-sky-700 uppercase tracking-wider bg-sky-100 px-3.5 py-1.5 rounded-full border border-sky-200">${badge}</span>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-heading mt-4 mb-4">${h1}</h1>
        <p class="text-base sm:text-lg text-slate-600 leading-relaxed">${intro}</p>
      </div>
    </div>

    <div class="py-10 sm:py-14 bg-slate-50">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          ${body}
        </div>

        ${DISCLAIMER}

        <div class="bg-gradient-to-r from-medical-navy via-brand-900 to-medical-teal text-white rounded-3xl p-7 text-center space-y-3">
          <h2 class="text-xl font-extrabold font-heading">Want a doctor or nurse to look at this?</h2>
          <p class="text-slate-200 text-sm max-w-md mx-auto">Our team in Lucknow can visit your home or advise you by phone. Share the result and the patient's history on WhatsApp.</p>
          <div class="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a href="${wa(waText)}" target="_blank" rel="noopener noreferrer" class="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm rounded-xl shadow flex items-center gap-2"><i class="fa-brands fa-whatsapp"></i><span>WhatsApp Doctor</span></a>
            <a href="tel:${CONFIG.phone}" class="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-sm rounded-xl border border-white/30">Call ${CONFIG.phoneFormatted}</a>
          </div>
        </div>

        ${faqs && faqs.length ? `
        <section>
          <h2 class="text-2xl font-bold text-slate-900 font-heading mb-4">Frequently Asked Questions</h2>
          <div class="space-y-3">
            ${faqs.map(f => `
              <div class="faq-item bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <button onclick="toggleFaq(this)" type="button" class="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-slate-900 text-sm focus:outline-none">
                  <span>${f.q}</span>
                  <i class="fa-solid fa-chevron-down faq-icon text-slate-400 text-xs shrink-0 transition-transform"></i>
                </button>
                <div class="faq-content px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3">${f.a}</div>
              </div>`).join('')}
          </div>
        </section>` : ''}

        ${related && related.length ? `
        <section>
          <h2 class="text-lg font-bold text-slate-900 font-heading mb-3">Related reading and services</h2>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            ${related.map(r => `<a href="${r.url}" class="p-4 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-300 transition text-sm font-bold text-slate-900 hover:text-sky-600">${r.name}</a>`).join('')}
          </div>
        </section>` : ''}

        <p class="text-center text-sm"><a href="/tools/" class="text-sky-600 font-semibold hover:underline"><i class="fa-solid fa-arrow-left mr-1"></i> All free health tools</a></p>
      </div>
    </div>
  `;
}

/* ------------------------------------------------------------------ 1. BMI */
function renderBmi() {
  return toolShell({
    badge: 'Free Tool',
    h1: 'BMI Calculator for Indian Adults',
    intro: 'Enter height and weight to see your BMI, the Asian-Indian category and the weight range that is healthy for your height.',
    slug: 'bmi-calculator',
    waText: 'Namaste Dr. Piyush, I used your BMI calculator and would like guidance on weight and diet.',
    related: [
      { name: 'Online doctor consultation', url: '/services/online-doctor-consultation/' },
      { name: 'Elderly care at home', url: '/conditions/elderly-care-at-home-lucknow/' },
      { name: 'Vitals Reference Checker', url: '/tools/vitals-checker/' }
    ],
    faqs: [
      { q: 'Why does this use Indian cut-offs?', a: 'South Asians tend to carry more body fat and face higher diabetes and heart risk at a lower BMI. Indian guidance therefore treats a BMI of 23 and above as overweight and 25 and above as obese, instead of the global 25 and 30.' },
      { q: 'Is BMI accurate for everyone?', a: 'No. BMI does not separate muscle from fat and is not meant for children, pregnant women or very muscular people. In older adults a very low BMI can point to poor nutrition. Use it as a first check and talk to a doctor about the full picture.' },
      { q: 'My parent is bedridden and losing weight. What should I do?', a: 'Unplanned weight loss in an elderly or bedridden patient should be reviewed by a doctor, because it can come from poor intake, swallowing trouble, infection or other illness. Our team can visit home to assess feeding and nutrition.' }
    ],
    body: `
      <form id="bmi-form" class="grid grid-cols-1 sm:grid-cols-2 gap-4" onsubmit="return false;">
        <div><label class="${LABEL}" for="bmi-h">Height (cm)</label><input id="bmi-h" type="number" inputmode="decimal" min="100" max="230" placeholder="e.g. 165" class="${FIELD}"></div>
        <div><label class="${LABEL}" for="bmi-w">Weight (kg)</label><input id="bmi-w" type="number" inputmode="decimal" min="20" max="300" placeholder="e.g. 68" class="${FIELD}"></div>
        <div class="sm:col-span-2"><button type="button" id="bmi-go" class="${BTN} w-full">Calculate BMI</button></div>
      </form>
      <div id="bmi-out" class="hidden mt-6 rounded-2xl border p-5" role="status" aria-live="polite"></div>
      <script>
      (function(){
        var h=document.getElementById('bmi-h'), w=document.getElementById('bmi-w'), out=document.getElementById('bmi-out');
        function run(){
          var hm=parseFloat(h.value)/100, wk=parseFloat(w.value);
          out.className='mt-6 rounded-2xl border p-5';
          if(!(hm>1&&hm<2.3&&wk>20&&wk<300)){ out.className+=' bg-slate-50 border-slate-200 text-slate-700'; out.textContent='Please enter a height between 100 and 230 cm and a weight between 20 and 300 kg.'; return; }
          var bmi=wk/(hm*hm), cat, tone, tip;
          if(bmi<18.5){cat='Underweight';tone='bg-amber-50 border-amber-300 text-amber-900';tip='A low BMI can come from poor intake or illness. Ask a doctor, especially for an elderly or bedridden patient.';}
          else if(bmi<23){cat='Healthy range';tone='bg-emerald-50 border-emerald-300 text-emerald-900';tip='Keep up regular activity and a balanced diet.';}
          else if(bmi<25){cat='Overweight (Indian cut-off)';tone='bg-amber-50 border-amber-300 text-amber-900';tip='Small changes in diet and daily walking help at this stage. A check of sugar and BP is a good idea.';}
          else {cat='Obese (Indian cut-off)';tone='bg-rose-50 border-rose-300 text-rose-900';tip='Please speak to a doctor about sugar, BP, cholesterol and a safe weight plan.';}
          var lo=(18.5*hm*hm).toFixed(1), hi=(22.9*hm*hm).toFixed(1);
          out.className+=' '+tone;
          out.innerHTML='<p class="text-xs font-bold uppercase tracking-wide opacity-70">Your BMI</p><p class="text-4xl font-extrabold font-heading my-1">'+bmi.toFixed(1)+'</p><p class="font-bold">'+cat+'</p><p class="text-sm mt-3">Healthy weight for your height: <strong>'+lo+' to '+hi+' kg</strong>.</p><p class="text-sm mt-2">'+tip+'</p>';
        }
        document.getElementById('bmi-go').addEventListener('click',run);
        [h,w].forEach(function(el){el.addEventListener('keydown',function(e){if(e.key==='Enter'){run();}});});
      })();
      </script>`
  });
}

/* ------------------------------------------------------------ 2. Vitals checker */
function renderVitals() {
  const num = (id, label, ph, min, max, step) => `<div><label class="${LABEL}" for="${id}">${label}</label><input id="${id}" type="number" inputmode="decimal" ${step ? 'step="' + step + '"' : ''} min="${min}" max="${max}" placeholder="${ph}" class="${FIELD}"></div>`;
  return toolShell({
    badge: 'Free Tool',
    h1: 'Vitals Reference Checker: SpO2, Pulse, BP, Temperature, Sugar',
    intro: 'Type in the readings from your pulse oximeter, BP machine, thermometer and glucometer to see where each one sits against common adult reference ranges.',
    slug: 'vitals-checker',
    waText: 'Namaste Dr. Piyush, I checked the patient\'s vitals on your website and want a doctor\'s advice.',
    related: [
      { name: 'Doctor home visit in Lucknow', url: '/services/doctor-home-visit-lucknow/' },
      { name: 'Nebulization, vitals and ECG at home', url: '/services/nebulization-vitals-ecg-at-home/' },
      { name: 'When is BiPAP or oxygen needed at home?', url: '/blog/when-is-bipap-oxygen-support-needed-at-home/' }
    ],
    faqs: [
      { q: 'What SpO2 level is normal?', a: 'In most healthy adults, oxygen saturation (SpO2) on a pulse oximeter is 95% or more. Patients with long-term lung disease such as COPD may run lower, and their doctor sets their own target. A reading below 92% needs medical attention.' },
      { q: 'How should I take a reliable pulse oximeter reading?', a: 'Rest for five minutes, keep the hand warm and still at heart level, remove nail polish, and wait until the number steadies for 20 to 30 seconds. Cold fingers and movement give false low readings.' },
      { q: 'Does this tool replace a doctor?', a: 'No. It only compares numbers with general adult ranges. The same number can mean different things for different patients, so always read results together with symptoms and the patient\'s doctor\'s advice.' }
    ],
    body: `
      <p class="text-sm text-slate-600 mb-5">Fill only the readings you have. Adults only (not for children or pregnancy).</p>
      <form class="grid grid-cols-2 gap-4" onsubmit="return false;">
        ${num('v-spo2', 'SpO2 (%)', 'e.g. 97', 50, 100, '1')}
        ${num('v-pulse', 'Pulse (beats/min)', 'e.g. 78', 20, 220, '1')}
        ${num('v-sys', 'BP upper / systolic', 'e.g. 120', 50, 280, '1')}
        ${num('v-dia', 'BP lower / diastolic', 'e.g. 80', 30, 180, '1')}
        ${num('v-temp', 'Temperature (&deg;C)', 'e.g. 37.0', 30, 44, '0.1')}
        ${num('v-sugar', 'Blood sugar (mg/dL)', 'e.g. 110', 20, 700, '1')}
        <div class="col-span-2"><label class="${LABEL}" for="v-stype">Sugar was taken</label>
          <select id="v-stype" class="${FIELD}"><option value="f">Fasting (8+ hours without food)</option><option value="r">Random / after food</option></select></div>
        <div class="col-span-2"><button type="button" id="v-go" class="${BTN} w-full">Check readings</button></div>
      </form>
      <div id="v-out" class="mt-6 space-y-3" role="status" aria-live="polite"></div>
      <script>
      (function(){
        var G='bg-emerald-50 border-emerald-300 text-emerald-900', A='bg-amber-50 border-amber-300 text-amber-900', R='bg-rose-50 border-rose-300 text-rose-900';
        function v(id){var x=parseFloat(document.getElementById(id).value);return isNaN(x)?null:x;}
        function card(name,val,tone,msg){return '<div class="rounded-2xl border p-4 '+tone+'"><p class="text-xs font-bold uppercase tracking-wide opacity-70">'+name+'</p><p class="font-extrabold text-lg">'+val+'</p><p class="text-sm mt-1">'+msg+'</p></div>';}
        function run(){
          var out=document.getElementById('v-out'), h='', any=false, urgent=false;
          var s=v('v-spo2'), p=v('v-pulse'), sy=v('v-sys'), di=v('v-dia'), t=v('v-temp'), g=v('v-sugar'), gt=document.getElementById('v-stype').value;
          if(s!==null){any=true; if(s>=95){h+=card('SpO2',s+'%',G,'In the usual range for most adults.');} else if(s>=92){h+=card('SpO2',s+'%',A,'Slightly low. Recheck after resting, and contact a doctor the same day, particularly if there is cough, fever or breathlessness.');} else {urgent=true;h+=card('SpO2',s+'%',R,'Low. Needs urgent medical attention. If the patient is breathless, drowsy or blue-lipped, call 108 now.');}}
          if(p!==null){any=true; if(p>=60&&p<=100){h+=card('Pulse',p+' /min',G,'Within the usual resting range (60 to 100).');} else if((p>=50&&p<60)||(p>100&&p<=120)){h+=card('Pulse',p+' /min',A,'Outside the usual resting range. Recheck at rest. Some people, such as athletes or those on certain medicines, run slower. Speak to a doctor if it stays this way or comes with dizziness.');} else {urgent=true;h+=card('Pulse',p+' /min',R,'Very slow or very fast. If there is chest pain, fainting, dizziness or breathlessness, call 108. Otherwise get a doctor to check today.');}}
          if(sy!==null&&di!==null){any=true; var bp=sy+'/'+di+' mmHg';
            if(sy>=180||di>=120){urgent=true;h+=card('Blood pressure',bp,R,'Very high. Sit down and rest, recheck in five minutes. If still this high, or if there is headache, chest pain, weakness or vision change, call 108.');}
            else if(sy<90||di<60){h+=card('Blood pressure',bp,A,'Low. If the patient is dizzy, faint or unusually drowsy, lie down with legs raised and call a doctor.');}
            else if(sy>=140||di>=90){h+=card('Blood pressure',bp,A,'High. Take readings on a few days and show them to your doctor. Do not change medicines on your own.');}
            else if(sy>=120||di>=80){h+=card('Blood pressure',bp,A,'A little above ideal. Salt reduction, walking and regular checks help.');}
            else {h+=card('Blood pressure',bp,G,'In the ideal range.');}}
          if(t!==null){any=true;
            if(t>=39.5){urgent=true;h+=card('Temperature',t+' &deg;C',R,'High fever. Get a doctor to see the patient today. Seek emergency care if there is confusion, stiff neck, fits or breathing trouble.');}
            else if(t>=38){h+=card('Temperature',t+' &deg;C',A,'Fever. Keep the patient hydrated and watch closely. In monsoon months ask a doctor about dengue and typhoid if it lasts more than two days.');}
            else if(t<35){urgent=true;h+=card('Temperature',t+' &deg;C',R,'Unusually low body temperature. Keep warm and get urgent medical advice.');}
            else {h+=card('Temperature',t+' &deg;C',G,'No fever.');}}
          if(g!==null){any=true; var lbl=gt==='f'?'Fasting sugar':'Random sugar';
            if(g<70){urgent=true;h+=card(lbl,g+' mg/dL',R,'Low sugar. If the patient is awake and can swallow, give a sugary drink, then get a doctor to review. If drowsy or unable to swallow, call 108.');}
            else if(g>=300){urgent=true;h+=card(lbl,g+' mg/dL',R,'Very high. Contact a doctor today. If there is vomiting, drowsiness, fast breathing or abdominal pain, go to hospital.');}
            else if(gt==='f'){ if(g<100){h+=card(lbl,g+' mg/dL',G,'In the usual fasting range.');} else if(g<126){h+=card(lbl,g+' mg/dL',A,'Above normal fasting range. Ask your doctor about a diabetes test (HbA1c).');} else {h+=card(lbl,g+' mg/dL',A,'High fasting sugar. Please see a doctor to confirm and plan treatment.');}}
            else { if(g<140){h+=card(lbl,g+' mg/dL',G,'In the usual range.');} else if(g<200){h+=card(lbl,g+' mg/dL',A,'A little high after food. Ask your doctor about a fasting sugar or HbA1c test.');} else {h+=card(lbl,g+' mg/dL',A,'High. Please see a doctor to confirm and plan treatment.');}}}
          if(!any){h='<div class="rounded-2xl border p-4 bg-slate-50 border-slate-200 text-slate-700 text-sm">Please enter at least one reading.</div>';}
          else if(urgent){h='<div class="rounded-2xl border-2 p-4 bg-rose-600 border-rose-700 text-white text-sm font-bold"><i class="fa-solid fa-triangle-exclamation mr-2"></i>One or more readings need prompt attention. Call us on ${CONFIG.phoneFormatted} or dial 108 if the patient looks unwell.</div>'+h;}
          out.innerHTML=h;
        }
        document.getElementById('v-go').addEventListener('click',run);
      })();
      </script>`
  });
}

/* ------------------------------------------------------- 3. Care needs finder */
function renderNeeds() {
  const items = [
    ['n-turn', 'Cannot turn or change position without help', 'attendant'],
    ['n-bath', 'Needs help with bathing, toilet or feeding', 'attendant'],
    ['n-night', 'Needs someone awake or nearby at night', 'attendant'],
    ['n-inj', 'Needs injections or IV drips', 'nurse'],
    ['n-wound', 'Has a surgical wound, bedsore or diabetic foot wound', 'nurse'],
    ['n-tube', 'Has a urinary catheter, Ryle\'s (feeding) tube or tracheostomy', 'nurse'],
    ['n-vitals', 'Needs regular BP, sugar or oxygen monitoring', 'nurse'],
    ['n-walk', 'Weakness or trouble walking after stroke, surgery or fracture', 'physio'],
    ['n-breath', 'Breathlessness, or on oxygen or BiPAP', 'resp'],
    ['n-doc', 'Needs a doctor to examine or review the patient but travel is hard', 'doctor']
  ];
  return toolShell({
    badge: 'Free Tool',
    h1: 'Home Care Needs Finder: Nurse, Attendant, Physio or Doctor?',
    intro: 'Not sure what kind of help your patient needs at home? Tick what applies and see which service fits.',
    slug: 'home-care-needs-finder',
    waText: 'Namaste Dr. Piyush, I used the Home Care Needs Finder on your website. Please guide me on the right care for my patient.',
    related: [
      { name: 'GDA vs nurse vs attendant', url: '/blog/gda-vs-nurse-vs-attendant-home-care/' },
      { name: 'Hospital discharge checklist', url: '/blog/hospital-discharge-home-care-checklist/' },
      { name: 'Home care by condition', url: '/conditions/' }
    ],
    faqs: [
      { q: 'What is the difference between a nurse and an attendant?', a: 'A nurse does clinical work such as injections, IV drips, dressings and tube care. An attendant (GDA) helps with turning, bathing, feeding, toileting and moving. Many patients need an attendant daily and a nurse only for specific tasks.' },
      { q: 'Can I combine services?', a: 'Yes. A common set-up after hospital discharge is a day or night attendant, a nurse visit for dressings or injections, and a physiotherapist a few times a week, with a doctor reviewing by phone or visit.' }
    ],
    body: `
      <form onsubmit="return false;" class="space-y-3" id="needs-form">
        ${items.map(i => `<label class="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 cursor-pointer text-sm text-slate-700"><input type="checkbox" data-k="${i[2]}" id="${i[0]}" class="mt-0.5 h-4 w-4 accent-sky-600"><span>${i[1]}</span></label>`).join('')}
        <button type="button" id="needs-go" class="${BTN} w-full">Show recommended care</button>
      </form>
      <div id="needs-out" class="mt-6 space-y-3" role="status" aria-live="polite"></div>
      <script>
      (function(){
        var REC={
          attendant:{t:'Patient attendant / GDA',d:'Day, night or 24-hour help with turning, bathing, feeding and moving.',u:'/services/patient-attendant-lucknow/'},
          nurse:{t:'Home nursing',d:'A trained nurse for injections, drips, dressings, catheter and tube care and vitals.',u:'/services/home-nursing-lucknow/'},
          physio:{t:'Physiotherapy at home',d:'A physiotherapist who teaches safe exercises and walking practice.',u:'/services/physiotherapy-at-home-lucknow/'},
          resp:{t:'Oxygen / BiPAP support at home',d:'Equipment set-up with a trained person and doctor guidance.',u:'/services/bipap-oxygen-support-at-home-lucknow/'},
          doctor:{t:'Doctor home visit or online consult',d:'A registered doctor to examine the patient or advise by video.',u:'/services/doctor-home-visit-lucknow/'}
        };
        document.getElementById('needs-go').addEventListener('click',function(){
          var picked={}, boxes=document.querySelectorAll('#needs-form input[type=checkbox]'), i;
          for(i=0;i<boxes.length;i++){ if(boxes[i].checked){picked[boxes[i].getAttribute('data-k')]=true;} }
          var keys=['nurse','attendant','physio','resp','doctor'], h='', n=0;
          keys.forEach(function(k){ if(picked[k]){ n++; h+='<a href="'+REC[k].u+'" class="block p-4 rounded-2xl border border-sky-200 bg-sky-50 hover:bg-sky-100 transition"><p class="font-bold text-slate-900"><i class="fa-solid fa-circle-check text-emerald-600 mr-2"></i>'+REC[k].t+'</p><p class="text-sm text-slate-600 mt-1">'+REC[k].d+'</p></a>'; }});
          if(!n){h='<div class="p-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm text-slate-700">Tick at least one box above. If you are unsure, call us and a doctor will help you decide.</div>';}
          else if(picked.nurse&&picked.attendant){h+='<p class="text-sm text-slate-600">Many families combine a nurse for clinical tasks with an attendant for daily care. We can plan shifts around your needs.</p>';}
          document.getElementById('needs-out').innerHTML=h;
        });
      })();
      </script>`
  });
}

/* ----------------------------------------------------- 4. Bedsore risk checker */
function renderBedsore() {
  const q = [
    ['b1', 'Spends most of the day or night in bed or a chair', 2],
    ['b2', 'Cannot change position without help', 3],
    ['b3', 'Has urine or stool leakage (skin often damp)', 2],
    ['b4', 'Eats or drinks very little, or has lost weight', 2],
    ['b5', 'Has diabetes, poor blood circulation or swelling', 1],
    ['b6', 'Is very thin, or very elderly (80+)', 1],
    ['b7', 'Has had a pressure sore before', 2],
    ['b8', 'Has numb skin or cannot feel pain in some areas', 2],
    ['b9', 'Has red skin over the tailbone, heels, hips or elbows that does not fade when pressed', 4]
  ];
  return toolShell({
    badge: 'Free Tool',
    h1: 'Bedsore Risk Checker for Bedridden Patients',
    intro: 'Answer nine quick questions to see how much attention the skin of a bedridden or low-mobility patient needs.',
    slug: 'bedsore-risk-checker',
    waText: 'Namaste Dr. Piyush, I used the Bedsore Risk Checker on your website and want a nurse to check the patient\'s skin.',
    related: [
      { name: 'Bedsore prevention guide', url: '/blog/bedsore-prevention-bedridden-patient-home/' },
      { name: 'Bedridden patient care at home', url: '/conditions/bedridden-patient-care-at-home-lucknow/' },
      { name: 'Wound dressing at home', url: '/services/wound-dressing-at-home-lucknow/' }
    ],
    faqs: [
      { q: 'What is a bedsore?', a: 'A bedsore (pressure sore or pressure ulcer) is damage to the skin and tissue under it, caused by constant pressure or friction. It usually appears over bony areas such as the tailbone, heels, hips and elbows in people who cannot move easily.' },
      { q: 'How often should a bedridden patient be turned?', a: 'A common guide is to change position at least every two hours, keep the skin clean and dry, and use a pressure-relieving mattress when advised. Our bedsore guide explains the steps. Your nurse or doctor will set the right routine for the patient.' },
      { q: 'This is a checklist, not a diagnosis. What if I see a wound?', a: 'Skin that stays red when pressed, a blister or an open sore needs a nurse or doctor to look at it soon. Do not wait for it to get worse.' }
    ],
    body: `
      <form onsubmit="return false;" class="space-y-3" id="bs-form">
        ${q.map(i => `<label class="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 cursor-pointer text-sm text-slate-700"><input type="checkbox" data-s="${i[2]}" id="${i[0]}" class="mt-0.5 h-4 w-4 accent-sky-600"><span>${i[1]}</span></label>`).join('')}
        <button type="button" id="bs-go" class="${BTN} w-full">Check risk</button>
      </form>
      <div id="bs-out" class="mt-6" role="status" aria-live="polite"></div>
      <script>
      (function(){
        document.getElementById('bs-go').addEventListener('click',function(){
          var boxes=document.querySelectorAll('#bs-form input[type=checkbox]'), s=0, red=false, i;
          for(i=0;i<boxes.length;i++){ if(boxes[i].checked){ s+=parseInt(boxes[i].getAttribute('data-s'),10); if(boxes[i].id==='b9'){red=true;} } }
          var tone, title, msg;
          if(red||s>=9){tone='bg-rose-50 border-rose-300 text-rose-900';title='High risk, or skin damage may have started';msg='Please have a nurse or doctor examine the skin soon. Keep pressure off the area, change position often and keep the skin clean and dry. Our nurse can visit home to check and dress any wound.';}
          else if(s>=5){tone='bg-amber-50 border-amber-300 text-amber-900';title='Moderate risk';msg='Turn the patient at least every two hours, check the skin daily, keep it clean and dry, and make sure the patient eats and drinks enough. A nurse can set up a routine and show the family what to do.';}
          else {tone='bg-emerald-50 border-emerald-300 text-emerald-900';title='Lower risk right now';msg='Keep the patient moving as much as is safe, check the skin regularly and watch for changes. Risk can rise quickly after surgery, illness or hospital stay.';}
          document.getElementById('bs-out').innerHTML='<div class="rounded-2xl border p-5 '+tone+'"><p class="text-xs font-bold uppercase tracking-wide opacity-70">Score '+s+'</p><p class="text-xl font-extrabold font-heading my-1">'+title+'</p><p class="text-sm">'+msg+'</p></div>';
        });
      })();
      </script>`
  });
}

/* ------------------------------------------- 5. Printable guide (lead magnet) */
function renderGuide() {
  const box = (title, items) => `
    <section class="break-inside-avoid border border-slate-300 rounded-2xl p-5">
      <h2 class="text-lg font-bold text-slate-900 font-heading mb-3">${title}</h2>
      <ul class="space-y-2 text-sm text-slate-700">
        ${items.map(i => `<li class="flex gap-2"><span class="inline-block h-4 w-4 mt-0.5 border border-slate-400 rounded-sm shrink-0"></span><span>${i}</span></li>`).join('')}
      </ul>
    </section>`;
  return `
    <style>@media print{header,footer,nav,.no-print,#mobile-menu,[class*="fixed"]{display:none!important}body{background:#fff!important}.print-wrap{padding:0!important}}</style>
    <div class="bg-gradient-to-b from-brand-50 to-white py-12 sm:py-16 border-b border-slate-200 no-print">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span class="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-100 px-3.5 py-1.5 rounded-full border border-emerald-200">Free Printable Guide</span>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-heading mt-4 mb-4">Home Patient Care Guide and Checklist</h1>
        <p class="text-base sm:text-lg text-slate-600 leading-relaxed">A one-page set of checklists for families caring for a patient at home in Lucknow: before discharge, the daily routine, supplies, warning signs and who to call. Print it or save it as a PDF.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <button type="button" onclick="window.print()" class="${BTN}"><i class="fa-solid fa-print mr-2"></i>Print or save as PDF</button>
          <a href="${wa('Namaste Dr. Piyush, I downloaded your Home Patient Care Guide. Please help me plan care for my patient.')}" target="_blank" rel="noopener noreferrer" class="px-5 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm rounded-xl shadow-sm flex items-center gap-2"><i class="fa-brands fa-whatsapp"></i><span>Ask a doctor about my patient</span></a>
        </div>
      </div>
    </div>

    <div class="py-10 sm:py-14 bg-white print-wrap">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div class="text-center hidden print:block">
          <p class="text-xl font-extrabold">${CONFIG.brandName}, Lucknow</p>
          <p class="text-sm">${CONFIG.phoneFormatted} | srinikamedisurge.in</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          ${box('1. Before the patient leaves hospital', [
            'Get the discharge summary and all reports in one folder',
            'Written medicine list: name, time, purpose (ask the doctor to explain each)',
            'Ask the hospital: diet, activity limits, wound care, follow-up date',
            'Ask what warning signs mean "come back" or "call 108"',
            'Arrange the bed, mattress and a clear path to the toilet',
            'Book a nurse or attendant, and physiotherapy if advised',
            'Note the date of next review and any tests due'
          ])}
          ${box('2. Daily routine', [
            'Morning: vitals (BP, pulse, SpO2, temperature, sugar if advised)',
            'Give medicines on time and tick them off on the chart',
            'Change position at least every 2 hours if the patient is bedridden',
            'Check skin on tailbone, heels, hips and elbows',
            'Fluids and meals as advised, sitting upright to eat or drink',
            'Keep the patient clean and dry; change soiled clothing at once',
            'Gentle exercises or walking as taught by the physiotherapist'
          ])}
          ${box('3. Supplies to keep at home', [
            'Digital BP machine, thermometer, pulse oximeter',
            'Glucometer and strips (if diabetic)',
            'Sterile gloves, gauze, tape, antiseptic as advised for dressings',
            'Spare urine bags / adult diapers and bed protectors',
            'Pressure-relieving mattress or cushion if advised',
            'Torch, phone charger and a written list of numbers',
            'Hand sanitiser, soap and a covered waste bin'
          ])}
          ${box('4. Call a doctor or nurse the same day if', [
            'Fever that lasts more than a day, or chills',
            'A wound that is red, swollen, leaking or smells',
            'Skin staying red after pressure is removed, or a new sore',
            'Poor eating or drinking for a whole day, or vomiting',
            'New cough, wet voice or choking while eating',
            'Urine very low, dark, or catheter blocked or leaking',
            "Sugar or BP readings repeatedly outside the doctor's target"
          ])}
        </div>

        <section class="break-inside-avoid border-2 border-rose-400 bg-rose-50 rounded-2xl p-5">
          <h2 class="text-lg font-bold text-rose-900 font-heading mb-2">5. Call 108 or go to hospital straight away if</h2>
          <ul class="list-disc pl-5 space-y-1 text-sm text-rose-900">
            <li>Severe breathlessness, blue lips, or SpO2 below 92%</li>
            <li>Chest pain, fainting, or sudden weakness of face, arm or leg</li>
            <li>Confusion, severe drowsiness, or a seizure</li>
            <li>Heavy bleeding or vomiting blood</li>
            <li>Very low sugar that does not improve, or the patient cannot swallow</li>
          </ul>
        </section>

        <section class="break-inside-avoid border border-slate-300 rounded-2xl p-5">
          <h2 class="text-lg font-bold text-slate-900 font-heading mb-3">6. Important numbers</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-slate-700">
            <p>Emergency: <strong>108</strong></p>
            <p>${CONFIG.brandName} (24/7): <strong>${CONFIG.phoneFormatted}</strong></p>
            <p>Treating doctor: ______________________</p>
            <p>Hospital: ______________________________</p>
            <p>Nearest pharmacy: _____________________</p>
            <p>Family contact: _______________________</p>
          </div>
        </section>

        <p class="text-xs text-slate-500 leading-relaxed">General education only. It does not replace your treating doctor's advice. Always follow the instructions your doctor gave for your patient. Reviewed under the guidance of ${CONFIG.founderName}.</p>

        <div class="no-print grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
          <a href="/blog/hospital-discharge-home-care-checklist/" class="p-4 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 text-sm font-bold text-slate-900">Hospital discharge checklist (detailed)</a>
          <a href="/tools/home-care-needs-finder/" class="p-4 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 text-sm font-bold text-slate-900">Home Care Needs Finder</a>
          <a href="/blog/bistar-par-pade-mareez-ki-dekhbhal-ghar-par/" class="p-4 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 text-sm font-bold text-slate-900">हिंदी में: बिस्तर पर पड़े मरीज़ की देखभाल</a>
        </div>
      </div>
    </div>`;
}

/* ------------------------------------------------------------------- hub */
const TOOLS = [
  {
    slug: 'vitals-checker', icon: 'fa-heart-pulse', color: 'rose',
    name: 'Vitals Reference Checker',
    desc: 'Compare SpO2, pulse, BP, temperature and sugar readings with common adult ranges.',
    title: 'Vitals Checker: SpO2, BP, Pulse, Sugar Normal Range | Srinika',
    metaDescription: 'Free vitals checker: enter SpO2, pulse, BP, temperature and blood sugar to see normal vs high or low ranges and when to call a doctor. Srinika Lucknow.',
    render: renderVitals, schemaName: 'Vitals Reference Checker'
  },
  {
    slug: 'bmi-calculator', icon: 'fa-weight-scale', color: 'sky',
    name: 'BMI Calculator (Indian cut-offs)',
    desc: 'Find your BMI, category and healthy weight range using Asian-Indian cut-offs.',
    title: 'BMI Calculator for Indians | Healthy Weight Range | Srinika',
    metaDescription: 'Free BMI calculator with Indian cut-offs (23 and 25). See your BMI, category and healthy weight range for your height. By Srinika Medisurge, Lucknow.',
    render: renderBmi, schemaName: 'BMI Calculator for Indian Adults'
  },
  {
    slug: 'home-care-needs-finder', icon: 'fa-user-nurse', color: 'emerald',
    name: 'Home Care Needs Finder',
    desc: 'Nurse, attendant, physiotherapist or doctor? Tick what applies and see what fits.',
    title: 'Nurse, Attendant or Physio? Home Care Needs Finder | Srinika',
    metaDescription: 'Not sure whether your patient needs a nurse, attendant, physiotherapist or doctor at home? Use this free checker, then call Srinika Lucknow for help.',
    render: renderNeeds, schemaName: 'Home Care Needs Finder'
  },
  {
    slug: 'bedsore-risk-checker', icon: 'fa-bed-pulse', color: 'amber',
    name: 'Bedsore Risk Checker',
    desc: 'Nine quick questions to see how closely a bedridden patient\'s skin needs watching.',
    title: 'Bedsore Risk Checker for Bedridden Patients | Srinika',
    metaDescription: 'Free bedsore (pressure sore) risk checker for bedridden or elderly patients. Answer 9 questions and get care tips. Nurse home visits in Lucknow.',
    render: renderBedsore, schemaName: 'Bedsore Risk Checker'
  },
  {
    slug: 'diet-plan-by-age', icon: 'fa-utensils', color: 'violet',
    name: 'Personal Diet Plan by Age & Weight',
    desc: 'Enter age, height and weight to get calories, protein, a sample Indian meal plan, and baby feeding stages.',
    title: 'Personal Diet Plan Calculator by Age, Height & Weight | Srinika',
    metaDescription: 'Free diet plan calculator for Indian families: calories, protein and a sample Indian meal plan by age, height and weight. Baby feeding stages, adult and elderly plans. Srinika Lucknow.',
    render: renderDietAge, schemaName: 'Diet Plan Finder by Age', dateModified: '2026-12-15'
  }
];

const GUIDE = {
  slug: 'home-care-guide',
  title: 'Free Home Patient Care Guide & Checklist (Printable) | Srinika',
  metaDescription: 'Free printable home patient care guide for Lucknow families: discharge checklist, daily routine, supplies, warning signs and emergency numbers. Save as PDF.'
};

function renderToolsHub() {
  const colors = {
    rose: 'bg-rose-50 text-rose-600', sky: 'bg-sky-50 text-sky-600',
    emerald: 'bg-emerald-50 text-emerald-600', amber: 'bg-amber-50 text-amber-600', violet: 'bg-violet-50 text-violet-600'
  };
  return `
    <div class="bg-gradient-to-b from-brand-50 to-white py-12 sm:py-16 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span class="text-xs font-bold text-sky-700 uppercase tracking-wider bg-sky-100 px-3.5 py-1.5 rounded-full border border-sky-200">100% Free, No Sign-up</span>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-heading mt-4 mb-4">Free Health Tools and Home Care Guide</h1>
        <p class="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">Simple calculators and checklists from the Srinika Medisurge team, made for families caring for a patient at home. Nothing you type leaves your phone.</p>
      </div>
    </div>
    <div class="py-12 sm:py-16 bg-slate-50">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          ${TOOLS.map(t => `
            <a href="/tools/${t.slug}/" class="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-sky-300 transition group block">
              <div class="w-12 h-12 rounded-2xl ${colors[t.color]} flex items-center justify-center text-xl mb-4"><i class="fa-solid ${t.icon}"></i></div>
              <h2 class="text-lg font-bold text-slate-900 group-hover:text-sky-600 font-heading mb-1">${t.name}</h2>
              <p class="text-sm text-slate-600 leading-relaxed">${t.desc}</p>
              <span class="inline-flex items-center gap-1 text-sm font-bold text-sky-600 mt-4">Open tool <i class="fa-solid fa-arrow-right text-[10px]"></i></span>
            </a>`).join('')}
        </div>
        <a href="/tools/${GUIDE.slug}/" class="block bg-gradient-to-r from-medical-navy via-brand-900 to-medical-teal text-white rounded-3xl p-7 sm:p-9 shadow-lg hover:shadow-xl transition">
          <p class="text-xs font-bold uppercase tracking-wider text-emerald-300 mb-2"><i class="fa-solid fa-file-pdf mr-1"></i> Free printable guide</p>
          <h2 class="text-2xl font-extrabold font-heading mb-2">Home Patient Care Guide and Checklist</h2>
          <p class="text-slate-200 text-sm leading-relaxed max-w-2xl">Discharge checklist, daily routine, supplies, warning signs and emergency numbers on one page. Print it or save it as a PDF for the family.</p>
          <span class="inline-flex items-center gap-2 mt-4 text-sm font-bold bg-white text-slate-900 px-5 py-2.5 rounded-xl">Open the guide <i class="fa-solid fa-arrow-right text-[10px]"></i></span>
        </a>
        <p class="text-xs text-slate-500 text-center">These tools give general guidance only and do not replace a doctor. In an emergency call 108.</p>
      </div>
    </div>`;
}

/* ------------------------------------------- 6. Diet plan finder by age */
function renderDietAge() {
  const opt = (v, t) => `<option value="${v}">${t}</option>`;
  return toolShell({
    badge: 'Free Tool',
    h1: 'Personal Diet Plan by Age, Height and Weight',
    intro: 'Enter age, height and weight. Get your daily calorie and protein needs, a sample Indian meal plan, and simple rules for babies, children, adults or elderly people. Based on ICMR-NIN and IAP guidelines.',
    slug: 'diet-plan-by-age',
    waText: 'Namaste Dr. Piyush, I made a diet plan on your website and would like a doctor or dietitian to check it for my family member.',
    related: [
      { name: 'Online doctor consultation', url: '/services/online-doctor-consultation/' },
      { name: 'Elderly care at home', url: '/conditions/elderly-care-at-home-lucknow/' },
      { name: 'BMI Calculator (Indian cut-offs)', url: '/tools/bmi-calculator/' }
    ],
    faqs: [
      { q: 'How are the calories calculated?', a: 'For adults and elderly people, the calorie figure uses the ICMR-NIN 2020 energy factor for your sex and activity, multiplied by your actual weight. For children it uses the ICMR-NIN reference values for their age and sex. Babies get the ICMR-NIN infant energy figure with the IAP feeding stage for their age.' },
      { q: 'Is this plan safe if I have diabetes, BP, heart, kidney or thyroid problems?', a: 'The plan is general. Follow the diet chart from your own doctor for these conditions. For kidney disease the protein and fluid numbers are not shown, because the nephrologist must decide them.' },
      { q: 'Can I use this for a baby?', a: 'Yes, for the feeding stage by age in months. The exact plan, the formula amount and the vitamin D dose must come from the paediatrician. The tool does not give quantities in ml or grams for babies.' }
    ],
    body: `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><label class="${LABEL}" for="dp-age">Age</label><input id="dp-age" type="number" inputmode="numeric" min="0" max="110" placeholder="e.g. 45" class="${FIELD}"></div>
        <div><label class="${LABEL}" for="dp-unit">Age unit</label><select id="dp-unit" class="${FIELD}">${opt('y', 'Years')}${opt('m', 'Months (for babies under 1 year)')}</select></div>
        <div><label class="${LABEL}" for="dp-sex">Sex</label><select id="dp-sex" class="${FIELD}">${opt('female', 'Female')}${opt('male', 'Male')}</select></div>
        <div><label class="${LABEL}" for="dp-diet">Food preference</label><select id="dp-diet" class="${FIELD}">${opt('veg', 'Vegetarian')}${opt('egg', 'Eggetarian')}${opt('nonveg', 'Non-vegetarian')}</select></div>
        <div><label class="${LABEL}" for="dp-h">Height (cm)</label><input id="dp-h" type="number" inputmode="decimal" min="40" max="230" placeholder="e.g. 165" class="${FIELD}"></div>
        <div><label class="${LABEL}" for="dp-w">Weight (kg)</label><input id="dp-w" type="number" inputmode="decimal" min="2" max="300" placeholder="e.g. 68" class="${FIELD}"></div>
        <div><label class="${LABEL}" for="dp-act">Daily activity (adults and elderly)</label><select id="dp-act" class="${FIELD}">${opt('sedentary', 'Sedentary: office work, mostly sitting')}${opt('moderate', 'Moderate: on your feet, walking, household or light work')}${opt('heavy', 'Heavy: manual labour or hard exercise most days')}</select></div>
        <div><label class="${LABEL}" for="dp-goal">Goal (adults only)</label><select id="dp-goal" class="${FIELD}">${opt('maintain', 'Maintain current weight')}${opt('lose', 'Lose weight gradually')}${opt('gain', 'Gain weight gradually')}</select></div>
        <div><label class="${LABEL}" for="dp-cond">Long-term illness</label><select id="dp-cond" class="${FIELD}">${opt('none', 'None')}${opt('diabetes', 'Diabetes')}${opt('bp', 'High blood pressure')}${opt('heart', 'Heart disease')}${opt('kidney', 'Kidney disease')}${opt('thyroid', 'Thyroid')}</select></div>
        <div><label class="${LABEL}" for="dp-preg">Pregnant or breastfeeding?</label><select id="dp-preg" class="${FIELD}">${opt('no', 'No')}${opt('yes', 'Yes')}</select></div>
      </div>
      <div class="mt-6"><button type="button" id="dp-go" class="${BTN} w-full">Make my diet plan</button></div>
      <div id="dp-printable">
        <div id="dp-print-head" class="pb-3 mb-4 border-b-2 border-emerald-600 flex items-center gap-3">
          <div style="width:17mm;height:17mm;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;border:.3mm solid #bae6fd"><img src="/assets/images/logo.png" alt="Srinika Medisurge logo" style="width:13mm;height:13mm;object-fit:contain"></div>
          <div>
            <p class="text-lg font-extrabold text-slate-900">${CONFIG.brandName}, Lucknow</p>
            <p class="text-xs text-slate-600">Personal diet plan &bull; Made on <span id="dp-print-date"></span> &bull; ${CONFIG.phoneFormatted} &bull; srinikamedisurge.in</p>
            <p class="text-xs text-slate-600">1st Floor, Nand Tower, Arjunganj, Sultanpur Road, Near Hanuman Mandir, Lucknow - 226002</p>
          </div>
        </div>
        <div id="dp-out" class="hidden" role="status" aria-live="polite"></div>
        <div id="dp-print-foot" class="mt-6 pt-3 border-t border-slate-300 text-xs text-slate-600">General estimate only, not a prescription. Please check the plan with your doctor or dietitian, especially for children, older adults, pregnancy or any long-term illness.</div>
      </div>
      <div id="dp-pdf" class="hidden no-print mt-5">
        <button type="button" onclick="document.getElementById('dp-print-date').textContent=new Date().toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});window.print()" class="${BTN} w-full"><i class="fa-solid fa-file-pdf mr-2"></i>Export PDF</button>
        <p class="text-xs text-slate-500 mt-2 text-center">Choose "Save as PDF" and A4 in the print window.</p>
      </div>
      <div id="dp-watermark"><img src="/assets/images/logo.png" alt=""></div>
      <div id="dp-frame"></div>
      <style>
        #dp-print-head,#dp-print-foot,#dp-watermark,#dp-frame{display:none}
        @media print{
          @page{size:A4;margin:12mm}
          *{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}
          body *:not(:has(#dp-printable)):not(#dp-printable):not(#dp-printable *):not(#dp-watermark):not(#dp-watermark *):not(#dp-frame){display:none!important}
          html body *:has(#dp-printable){display:block!important;position:static!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important}
          #dp-printable{display:block!important;position:static!important;margin:0!important;padding:5mm!important;width:auto!important}
          #dp-print-head,#dp-print-foot{display:block}
          #dp-frame{display:block!important;position:fixed;top:0;left:0;right:0;bottom:0;border:.6mm solid #0c4a6e;border-radius:2mm;z-index:3;pointer-events:none}
          #dp-watermark{display:block!important}
          #dp-watermark{display:block;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:120mm;opacity:.10;z-index:2}
          #dp-watermark img{width:100%;height:auto}
          #dp-out{position:relative;z-index:1}
          #dp-out>div,#dp-out .grid>div,#dp-out li{break-inside:avoid}
        }
      </style>

      <script>
      (function(){
        var out=document.getElementById('dp-out');
        function v(id){return document.getElementById(id).value;}
        function n(id){return parseFloat(document.getElementById(id).value);}
        function show(tone,html){out.className='mt-6 rounded-2xl border p-5 '+tone; out.innerHTML=html; document.getElementById('dp-pdf').classList.remove('hidden');}
        function fail(msg){show('bg-slate-50 border-slate-200 text-slate-700','<p class="text-sm">'+msg+'</p>'); document.getElementById('dp-pdf').classList.add('hidden');}
        function list(items){return '<ul class="list-disc pl-5 space-y-1.5 text-sm mt-2">'+items.map(function(i){return '<li>'+i+'</li>';}).join('')+'</ul>';}
        function card(label,value,sub){return '<div class="bg-white/80 rounded-xl p-3"><p class="text-xs font-bold opacity-70">'+label+'</p><p class="font-extrabold text-base leading-tight mt-1">'+value+'</p>'+(sub?'<p class="text-xs opacity-70 mt-1">'+sub+'</p>':'')+'</div>';}
        function half(x){var r=Math.round(x*2)/2; return r<0.5?0.5:r;}
        function r10(x){return Math.round(x/10)*10;}
        function clamp(x,lo,hi){return Math.min(hi,Math.max(lo,x));}
        function note(t){return '<p class="text-xs opacity-80 mt-4">'+t+'</p>';}

        /* ICMR-NIN 2020 energy factors, kcal per kg actual body weight: [male, female] */
        var FACTOR={sedentary:[32,30], moderate:[42,39], heavy:[53,49]};

        /* ICMR-NIN 2020 Table 1a energy (kcal/day) and Table 2a protein (g/kg/day RDA) for children */
        function childRef(yrs,sex){
          if(yrs<4) return {kcal:1070,p:0.97};
          if(yrs<7) return {kcal:1360,p:0.87};
          if(yrs<10) return {kcal:1700,p:0.92};
          if(yrs<13) return sex==='male'?{kcal:2220,p:0.91}:{kcal:2060,p:0.90};
          if(yrs<16) return sex==='male'?{kcal:2860,p:0.89}:{kcal:2400,p:0.87};
          return sex==='male'?{kcal:3320,p:0.86}:{kcal:2500,p:0.83};
        }

        function oilGrams(kcal){return clamp(kcal*27/2000,20,50);}
        function oilText(kcal){var g=oilGrams(kcal); return Math.round(g)+' g a day (about '+Math.round(g/5)+' teaspoons, all cooking oil and ghee together)';}

        function meal(kcal,diet,soft,kind){
          var items=[], grain=kcal*0.45, prot=kcal*0.25;
          if(kind==='breakfast'){
            items.push(soft ? 'Dalia, oats or soft upma, about '+half(grain/150)+' katori' : 'Poha, upma or besan chilla, about '+half(grain/150)+' katori or pieces');
            items.push(diet==='nonveg'||diet==='egg' ? '1 to 2 eggs (boiled or bhurji) or 1 katori sprouts' : '1 katori sprouts, or dal chilla with vegetables');
            items.push('1 glass milk or 1 katori curd');
          } else if(kind==='mid'){
            items.push('1 seasonal fruit (apple, guava, papaya or orange)');
            if(kcal>120) items.push('A small handful (about 10 g) unsalted nuts or seeds');
          } else if(kind==='evening'){
            items.push('Roasted chana, sprouts chaat or 1 katori buttermilk');
            if(kcal>150) items.push('1 cup tea or green tea with little or no sugar');
          } else {
            items.push(soft ? 'Khichdi or soft roti, about '+half(grain/150)+' katori' : half(grain/85)+' roti (whole wheat or multigrain) or 1 katori brown rice');
            if(diet==='nonveg') items.push('100 g chicken or fish, or 2 eggs, with 1 katori dal');
            else if(diet==='egg') items.push(half(prot/120)+' katori dal, rajma or chana, plus 1 to 2 eggs');
            else items.push(half(prot/120)+' katori dal, rajma, chana or soya, or 50 g paneer');
            items.push('1 katori seasonal sabzi, cooked with little oil');
            items.push(kind==='lunch' ? '1 katori curd or a bowl of salad' : 'Salad or soup; keep gravy light at night');
          }
          return items;
        }

        function mealPlan(C,diet,soft,childMilk){
          var slots=[['Breakfast',0.25,'breakfast'],['Mid-morning',0.10,'mid'],['Lunch',0.30,'lunch'],['Evening snack',0.10,'evening'],['Dinner',0.25,'dinner']];
          var h='<p class="text-sm font-bold mt-5">Sample day (approximate, about '+r10(C)+' kcal)</p>';
          slots.forEach(function(s){
            h+='<div class="mt-3 bg-white/70 rounded-xl p-3"><p class="font-bold text-sm">'+s[0]+' <span class="text-xs opacity-70">(about '+r10(C*s[1])+' kcal)</span></p>'+list(meal(C*s[1],diet,soft,s[2]))+'</div>';
          });
          if(childMilk) h+=note('Milk: about 2 glasses a day for children, as part of the meals above.');
          return h;
        }

        function babyPlan(m){
          var stage, pts, cal, pro;
          if(m<6){
            stage='0 to 5 months: breast milk only';
            pts=['Feed on demand, whenever the baby shows hunger signs.',
                 'No water, honey, tea, herbal drinks or other food.',
                 'If the baby is on formula, follow the paediatrician on the type and amount.',
                 'Ask the paediatrician about vitamin D. The IAP 2016 guideline recommends routine supplementation for breastfed babies; the dose must come from the doctor.'];
            cal='about 530 kcal a day in total (ICMR-NIN 2020)';
            pro='about 1.4 g protein per kg body weight a day (ICMR-NIN 2020)';
          } else if(m<9){
            stage='6 to 8 months: thick porridge and mashed food, with breast milk';
            pts=['Start with 2 to 3 tablespoons per meal, thick enough to stay on the spoon.',
                 '2 to 3 meals a day plus frequent breastfeeding (IAP 2016).',
                 'Mashed dal, khichdi, ragi porridge, banana, potato, pumpkin, curd, egg yolk if the family eats eggs.',
                 'Wait 3 to 4 days between new foods to watch for rash, vomiting or loose stools.',
                 'Use a little ghee or oil to make meals energy-dense. No salt.'];
            cal='about 660 kcal a day in total, including breast milk (ICMR-NIN 2020, 6 to 12 months)';
            pro='about 10.5 g protein a day for 6 to 12 months (ICMR-NIN 2020)';
          } else {
            stage='9 to 11 months: finely chopped or mashed family food';
            pts=['3 to 4 meals a day plus 1 to 2 snacks, with breast milk (IAP 2016).',
                 'Each meal about half a 250 ml cup or bowl (IAP 2016 table).',
                 'Soft finger foods the baby can pick up: banana pieces, steamed carrot sticks, soft cooked vegetables.',
                 'No salt. Ask the paediatrician before adding any sugar or jaggery.'];
            cal='about 660 kcal a day in total, including breast milk (ICMR-NIN 2020, 6 to 12 months)';
            pro='about 10.5 g protein a day for 6 to 12 months (ICMR-NIN 2020)';
          }
          pts.push('If the baby is not breastfed, the paediatrician should confirm the milk type and amount. The IAP table for 12 to 23 months adds 1 to 2 cups of milk a day.');
          show('bg-sky-50 border-sky-300 text-sky-900',
            '<p class="text-xs font-bold uppercase tracking-wide opacity-70">Baby feeding plan</p>'+
            '<p class="font-bold mt-1">'+stage+'</p>'+
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">'+card('Energy need (reference)',cal)+card('Protein need (reference)',pro)+'</div>'+
            '<p class="text-sm font-bold mt-5">What to do now</p>'+list(pts)+
            '<p class="text-sm font-bold mt-5">Safety rules for every age</p>'+list([
              'No honey before 1 year (risk of infant botulism).',
              'No cow\\'s milk as the main drink before 1 year.',
              'Avoid choking hazards: whole nuts, popcorn, whole grapes, hard raw vegetables and large pieces.',
              'Never put the baby to sleep with a bottle. Clean feeding utensils every time.',
              'Call the doctor for poor feeding, repeated vomiting or loose stools, fever, fewer wet nappies, or weight that is not increasing.'])+
            note('General guidance only. The paediatrician sets the exact plan, especially for premature babies or babies with health problems.'));
        }

        function conditionBox(cond){
          var t={
            diabetes:'Keep rice and roti portions steady, and follow the carbohydrate and meal-timing chart from your doctor or dietitian. Avoid sweet drinks and sweets. Check sugar as advised.',
            bp:'Salt raises BP most. Avoid pickle, papad, namkeen and chips, and keep added salt very low. Ask the doctor before adding potassium-rich foods.',
            heart:'Keep fried food, butter and ghee low. The fluid limit must be confirmed by your doctor.',
            kidney:'Protein and fluid limits must be set by your nephrologist. The protein and water numbers are not shown here.',
            thyroid:'Ask your doctor about the best time to take thyroid medicine in relation to food, and whether any foods need to be limited.'
          };
          if(!t[cond]) return '';
          return '<div class="mt-5 p-4 rounded-xl bg-white/80 text-sm"><strong>Your condition:</strong> '+t[cond]+' This plan does not replace your doctor\\'s diet chart.</div>';
        }

        function run(){
          var age=n('dp-age'), unit=v('dp-unit'), sex=v('dp-sex'), diet=v('dp-diet');
          var h=n('dp-h'), w=n('dp-w'), act=v('dp-act'), goal=v('dp-goal'), cond=v('dp-cond'), preg=v('dp-preg');
          if(preg==='yes') return fail('This tool does not make a plan for pregnancy or breastfeeding. Please ask your gynaecologist or doctor for a diet chart.');
          if(!(age>=0) || Math.floor(age)!==age) return fail('Please enter the age as a whole number.');
          var months = unit==='m' ? age : age*12;
          if(months>1320) return fail('Please enter an age up to 110 years.');
          var group = months<12 ? 'baby' : (months<216 ? 'child' : (months<720 ? 'adult' : 'elder'));
          if(group==='baby'){ return babyPlan(months); }
          if(!(h>=40&&h<=230)) return fail('Please enter a height between 40 and 230 cm.');
          if(!(w>=2&&w<=300)) return fail('Please enter a weight between 2 and 300 kg.');
          var yrs=Math.floor(months/12), C, protein, protText, water, bmiHtml='', plateSoft=(group==='elder'), kidney=(cond==='kidney');
          var head='';

          if(group==='child'){
            var ref=childRef(yrs,sex);
            C=ref.kcal;
            protein=ref.p*w;
            protText=Math.round(protein)+' g a day (ICMR-NIN 2020 RDA, '+ref.p+' g per kg)';
            water='About 1 to 1.5 litres a day, more in heat or when playing. (General guidance)';
            head='Child plan ('+yrs+' years)';
          } else if(group==='adult'){
            var f=FACTOR[act][sex==='male'?0:1];
            C=f*w;
            if(goal==='lose') C-=400;
            if(goal==='gain') C+=300;
            var floor = sex==='male' ? 1500 : 1200;
            if(C<floor){ C=floor; }
            protein=0.83*w;
            protText='At least '+Math.round(protein)+' g a day (ICMR-NIN 2020 RDA 0.83 g per kg). Up to '+Math.round(1.0*w)+' g is fine for most healthy adults.';
            water=(30*w/1000).toFixed(1)+' to '+(35*w/1000).toFixed(1)+' litres a day (general guidance, more in heat or exercise)';
            head='Adult plan ('+yrs+' years)';
          } else {
            var f2=FACTOR[act][sex==='male'?0:1];
            C=f2*w;
            protein=null;
            protText='1.0 to 1.2 g per kg: about '+Math.round(1.0*w)+' to '+Math.round(1.2*w)+' g a day (general guidance for older adults; ICMR-NIN 2020 does not list a 60+ value)';
            water='1.5 to 2 litres a day, unless your doctor has set a lower limit for heart or kidney disease';
            head='Elderly plan ('+yrs+' years)';
          }
          if(kidney){ protText='Your nephrologist must set this. Not shown for kidney disease.'; water='Your nephrologist must set this. Not shown for kidney disease.'; }

          var bmi=w/((h/100)*(h/100));
          var cat = bmi<18.5?'Underweight':(bmi<23?'Healthy range':(bmi<25?'Overweight (Indian cut-off)':'Obese (Indian cut-off)'));
          if(group!=='child'){
            var m2=h/100;
            bmiHtml=card('BMI',bmi.toFixed(1),cat+'. Healthy weight for your height: '+(18.5*m2*m2).toFixed(1)+' to '+(22.9*m2*m2).toFixed(1)+' kg.');
          } else {
            bmiHtml=card('Growth','Check with doctor','For children, growth is checked against age charts by the paediatrician, not by BMI.');
          }

          var goalNote = group==='adult' && goal!=='maintain' ? ('Goal: '+(goal==='lose'?'gradual weight loss (about 400 kcal below maintenance)':'gradual weight gain (about 300 kcal above maintenance)')+'. ') : '';
          var floorNote = (group==='adult' && goal==='lose' && C===(sex==='male'?1500:1200)) ? 'Calories were not set below '+(sex==='male'?1500:1200)+' a day for safety. ' : '';
          var summary='<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">'+
            card('Calories per day', r10(C)+' kcal', 'About '+r10(C-100)+' to '+r10(C+100)+' kcal to keep your weight steady. '+goalNote+floorNote)+
            card('Protein per day', protText)+
            card('Water per day', water)+
            card('Cooking oil and ghee per day', oilText(C))+
            bmiHtml+
          '</div>';

          var plan='<p class="text-sm font-bold mt-6">Your meals</p>'+mealPlan(C, diet, plateSoft, group==='child');

          var rules;
          if(group==='child'){
            rules=['Three meals and two snacks a day, with milk and fruit. Avoid sugary drinks, packaged juice, chips and sweets.','Include dal, paneer, egg or fish, vegetables and fruit in every day\\'s food.','Encourage play and daily activity.','Growth must be checked by the paediatrician at regular visits.'];
          } else if(group==='elder'){
            rules=['Small, soft meals 5 to 6 times a day. Include protein at every meal.','Sit upright while eating and for 30 minutes after meals.','If the person coughs or chokes while eating, tell the doctor. This can be a swallowing problem.','If appetite falls or weight drops without reason, call the doctor.'];
          } else {
            rules=['Half the plate: vegetables. One quarter: dal, paneer, egg, chicken, fish or soya. One quarter: whole grains.','Keep salt low. Avoid pickle, papad, namkeen and packaged snacks.','Limit sweets, fried food and sugary drinks.','Walk or exercise 30 minutes most days, as your doctor advises.'];
          }
          var rulesHtml='<p class="text-sm font-bold mt-5">Rules for you</p>'+list(rules);

          show('bg-emerald-50 border-emerald-300 text-emerald-900',
            '<p class="text-xs font-bold uppercase tracking-wide opacity-70">'+head+'</p>'+
            summary+plan+rulesHtml+conditionBox(cond)+
            note('These numbers are estimates from the ICMR-NIN 2020 energy and protein values, not a medical prescription. For weight change, illness or a diet for children or older adults, see a doctor or dietitian.')+
            note('Sources: ICMR-NIN, Nutrient Requirements for Indians and the RDA (brief note, 2020): https://www.nin.res.in/rdabook/brief_note.pdf . IAP Infant and Young Child Feeding Guidelines 2016, Indian Pediatrics: https://indianpediatrics.net/aug2016/703.pdf'));
        }

        document.getElementById('dp-go').addEventListener('click', run);
        ['dp-age','dp-h','dp-w'].forEach(function(id){ document.getElementById(id).addEventListener('keydown', function(e){ if(e.key==='Enter'){ run(); } }); });
      })();
      </script>`
  });
}

module.exports = { TOOLS, GUIDE, renderToolsHub, renderGuide };
