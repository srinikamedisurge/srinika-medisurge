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
    name: 'Diet Plan Finder by Age',
    desc: 'Feeding stages for a baby, a daily healthy plate for adults, and a soft, protein-rich plan for elders.',
    title: 'Diet Plan by Age: Baby, Adult & Elderly Calculator | Srinika',
    metaDescription: 'Free diet plan finder for Indian families: feeding stages for babies (0-12 months), calories and healthy plate for adults, soft protein-rich plan for elderly. Srinika Lucknow.',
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
    h1: 'Diet Plan Finder by Age: Baby, Adult and Elderly',
    intro: 'Choose the age group. See a feeding plan for a baby, a daily healthy plate for an adult, or a soft, protein-rich plan for an elderly person.',
    slug: 'diet-plan-by-age',
    waText: 'Namaste Dr. Piyush, I used the diet plan finder on your website and would like guidance for my family member.',
    related: [
      { name: 'Online doctor consultation', url: '/services/online-doctor-consultation/' },
      { name: 'Elderly care at home', url: '/conditions/elderly-care-at-home-lucknow/' },
      { name: 'BMI Calculator (Indian cut-offs)', url: '/tools/bmi-calculator/' }
    ],
    faqs: [
      { q: 'Is this a feeding chart for my baby?', a: 'It is general guidance by age in months. The paediatrician decides the exact feeding plan, especially for premature babies, babies with weight or health problems, and babies on formula.' },
      { q: 'How accurate is the calorie figure?', a: 'It is an estimate for keeping your current weight, using a standard formula with your age, height, weight, sex and activity. It is not meant for children, pregnant women or people with a medical diet. For weight loss or gain, talk to a doctor or dietitian.' },
      { q: 'My parent has diabetes or BP. Should I use the plan above?', a: 'Use the general plate ideas only as a base. Follow the diet chart given by the doctor for diabetes, BP, heart or kidney problems. Our team can help the family arrange a doctor call or home visit.' }
    ],
    body: `
      <div class="grid grid-cols-1 gap-4">
        <div>
          <label class="${LABEL}" for="dp-group">Who is this plan for?</label>
          <select id="dp-group" class="${FIELD}">
            ${opt('baby', 'Baby (0 to 12 months)')}
            ${opt('adult', 'Adult (18 to 59 years)')}
            ${opt('elder', 'Elderly (60 years and above)')}
          </select>
        </div>
      </div>

      <div id="dp-baby-fields" class="mt-5">
        <label class="${LABEL}" for="dp-bm">Baby's age (in completed months)</label>
        <input id="dp-bm" type="number" inputmode="numeric" min="0" max="12" step="1" placeholder="e.g. 7" class="${FIELD}">
      </div>

      <div id="dp-adult-fields" class="hidden mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><label class="${LABEL}" for="dp-age">Age (years)</label><input id="dp-age" type="number" inputmode="numeric" min="18" max="110" placeholder="e.g. 45" class="${FIELD}"></div>
        <div><label class="${LABEL}" for="dp-sex">Sex</label><select id="dp-sex" class="${FIELD}">${opt('female', 'Female')}${opt('male', 'Male')}</select></div>
        <div><label class="${LABEL}" for="dp-h">Height (cm)</label><input id="dp-h" type="number" inputmode="decimal" min="100" max="230" placeholder="e.g. 160" class="${FIELD}"></div>
        <div><label class="${LABEL}" for="dp-w">Weight (kg)</label><input id="dp-w" type="number" inputmode="decimal" min="20" max="300" placeholder="e.g. 62" class="${FIELD}"></div>
        <div><label class="${LABEL}" for="dp-act">Daily activity</label><select id="dp-act" class="${FIELD}">${opt('1.2', 'Mostly sitting (office or home chores)')}${opt('1.375', 'Light activity (walks, light work)')}${opt('1.55', 'Moderate activity (exercise or physical work most days)')}</select></div>
        <div><label class="${LABEL}" for="dp-cond">Any long-term illness?</label><select id="dp-cond" class="${FIELD}">${opt('none', 'No known condition')}${opt('yes', 'Diabetes, BP, heart or kidney problem')}</select></div>
      </div>

      <div class="mt-6"><button type="button" id="dp-go" class="${BTN} w-full">Show the plan</button></div>
      <div id="dp-out" class="hidden" role="status" aria-live="polite"></div>

      <script>
      (function(){
        var g=document.getElementById('dp-group'), bf=document.getElementById('dp-baby-fields'), af=document.getElementById('dp-adult-fields'), out=document.getElementById('dp-out');
        function v(id){return document.getElementById(id).value;}
        function list(items){return '<ul class="list-disc pl-5 space-y-1.5 text-sm mt-2">'+items.map(function(i){return '<li>'+i+'</li>';}).join('')+'</ul>';}
        function box(tone,html){out.className='mt-6 rounded-2xl border p-5 '+tone; out.innerHTML=html;}
        function err(msg){box('bg-slate-50 border-slate-200 text-slate-700','<p class="text-sm">'+msg+'</p>');}
        function note(text){return '<p class="text-xs text-slate-500 mt-4">'+text+'</p>';}

        function babyPlan(){
          var m=parseFloat(v('dp-bm'));
          if(!(m>=0&&m<=12&&Math.floor(m)===m)){ return err("Please enter the baby's age in whole months, from 0 to 12. For toddlers and older children, please speak to a paediatrician."); }
          var stage, tips;
          if(m<6){
            stage="Stage 1 (0 to 5 months): breast milk only";
            tips=["Breastfeed on demand, whenever the baby shows hunger signs. Frequent feeds are normal at this age.",
                  "Do not give water, honey, tea, herbal drinks or any other food unless the paediatrician advises it.",
                  "If the baby is on formula, follow the paediatrician's advice on the type and amount. Do not change or dilute it on your own.",
                  "Ask the paediatrician about vitamin D drops and the vaccine schedule."];
          } else if(m<9){
            stage="Stage 2 (6 to 8 months): soft mashed food starts, breast milk continues";
            tips=["Begin with one food at a time, mashed smooth: ragi or rice porridge, mashed dal with khichdi, banana, potato, pumpkin or carrot.",
                  "Give 2 small meals a day after breast milk. Start with a teaspoon or two and increase slowly.",
                  "Wait 3 to 4 days between new foods so that any rash, vomiting or loose stools can be noticed.",
                  "Iron-rich foods such as ragi, dal, green leafy vegetables and egg yolk are important at this age."];
          } else if(m<12){
            stage="Stage 3 (9 to 11 months): mashed family food, 3 meals and 1 or 2 snacks";
            tips=["Soft khichdi, dalia, idli, or soft roti mashed with dal, curd, paneer or soft cooked vegetables.",
                  "Soft finger foods the baby can hold: banana pieces, steamed carrot sticks, soft cooked vegetables.",
                  "Keep breastfeeding alongside solids.",
                  "Use very little oil or ghee. Do not add salt or sugar."];
          } else {
            stage="Stage 4 (12 months): family food in soft, small pieces";
            tips=["Most family foods can be given, cut small, soft and mildly spiced.",
                  "Whole milk can be given as a drink from 12 months. Breastfeeding can continue.",
                  "Honey can be given only from 12 months onwards.",
                  "Keep salt and sugar low. Offer water with meals."];
          }
          var rules=["No honey before 1 year (risk of infant botulism).",
                     "No cow's milk as the main drink before 1 year.",
                     "No added salt or sugar, and no sweets, biscuits or packaged juice.",
                     "Avoid choking hazards: whole nuts, popcorn, whole grapes, hard raw vegetables and large pieces of food.",
                     "Never put the baby to sleep with a bottle. Clean feeding utensils every time.",
                     "Call the doctor for poor feeding, repeated vomiting or loose stools, fever, fewer wet nappies, or weight that is not increasing."];
          box('bg-sky-50 border-sky-300 text-sky-900',
            '<p class="text-xs font-bold uppercase tracking-wide opacity-70">Baby feeding plan</p>'+
            '<p class="font-bold mt-1">'+stage+'</p>'+
            '<p class="text-sm font-bold mt-4">What to do now</p>'+list(tips)+
            '<p class="text-sm font-bold mt-4">Safety rules for every age</p>'+list(rules)+
            note("General guidance only. The paediatrician sets the exact plan, especially for premature babies or babies with health problems."));
        }

        function adultPlan(elder){
          var age=parseFloat(v('dp-age')), sex=v('dp-sex'), h=parseFloat(v('dp-h')), w=parseFloat(v('dp-w')), act=parseFloat(v('dp-act')), cond=v('dp-cond');
          if(elder){ if(!(age>=60&&age<=110)) return err("Please enter an age from 60 to 110 years for the elderly plan. For ages 18 to 59, choose the Adult option."); }
          else { if(!(age>=18&&age<=59)) return err("Please enter an age from 18 to 59 years for the adult plan. For people aged 60 and above, choose the Elderly option."); }
          if(!(h>=100&&h<=230&&w>=20&&w<=300)) return err("Please enter a height between 100 and 230 cm and a weight between 20 and 300 kg.");
          var bmr=10*w+6.25*h-5*age+(sex==='male'?5:-161);
          var kcal=bmr*act;
          var kLo=Math.round((kcal-100)/10)*10, kHi=Math.round((kcal+100)/10)*10;
          var pLo=Math.round((elder?1.0:0.8)*w), pHi=Math.round((elder?1.2:1.0)*w);
          var fl=elder?'1.5':(30*w/1000).toFixed(1), fh=elder?'2.0':(35*w/1000).toFixed(1);
          var plate, title, tone;
          if(elder){
            title='Elderly plan (60 years and above)'; tone='bg-emerald-50 border-emerald-300 text-emerald-900';
            plate=["Soft, easy-to-chew meals: khichdi, dalia, soft roti dipped in dal, idli or upma.",
                   "One protein at each meal: dal, paneer, tofu, egg, or fish or chicken cooked soft.",
                   "Soft cooked vegetables such as lauki, tori, pumpkin, spinach, carrot and beans.",
                   "One bowl of curd or a glass of milk a day, unless the doctor has advised otherwise.",
                   "Soft fruit such as banana, papaya, chikoo or stewed apple.",
                   "Five or six small meals a day rather than two large ones. Keep salt low if BP is high."];
          } else {
            title='Adult plan (18 to 59 years)'; tone='bg-emerald-50 border-emerald-300 text-emerald-900';
            plate=["Half the plate: seasonal vegetables and a salad.",
                   "One quarter: protein such as dal, rajma, chana, paneer, soya, eggs, chicken or fish.",
                   "One quarter: whole grains such as roti, brown rice, millets or oats.",
                   "One bowl of curd and one or two fruits a day.",
                   "Keep cooking oil to about 4 teaspoons (20 g) a day, and use less sugar, sweets and fried snacks."];
          }
          var cards=
            '<p class="text-xs font-bold uppercase tracking-wide opacity-70">'+title+'</p>'+
            '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">'+
              '<div class="bg-white/70 rounded-xl p-3"><p class="text-xs font-bold opacity-70">Calories to keep weight</p><p class="font-extrabold text-lg">'+kLo+' to '+kHi+' kcal</p></div>'+
              '<div class="bg-white/70 rounded-xl p-3"><p class="text-xs font-bold opacity-70">Protein per day</p><p class="font-extrabold text-lg">'+pLo+' to '+pHi+' g</p></div>'+
              '<div class="bg-white/70 rounded-xl p-3"><p class="text-xs font-bold opacity-70">Water per day</p><p class="font-extrabold text-lg">'+fl+' to '+fh+' L</p></div>'+
            '</div>'+
            '<p class="text-sm font-bold mt-5">How to build the plate</p>'+list(plate);
          if(elder){
            cards+='<p class="text-sm font-bold mt-5">Safety tips for older adults</p>'+list([
              "Sit upright while eating and for 30 minutes after meals.",
              "If the person coughs or chokes while eating, or food feels stuck, tell the doctor. This can be a swallowing problem.",
              "Do not skip meals when unwell. If appetite falls for more than a few days or weight drops without reason, call the doctor.",
              "Keep the fluid amount as the doctor advises. Heart or kidney patients may need a lower limit."]);
          }
          if(cond==='yes'){
            cards+='<div class="mt-5 p-4 rounded-xl bg-white/80 text-sm"><strong>Long-term illness:</strong> follow the diet chart given by the doctor for diabetes, BP, heart or kidney problems. The numbers above are general. For kidney disease, do not raise protein or fluid unless the nephrologist advises it.</div>';
          }
          cards+=note("The calorie figure is an estimate for keeping the current weight. For weight loss or gain, or weight change without a reason, talk to a doctor or dietitian. Not for children or pregnant women.");
          box(tone, cards);
        }

        function setFields(){
          var isBaby=g.value==='baby';
          bf.className=isBaby?'mt-5':'hidden';
          af.className=isBaby?'hidden':'mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4';
          out.className='hidden'; out.innerHTML='';
        }
        function run(){ if(g.value==='baby'){ babyPlan(); } else { adultPlan(g.value==='elder'); } }
        g.addEventListener('change', setFields);
        document.getElementById('dp-go').addEventListener('click', run);
        ['dp-bm','dp-age','dp-h','dp-w'].forEach(function(id){ document.getElementById(id).addEventListener('keydown', function(e){ if(e.key==='Enter'){ run(); } }); });
        setFields();
      })();
      </script>`
  });
}

module.exports = { TOOLS, GUIDE, renderToolsHub, renderGuide };
