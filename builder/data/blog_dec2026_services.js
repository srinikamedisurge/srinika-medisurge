// Blog posts added 29 Nov 2026 to support the new services: ECG at home, dialysis patient support, stoma care,
// insulin at home, mobility and bedsore equipment, rent vs buy, palliative care and postnatal care (English + Hindi).
// General education only: no dose numbers, no oxygen flow rates, no prices, no promise of outcome.
// Dr. Piyush Saxena should read these once (see medical-review-checklist.md).
const A = 'class="text-sky-600 font-semibold hover:underline"';
const h2 = t => `<h2 class="text-2xl font-bold text-slate-900 mt-8 mb-4">${t}</h2>`;
const p = t => `<p class="text-slate-600 leading-relaxed mb-4">${t}</p>`;
const lead = t => `<p class="lead text-lg text-slate-700 leading-relaxed font-medium mb-6">${t}</p>`;
const ul = items => `<ul class="list-disc pl-6 space-y-2 text-slate-600 mb-6">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
const ol = items => `<ol class="list-decimal pl-6 space-y-2 text-slate-600 mb-6">${items.map(i => `<li>${i}</li>`).join('')}</ol>`;
const link = (url, text) => `<a href="${url}" ${A}>${text}</a>`;

const NOTE_EN = `
      <div class="p-6 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl my-8">
        <h4 class="text-lg font-bold text-amber-900 mb-2"><i class="fa-solid fa-triangle-exclamation mr-2"></i> Important Medical Disclaimer</h4>
        <p class="text-sm text-amber-800 leading-relaxed">
          This guide is for general education and does not replace a doctor's examination. If the patient has severe breathlessness, chest pain, heavy bleeding, fainting, confusion or a seizure, call the national emergency helpline 108 or go to the nearest hospital emergency department immediately. Do not start, stop or change any medicine, insulin dose, oxygen or dialysis schedule without your doctor's advice.
        </p>
      </div>`;

const NOTE_HI = `
      <div class="p-6 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl my-8">
        <h4 class="text-lg font-bold text-amber-900 mb-2"><i class="fa-solid fa-triangle-exclamation mr-2"></i> ज़रूरी चिकित्सकीय सूचना</h4>
        <p class="text-sm text-amber-800 leading-relaxed">
          यह लेख केवल सामान्य जानकारी के लिए है और डॉक्टर की जाँच का विकल्प नहीं है। अगर मरीज को साँस लेने में बहुत तकलीफ़, सीने में दर्द, ज़्यादा खून बहना, बेहोशी, भ्रम या दौरा पड़े, तो तुरंत 108 पर कॉल करें या नज़दीकी अस्पताल की इमरजेंसी में जाएँ। डॉक्टर की सलाह के बिना कोई दवा, इंसुलिन की मात्रा, ऑक्सीजन या डायलिसिस का शेड्यूल शुरू, बंद या बदलें नहीं।
        </p>
      </div>`;

const AUTHOR = "Srinika Medisurge Medical Team (Guided by Dr. Piyush Saxena)";
const DATE = "2026-11-29";

const POSTS = [
  /* ---------------------------------------------------------------- English */
  {
    slug: "ecg-at-home-when-is-it-needed-lucknow",
    title: "ECG at Home in Lucknow: When It Helps and When You Must Go to a Hospital",
    shortTitle: "ECG at Home: When Is It Needed",
    date: DATE,
    author: AUTHOR,
    metaTitle: "ECG at Home Lucknow | When It Helps & When to Rush",
    metaDescription: "When is an ECG at home enough, and when is it an emergency? A clear guide for Lucknow families on palpitations, chest pain, elderly patients and reports.",
    readTime: "5 min read",
    category: "Heart Health",
    excerpt: "A home ECG is a convenient way to check the heart rhythm of an elderly or bedridden patient, but it is not for emergencies. Here is how to tell the difference.",
    relatedServices: ["ecg-at-home-lucknow", "nebulization-vitals-ecg-at-home", "doctor-home-visit-lucknow"],
    relatedTools: ["vitals-checker"],
    contentHtml: [
      lead("An ECG (electrocardiogram) records the electrical activity of the heart. For many patients, especially elderly and bedridden ones, getting one at home saves a tiring hospital trip. But an ECG is not the right first step for every heart-related symptom. This guide explains when a home ECG is helpful and when you should go to a hospital straight away."),
      h2("When a home ECG is a sensible choice"),
      ul([
        "A doctor has advised an ECG as part of a routine check, before surgery or as a follow-up for known heart disease.",
        "An elderly or bedridden patient has occasional palpitations, mild dizziness or tiredness and is otherwise stable.",
        "The patient has diabetes, high blood pressure or high cholesterol and needs a periodic heart check.",
        "You want a doctor's opinion on an old ECG report or a new set of symptoms before deciding on the next step."
      ]),
      h2("When it is an emergency: do not wait for a home visit"),
      ul([
        "Chest pain, pressure or heaviness that lasts more than a few minutes, or spreads to the arm, jaw or back.",
        "Chest discomfort with sweating, nausea or breathlessness.",
        "Fainting or near-fainting, or a very fast, irregular heartbeat with weakness.",
        "Sudden severe breathlessness."
      ]),
      p("In these cases call <strong>108</strong> or go to the nearest hospital emergency department immediately. A hospital can do an ECG, blood tests and treatment together. See also our guide on " + link("/blog/when-is-bipap-oxygen-support-needed-at-home/", "when breathlessness needs urgent help") + "."),
      h2("What happens during a home ECG"),
      ol([
        "The patient lies flat and relaxed. A nurse cleans small spots on the chest, arms and legs.",
        "Electrodes are attached and a 12-lead tracing is recorded, usually in a few minutes.",
        "Pulse, blood pressure and SpO2 are checked at the same time.",
        "A doctor reviews the tracing and explains the result. The report is shared as a PDF so you can show it to your cardiologist."
      ]),
      h2("What an ECG can and cannot tell you"),
      p("An ECG can show a rhythm problem, signs of strain on the heart or evidence of a heart attack. It can also look normal between episodes of a rhythm problem or in the early minutes of a heart attack. A normal ECG therefore does not mean the heart is perfectly healthy. Your doctor will combine it with symptoms, blood pressure, blood tests and sometimes an echo."),
      h2("Keep a simple heart log"),
      p("Note the date, time, symptom, pulse and BP each time something happens. The " + link("/tools/vitals-checker/", "Vitals Reference Checker") + " helps you see where a reading sits against common adult ranges, and a short log makes every doctor visit more useful. Our " + link("/services/ecg-at-home-lucknow/", "ECG at home service") + " covers Gomti Nagar, Indira Nagar, Hazratganj and other parts of Lucknow."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "Is an ECG done at home accurate?", a: "A 12-lead digital ECG recorded at home uses the same type of tracing as a hospital ECG. Accuracy depends on correct lead placement and on a doctor reading it with the patient's symptoms in mind." },
      { q: "Can I use a home ECG if I have chest pain?", a: "No. Chest pain with sweating, breathlessness or pain spreading to the arm or jaw is an emergency. Call 108 or go to a hospital emergency department immediately." },
      { q: "Who reads the ECG report?", a: "A doctor from our team reviews the tracing and explains it to the family. You can also take the PDF to your own cardiologist." }
    ]
  },
  {
    slug: "dialysis-patient-care-at-home-lucknow-guide",
    title: "Caring for a Dialysis Patient at Home: Fistula Care, Diet, Fluids and Warning Signs",
    shortTitle: "Dialysis Patient Care at Home",
    date: DATE,
    author: AUTHOR,
    metaTitle: "Dialysis Patient Care at Home | Fistula, Diet & Fluids",
    metaDescription: "A practical guide for families of dialysis patients in Lucknow: fistula care, fluid and diet limits, post-dialysis weakness and warning signs. Call +91 96530 01359.",
    readTime: "7 min read",
    category: "Kidney Care",
    excerpt: "Dialysis takes place at a centre, but the days in between are where families make the biggest difference. These are the daily basics for fistula care, fluids, diet and when to call for help.",
    relatedServices: ["dialysis-patient-care-support-lucknow", "patient-attendant-lucknow", "home-nursing-lucknow"],
    relatedTools: ["vitals-checker"],
    contentHtml: [
      lead("Hemodialysis is done at a dialysis centre, usually three times a week. The rest of the week, the patient and family manage fluids, food, medicines and the fistula at home. Good care in between keeps sessions smoother and helps the patient feel stronger. This guide covers the basics. Always follow your nephrologist's instructions, which are specific to each patient."),
      h2("Looking after the fistula or dialysis catheter"),
      ul([
        "<strong>Feel the buzz every day.</strong> A working fistula has a gentle vibration (thrill) when you rest your fingers on it. If it is gone, call the dialysis centre the same day.",
        "<strong>Protect the arm.</strong> No BP cuff, blood draw, drip or injection in the fistula arm unless the nephrologist says so.",
        "Do not wear tight watches, bangles or sleeves on that arm, and do not carry heavy bags on it or sleep on it.",
        "Keep the skin clean and watch for redness, swelling, pus or pain. A neck or chest catheter must be kept dry and covered, and only the dialysis team should open it.",
        "After the needles are removed, press as the nurse showed you. If bleeding does not stop, keep firm pressure and seek help."
      ]),
      h2("Fluids and salt"),
      p("When the kidneys do not pass much urine, fluid builds up in the body between sessions. This causes swelling, high blood pressure and breathlessness. The nephrologist sets a daily fluid limit for each patient, which includes tea, soup, milk, water and watery fruits. A small cup, ice chips and rinsing the mouth can help with thirst. Less salt means less thirst, so avoid pickles, papad, packaged snacks and extra salt at the table."),
      h2("Food: what the nephrologist may restrict"),
      p("Many dialysis patients are asked to control potassium, phosphorus and salt, and also to eat enough protein. The exact list differs from patient to patient and from blood report to blood report, so ask your dietitian instead of copying someone else's chart. Do not start herbal remedies or supplements without checking with the nephrologist."),
      h2("After a dialysis session"),
      ul([
        "Weakness, tiredness and a mild fall in blood pressure after dialysis are common. The patient should rest and sit up slowly.",
        "Weigh the patient at the same time every day. A fast weight gain between sessions means too much fluid has been taken.",
        "Write down BP, pulse and weight after every session. Our " + link("/tools/vitals-checker/", "Vitals Reference Checker") + " can help, but the dialysis team's targets are what matter.",
        "An attendant can help with transfers and walking and can escort the patient to the centre if the family cannot."
      ]),
      h2("Call the dialysis centre or doctor for"),
      ul([
        "Loss of the thrill in the fistula, or a fistula arm that turns cold, painful or blue.",
        "Redness, swelling or pus around the access site, or fever with chills.",
        "Fast weight gain, new swelling or worsening breathlessness.",
        "Muscle weakness, a very slow or irregular pulse, or severe vomiting. These can happen when potassium is high.",
        "Call <strong>108</strong> for chest pain, severe breathlessness, fainting or bleeding that cannot be stopped."
      ]),
      h2("What Srinika can and cannot do"),
      p("We do not perform hemodialysis at home. That needs a licensed dialysis unit. We can support the patient with nursing and attendant visits, vitals and weight charting, access-site observation and escort to the centre. Read about our " + link("/services/dialysis-patient-care-support-lucknow/", "dialysis patient care support") + ". Patients on peritoneal dialysis can also get nursing support if their nephrology team agrees, following their protocol."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "Can I measure BP on the fistula arm?", a: "No. BP, blood draws and injections should be done on the other arm unless the nephrologist has said otherwise." },
      { q: "Is it normal to feel weak after dialysis?", a: "Tiredness and mild weakness are common for some hours after dialysis. Dizziness, fainting, chest pain or breathlessness are not normal and need medical help." },
      { q: "Can a nurse stay with a dialysis patient at home?", a: "Yes. Nurses, attendants, GDAs and EMT staff can be arranged on a shift or monthly basis. Call +91 96530 01359 to discuss your needs." }
    ]
  },
  {
    slug: "colostomy-stoma-bag-care-at-home",
    title: "Colostomy and Stoma Bag Care at Home: Simple Steps for Families",
    shortTitle: "Colostomy & Stoma Bag Care",
    date: DATE,
    author: AUTHOR,
    metaTitle: "Colostomy & Stoma Bag Care at Home | Step-by-Step Guide",
    metaDescription: "How to change and empty a stoma bag, protect the skin and spot problems. A calm, step-by-step home guide for families in Lucknow. Call +91 96530 01359.",
    readTime: "6 min read",
    category: "Surgical Aftercare",
    excerpt: "A stoma can feel frightening at first. With a few simple habits, most families learn to manage the bag with confidence. These are the basics and the warning signs.",
    relatedServices: ["stoma-and-peg-tube-care-at-home-lucknow", "home-nursing-lucknow", "wound-dressing-at-home-lucknow"],
    relatedTools: [],
    contentHtml: [
      lead("A stoma is an opening on the abdomen made during surgery so that stool or urine can leave the body into a bag. It looks red and moist like the inside of the cheek and has no pain sensation. Many people live full lives with a stoma. Learning a few routines makes daily life much easier. Your surgeon or stoma nurse will give instructions specific to your type of stoma."),
      h2("The two parts of a stoma appliance"),
      p("The <strong>flange (base plate)</strong> sticks to the skin around the stoma. The <strong>bag</strong> attaches to the flange and collects the output. In a two-piece system the bag can be changed without removing the flange. In a one-piece system both are replaced together."),
      h2("Emptying the bag"),
      ul([
        "Empty it when it is about one-third to half full. A very full bag is heavy and can pull the flange off.",
        "Sit or stand comfortably, open the tail, empty into the toilet, wipe the tail and close it.",
        "Wash your hands before and after."
      ]),
      h2("Changing the appliance"),
      ol([
        "Gather supplies: new bag or flange, scissors, measuring guide, soft wipes, water, a disposal bag.",
        "Peel off the old flange gently from top to bottom while pressing the skin down. Do not rip it off.",
        "Clean the skin with warm water and a soft cloth. Avoid alcohol and strong soaps, then pat the skin dry.",
        "Check the stoma and the skin. A healthy stoma is red or pink and moist.",
        "Measure the stoma and cut the flange opening just a little larger than the stoma so it does not rub.",
        "Peel the backing, press the flange on from the bottom up and hold for a minute so it warms and sticks.",
        "Attach and close the bag, then dispose of the old one in a sealed bag."
      ]),
      h2("Protecting the skin"),
      p("Most skin problems come from leakage under the flange or a badly fitting opening. If there is redness or soreness, check the fit first. Your stoma nurse can suggest barrier powder, paste or rings that suit your skin. Do not use creams or oils around the flange unless advised, because they stop it from sticking."),
      h2("Call a doctor or stoma nurse if"),
      ul([
        "The stoma turns dark, purple or black.",
        "There is no output for a day with swelling, pain or vomiting.",
        "There is heavy bleeding, pus, severe pain or fever.",
        "The skin around the stoma is broken, blistered or the bag keeps leaking.",
        "In a sudden emergency such as severe pain with vomiting, call 108."
      ]),
      p("Our nurses can visit to change the bag, check the skin and teach a family member step by step. See " + link("/services/stoma-and-peg-tube-care-at-home-lucknow/", "stoma and PEG tube care at home") + " and the general " + link("/blog/hospital-discharge-home-care-checklist/", "hospital discharge home care checklist") + "."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "Is a stoma painful?", a: "The stoma itself has no pain sensation, but the skin around it can become sore if the flange leaks or is badly fitted." },
      { q: "Can a person with a stoma bathe?", a: "Yes. Most people can bathe with the bag on or off. Water does not enter the stoma. Avoid oily soaps near the flange." },
      { q: "How often should the flange be changed?", a: "It varies by product and skin, often every few days. Change it earlier if it is leaking or itching. Your surgeon or stoma nurse will tell you what is right for you." }
    ]
  },
  {
    slug: "insulin-injection-at-home-safe-steps",
    title: "Giving Insulin at Home: Safe Steps, Storage and What to Do in Low Sugar",
    shortTitle: "Giving Insulin at Home Safely",
    date: DATE,
    author: AUTHOR,
    metaTitle: "Insulin Injection at Home | Safe Steps, Storage & Low Sugar",
    metaDescription: "How to give insulin safely at home: injection sites, storage, needle disposal and what to do in low blood sugar. For families in Lucknow.",
    readTime: "6 min read",
    category: "Diabetes",
    excerpt: "Many elderly patients cannot inject themselves and many families are nervous. This guide covers the habits that make insulin safe at home. The dose itself always comes from the doctor.",
    relatedServices: ["diabetes-care-insulin-training-at-home-lucknow", "iv-drip-injection-at-home-lucknow", "home-nursing-lucknow"],
    relatedTools: ["vitals-checker"],
    contentHtml: [
      lead("Insulin is safe and effective when used correctly. Problems usually come from mistakes in the dose, timing, storage or injection technique, or from a missed meal. This guide shares the safe habits. It never replaces your doctor's prescription, and the dose should never be changed without the doctor's advice."),
      h2("Before every injection"),
      ol([
        "Wash your hands and check the label: the right insulin, the right patient and not expired.",
        "Check the insulin. Clear types should be clear. Cloudy types should be gently rolled to mix as instructed, not shaken hard.",
        "Attach a <strong>new needle</strong> to the pen or use a new syringe every time.",
        "Check the dose on the dial. If a pen is used, do the safety (priming) test as instructed in its manual.",
        "Confirm that the patient will eat at the right time as advised by the doctor."
      ]),
      h2("Where and how to inject"),
      ul([
        "Common sites are the abdomen (staying a few finger-widths from the navel), the front and outer thigh, and the back of the upper arm.",
        "<strong>Rotate the spot</strong> within a site every time. Repeatedly using one spot causes hard lumps that stop insulin from absorbing properly.",
        "Pinch the skin if the needle is long or the person is thin, as your nurse shows you, insert the needle and press the plunger fully.",
        "Wait the number of seconds in the pen's instructions before removing the needle.",
        "Do not rub vigorously afterwards."
      ]),
      h2("Storage"),
      p("Keep unopened insulin in the refrigerator, not in the freezer and not directly against the cooling plate. The vial or pen in use can usually be kept at room temperature for the number of days printed on the pack. Keep it away from sunlight and heat, and do not leave it in a car. During power cuts, a clean container with a cold pack helps. Always read your brand's instructions."),
      h2("Needle disposal"),
      p("Never throw used needles loose in the bin. Put them in a hard plastic container such as a thick bottle with a lid, close it when it is about three-quarters full and give it to a clinic or nurse for safe disposal."),
      h2("Low sugar: recognise it fast"),
      ul([
        "Sweating, shaking, hunger, fast heartbeat, headache, irritability or sudden confusion.",
        "If the patient is awake and can swallow, check sugar if you can and give a sugary drink or glucose. Recheck after about 15 minutes and repeat if still low, then give a snack and call the doctor.",
        "If the patient is drowsy, unconscious or fitting, give nothing by mouth and call 108.",
        "Tell the doctor about every low-sugar episode, since the dose may need to change."
      ]),
      p("Keep a simple sugar log. Our blog on " + link("/blog/bp-and-sugar-monitoring-at-home-for-elderly/", "BP and sugar monitoring for elderly patients") + " explains how, and our nurses can visit to give insulin or train the family. See " + link("/services/diabetes-care-insulin-training-at-home-lucknow/", "diabetes care and insulin training at home") + ". For foot problems, read " + link("/blog/diabetic-foot-wound-care-at-home/", "diabetic foot wound care") + "."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "Can I reuse an insulin needle?", a: "It is best to use a new needle each time. Reused needles become blunt, hurt more and can cause lumps in the skin." },
      { q: "What if I forget a dose?", a: "Do not double the next dose on your own. Call your doctor or our nurse for guidance based on your type of insulin and the time that has passed." },
      { q: "Can a nurse come every day to give insulin?", a: "Yes, as prescribed by your doctor. Many families prefer to learn it and our nurse can teach them over a few visits." }
    ]
  },
  {
    slug: "wheelchair-walker-commode-chair-how-to-choose-elderly",
    title: "Wheelchair, Walker or Commode Chair: How to Choose for an Elderly Parent",
    shortTitle: "Wheelchair, Walker or Commode Chair",
    date: DATE,
    author: AUTHOR,
    metaTitle: "Wheelchair vs Walker vs Commode Chair | How to Choose",
    metaDescription: "Which mobility aid does your elderly parent need? A simple guide to wheelchairs, walkers and commode chairs for home use in Lucknow, with safety tips.",
    readTime: "5 min read",
    category: "Mobility & Equipment",
    excerpt: "The wrong aid can be unsafe and the right one can give back independence. Here is how to match a wheelchair, walker or commode chair to what your parent can actually do.",
    relatedServices: ["physiotherapy-at-home-lucknow", "patient-attendant-lucknow", "post-surgery-care-package-lucknow"],
    relatedTools: ["home-care-needs-finder"],
    contentHtml: [
      lead("After a fall, a surgery or a long illness, many elderly people lose confidence and strength. The right mobility aid keeps them moving and safe, but the wrong one can cause falls. Start by asking what the person can do today: stand, take a few steps, walk with help, or not at all. A physiotherapist or doctor can assess this in a single visit."),
      h2("Walker: for people who can stand and take steps"),
      ul([
        "Best after knee or hip surgery, fractures, or for general unsteadiness when the person can bear weight.",
        "A frame with wheels or a fixed frame is chosen by how much support is needed. Your physiotherapist will advise.",
        "The handles should be at wrist height when the arms hang down, with the elbows slightly bent.",
        "Keep it close, step into the frame and not behind it, and use it on dry, non-slip floors."
      ]),
      h2("Wheelchair: for people who cannot walk far safely"),
      ul([
        "Useful for hospital visits, outings or moving between rooms when walking is too tiring or risky.",
        "Check the seat width and depth so the person is supported and the skin is not pinched.",
        "Footrests must be in place and brakes locked before transfers.",
        "A pressure cushion helps if the person sits for long periods. Change position regularly to avoid sores."
      ]),
      h2("Commode chair: for safe toileting"),
      ul([
        "Helpful when the bathroom is far, the toilet is low, or the person cannot walk there at night.",
        "A fixed one beside the bed reduces night-time falls. A wheeled one can be rolled over the toilet.",
        "Armrests make standing and sitting easier. Lock the wheels and give privacy and time."
      ]),
      h2("Safe transfers matter more than the aid"),
      p("Most falls happen during transfers, such as bed to chair or chair to toilet. Bring the chair close to the bed, lock the brakes, ask the person to scoot forward and use the leg strength they have. The helper should keep their own back straight and bend the knees. Our " + link("/blog/how-to-turn-and-position-bedridden-patient-at-home/", "turning and positioning guide") + " covers safe handling, and a physiotherapist can teach your family in one session."),
      h2("Rent first if recovery is short"),
      p("A person recovering from a fracture may need a walker for only six to eight weeks. In that case renting is often better than buying. Read " + link("/blog/rent-vs-buy-medical-equipment-at-home-lucknow/", "rent vs buy: medical equipment at home") + ". Our " + link("/equipment/", "equipment page") + " lists wheelchairs, walkers and commode chairs for rent in Lucknow. Our " + link("/tools/home-care-needs-finder/", "Home Care Needs Finder") + " can help decide what support you need."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "How do I know if my parent needs a walker or a wheelchair?", a: "If your parent can stand and take a few steady steps with support, a walker may be enough. If walking is unsafe or too tiring, a wheelchair is better. A physiotherapist can assess this at home." },
      { q: "Can a commode chair be used in a small bathroom?", a: "Many commode chairs are compact, and some can be placed over the toilet. Measure the space and the door width before choosing." },
      { q: "Can I rent a wheelchair for a few days?", a: "Yes. Short and long rentals can be arranged in Lucknow. Call +91 96530 01359 or WhatsApp us for availability." }
    ]
  },
  {
    slug: "air-mattress-for-bedsore-prevention-how-it-works",
    dateModified: "2026-12-10",
    title: "Air Mattress for Bedsores: How It Works, Who Needs One and How to Use It Properly",
    shortTitle: "Air Mattress for Bedsore Prevention",
    date: DATE,
    author: AUTHOR,
    metaTitle: "Air Mattress for Patients: Uses, Benefits & Bedsore Care",
    metaDescription: "Uses and benefits of an air bed for bedridden patients: how an alternating-pressure mattress lowers bedsore risk, who needs one and how to use it right.",
    readTime: "5 min read",
    category: "Bedsore Prevention",
    excerpt: "An air mattress can lower pressure on the skin of a bedridden patient, but it does not replace turning, clean dry skin and good nutrition. Here is how to use it right.",
    relatedServices: ["wound-dressing-at-home-lucknow", "patient-attendant-lucknow", "stroke-paralysis-rehab-package-lucknow"],
    relatedTools: ["bedsore-risk-checker"],
    contentHtml: [
      lead("A bedsore (pressure ulcer) forms when constant pressure reduces blood flow to the skin, most often over the tailbone, heels, hips and elbows. Bedridden, paralysed, elderly and very thin or malnourished patients are at highest risk. An alternating-pressure air mattress is one of the tools that lower this risk. It is a helper, not a cure."),
      h2("How an alternating-pressure mattress works"),
      p("The mattress has rows of air cells connected to a small electric pump. The pump inflates and deflates the cells in turn, so the pressure under any one part of the body keeps changing. This gives the skin short breaks from pressure. It works best when the pump runs continuously and the cells are not damaged."),
      h2("Who benefits"),
      ul([
        "Patients who spend most of the day and night in bed, such as after a stroke, spinal injury or a long illness.",
        "Patients with reddened skin over bony areas, which is a sign that a sore may be starting.",
        "People with poor appetite, diabetes, incontinence or reduced sensation.",
        "Patients with an existing bedsore who need pressure kept off the area. A doctor should guide the choice."
      ]),
      h2("Setting it up"),
      ol([
        "Place the mattress on a flat bed base with the hose end towards the foot of the bed.",
        "Connect the hoses to the pump and hang or place the pump so the hoses are not bent or pinched.",
        "Switch on and allow time for the cells to inflate. Follow the pressure setting for the patient's weight as per the manual.",
        "Cover with a single thin cotton sheet. Thick layers, plastic sheets or many pillows reduce the effect.",
        "Check the pump sound and the cells every day."
      ]),
      h2("What the mattress does not replace"),
      ul([
        "<strong>Turning.</strong> Keep changing position about every two hours unless the doctor says otherwise. See " + link("/blog/how-to-turn-and-position-bedridden-patient-at-home/", "how to turn a bedridden patient") + ".",
        "Keeping the skin clean and dry, and changing diapers quickly.",
        "Good protein, fluids and nutrition as the doctor advises.",
        "Daily skin checks. Use the " + link("/tools/bedsore-risk-checker/", "Bedsore Risk Checker") + " to see how closely the skin needs watching."
      ]),
      h2("When to call a doctor or nurse"),
      p("Call if you see a red patch that does not fade in 30 minutes after pressure is removed, a blister, an open sore, black tissue, a bad smell, fever or a pump failure. Our nurses give " + link("/services/wound-dressing-at-home-lucknow/", "sterile wound dressing at home") + " and can set up a mattress on rent. Read the full " + link("/blog/bedsore-prevention-bedridden-patient-home/", "bedsore prevention guide") + "."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "What are the benefits of an air bed for patients?", a: "It keeps shifting pressure under the body, which lowers the risk of bedsores, makes long bed rest more comfortable and helps early pressure marks settle. It works best with regular turning, clean dry skin and good nutrition." },
      { q: "Can I get an air mattress on rent in Lucknow?", a: "Yes. Srinika Medisurge gives anti-bedsore air mattresses with pump on rent in Lucknow, with delivery and setup. See <a href=\"/equipment/\" class=\"text-sky-600 font-semibold hover:underline\">medical equipment on rent</a> or call +91 96530 01359." },
      { q: "Can an air mattress cure an existing bedsore?", a: "No. It helps reduce pressure so healing is possible, but wound care, turning, nutrition and a doctor's guidance are still needed." },
      { q: "Do I still need to turn the patient on an air mattress?", a: "Yes. The mattress lowers pressure but does not remove it, so regular repositioning is still important." },
      { q: "What if there is a power cut?", a: "Some mattresses stay inflated for a while. Turn the patient and keep the skin checked. Ask us about backup options for long outages." }
    ]
  },
  {
    slug: "rent-vs-buy-medical-equipment-at-home-lucknow",
    title: "Rent or Buy Medical Equipment for Home Use? A Practical Guide for Lucknow Families",
    shortTitle: "Rent vs Buy Medical Equipment",
    date: DATE,
    author: AUTHOR,
    metaTitle: "Rent vs Buy Medical Equipment at Home | Lucknow Guide",
    metaDescription: "Should you rent or buy a hospital bed, oxygen concentrator, wheelchair or nebulizer? How to decide, what to check and questions to ask. Call +91 96530 01359.",
    readTime: "6 min read",
    category: "Equipment Guide",
    excerpt: "Buying looks cheaper until the patient recovers and the machine sits unused. Renting looks easy until a long illness drags on. Here is how to decide.",
    relatedServices: ["bipap-oxygen-support-at-home-lucknow", "post-surgery-care-package-lucknow", "home-nursing-lucknow"],
    relatedTools: ["home-care-needs-finder"],
    contentHtml: [
      lead("When a patient comes home from hospital, families are often handed a list: hospital bed, oxygen, suction, wheelchair, nebulizer and more. Knowing which to rent and which to buy saves money and stress. There is no single right answer, but a few questions make it clear."),
      h2("Question 1: How long will it be needed?"),
      ul([
        "<strong>Weeks to a few months</strong> (after surgery or a fracture, a chest infection, recovery from illness): renting is usually the better fit.",
        "<strong>Many months or years</strong> (long-term oxygen, permanent paralysis): buying may make sense, especially for simple items.",
        "<strong>Not sure:</strong> start with a rental. You can always buy later when the doctor tells you it is long term."
      ]),
      h2("Question 2: How complex is the equipment?"),
      p("Machines such as BiPAP, oxygen concentrators, suction machines and infusion pumps need regular cleaning, calibration and servicing. With a rental, servicing and replacement are usually part of the arrangement. With a purchase you manage a breakdown yourself. For simple things like a walker, a commode chair or a pulse oximeter, buying is easier."),
      h2("Question 3: Will you need it urgently or at night?"),
      p("A rental company that can deliver the same day and replace a faulty machine quickly is a big help in an emergency. Ask about delivery time, backup machines and whether a technician will set up the equipment and teach the family. See " + link("/blog/oxygen-concentrator-at-home-safety-lucknow/", "oxygen concentrator safety at home") + " for why setup matters."),
      h2("What to check before renting"),
      ul([
        "Is the machine cleaned and disinfected between patients, and are masks, tubing and cannulas fresh?",
        "Who sets it up, shows the family how to use it and checks it is working?",
        "What happens if it fails at night, and what is the replacement time?",
        "Is there a deposit, and how are delivery and pick-up handled?",
        "Is a doctor's prescription needed, and who sets the machine settings? Settings such as oxygen flow or BiPAP pressure must be decided by a doctor."
      ]),
      h2("What to check before buying"),
      ul([
        "Buy from a licensed seller with a proper GST invoice and a manufacturer warranty.",
        "Ask who services the machine in Lucknow and what spare parts cost.",
        "Do not buy second-hand machines whose history and cleaning you cannot verify."
      ]),
      h2("A simple rule of thumb"),
      p("Rent the big, short-term, service-heavy items such as hospital bed, air mattress, oxygen concentrator, BiPAP, suction, wheelchair, walker. Buy small, personal or simple items such as a pulse oximeter, BP monitor, glucometer and thermometer. Our " + link("/equipment/", "equipment rental page") + " shows what is available, and our " + link("/tools/home-care-needs-finder/", "Home Care Needs Finder") + " helps you plan the rest. The " + link("/blog/hospital-discharge-home-care-checklist/", "hospital discharge checklist") + " is a good companion."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "Do I need a prescription to rent an oxygen concentrator or BiPAP?", a: "These are used on a doctor's advice, and the settings must come from the treating doctor. We can arrange a doctor consultation if you need one." },
      { q: "Can I rent equipment for just a few days?", a: "Yes. Daily, weekly and monthly rentals are available. Call +91 96530 01359 for availability and rates." },
      { q: "Who cleans the equipment?", a: "We disinfect equipment before every rental and supply fresh masks and tubing where relevant. The family should follow the cleaning steps we show during setup." }
    ]
  },
  {
    slug: "palliative-care-at-home-what-to-expect",
    title: "Palliative Care at Home: What It Is, What to Expect and How Families Can Prepare",
    shortTitle: "Palliative Care at Home: What to Expect",
    date: DATE,
    author: AUTHOR,
    metaTitle: "Palliative Care at Home | What It Is & What to Expect",
    metaDescription: "What palliative care at home means, who it is for, how it differs from hospice and how families in Lucknow can arrange comfort care. Call +91 96530 01359.",
    readTime: "7 min read",
    category: "Palliative Care",
    excerpt: "Palliative care is about comfort, dignity and support, and it can begin alongside treatment. This guide answers the questions families most often ask.",
    relatedServices: ["palliative-care-at-home-lucknow", "home-nursing-lucknow", "patient-attendant-lucknow"],
    relatedTools: ["home-care-needs-finder"],
    contentHtml: [
      lead("When someone is living with a serious illness, the family often faces many decisions at once. Palliative care is a form of care that focuses on comfort, symptom relief and quality of life for the patient, and on support for the family. It is not about giving up. It can begin at any stage of a serious illness and can run alongside treatment."),
      h2("Who is palliative care for"),
      ul([
        "People with advanced cancer, heart failure, kidney failure, lung disease, neurological disease or severe frailty.",
        "Patients whose treatment goals are now about comfort and quality of life, as decided with their doctors.",
        "Families who need guidance, nursing support and a clear plan at home."
      ]),
      h2("What palliative care at home can include"),
      ul([
        "<strong>Symptom comfort:</strong> pain, breathlessness, nausea, constipation, poor sleep and anxiety, managed through medicines prescribed by a doctor and gentle nursing care.",
        "<strong>Daily care:</strong> hygiene, positioning, mouth care, skin care and " + link("/blog/bedsore-prevention-bedridden-patient-home/", "bedsore prevention") + ".",
        "<strong>Medical support:</strong> dressings, catheter, feeding tube and stoma care, oxygen and suction when needed.",
        "<strong>Family support:</strong> clear information, training for caregivers and rest breaks through shift nursing or an attendant.",
        "<strong>Emotional and spiritual care:</strong> listening, respect for the patient's wishes and the family's beliefs."
      ]),
      h2("Palliative care vs hospice"),
      p("Palliative care can begin soon after diagnosis and can go alongside treatments such as chemotherapy or dialysis. Hospice care is for the final phase of life, when treatment aimed at cure has stopped. Your doctor can help you understand which fits your family's situation."),
      h2("How families can prepare"),
      ol([
        "Ask the treating doctor to explain the illness, the outlook and the goals of care in plain language.",
        "Keep the reports, prescriptions and contact numbers in one folder.",
        "Talk to the patient about their wishes where they are able to, such as where they want to be cared for.",
        "Arrange equipment such as a hospital bed, air mattress, oxygen or suction. See " + link("/blog/rent-vs-buy-medical-equipment-at-home-lucknow/", "rent vs buy medical equipment") + ".",
        "Share night duties. Caregivers who do not rest end up exhausted. A night nurse or attendant can help.",
        "Write down who to call and when. Keep 108 in mind for sudden severe changes."
      ]),
      h2("Caring for the carer"),
      p("Caregivers often forget their own health. Eat, sleep when you can, accept help and speak to someone about how you are feeling. Our " + link("/blog/how-to-choose-home-nurse-attendant-lucknow/", "guide to choosing a home nurse or attendant") + " can help you arrange support. You can read about our " + link("/services/palliative-care-at-home-lucknow/", "palliative care at home service") + " or call +91 96530 01359 to talk it through."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "Does palliative care mean treatment has stopped?", a: "No. Palliative care can be given along with treatment. It focuses on comfort and quality of life, and decisions about treatment stay with the patient, family and treating doctor." },
      { q: "Can pain be controlled at home?", a: "In most cases, yes, with medicines prescribed by a registered doctor and good nursing care. The doctor adjusts the plan based on how the patient feels." },
      { q: "Can nurses stay at night?", a: "Yes. Night-shift nurses and attendants can be arranged so the family can rest." }
    ]
  },
  {
    slug: "postnatal-care-first-six-weeks-mother-baby-home",
    title: "Postnatal Care at Home: The First Six Weeks for Mother and Newborn",
    shortTitle: "Postnatal Care: First Six Weeks",
    date: DATE,
    author: AUTHOR,
    metaTitle: "Postnatal Care at Home | First 6 Weeks Mother & Baby",
    metaDescription: "A practical guide for new parents in Lucknow: caesarean wound care, rest, breastfeeding, baby hygiene and warning signs in the first six weeks.",
    readTime: "7 min read",
    category: "Mother & Baby",
    excerpt: "The first six weeks after delivery are tiring and full of new questions. These are the basics for the mother's recovery, feeding and newborn care, and the signs that need a doctor.",
    relatedServices: ["new-mother-baby-care-at-home-lucknow", "wound-dressing-at-home-lucknow", "online-doctor-consultation"],
    relatedTools: ["home-care-needs-finder"],
    contentHtml: [
      lead("Coming home with a newborn is joyful and exhausting. The mother is healing from childbirth while learning to feed and care for a tiny baby, often with little sleep. A little planning and some help make a big difference. Follow the advice of your own obstetrician and paediatrician, and use this guide as a general checklist."),
      h2("The mother's recovery"),
      ul([
        "<strong>Rest.</strong> Sleep when the baby sleeps and let others handle the housework and visitors.",
        "<strong>Wound care.</strong> After a caesarean or stitches, keep the area clean and dry, change dressings as advised and watch for redness, swelling or discharge. A nurse can help, and see " + link("/services/wound-dressing-at-home-lucknow/", "wound dressing at home") + ".",
        "<strong>Bleeding.</strong> Some bleeding (lochia) is normal for several weeks and slowly becomes lighter.",
        "<strong>Food and fluids.</strong> Eat regular, nutritious meals and drink enough water, especially when breastfeeding.",
        "<strong>Walking.</strong> Short, gentle walks help circulation, but avoid heavy lifting until your doctor allows."
      ]),
      h2("Breastfeeding basics"),
      p("A good latch is the most important thing: the baby's mouth should cover much of the dark area around the nipple, the chin should touch the breast and the baby's head and body should be in line. Feeding on demand in the early weeks helps milk supply. Sore nipples, a poor latch or worry about milk should be discussed with a nurse or lactation expert early, since most problems can be fixed with small changes."),
      h2("Newborn care basics"),
      ul([
        "Always place the baby on the back to sleep on a firm surface with nothing loose in the cot.",
        "Keep the umbilical cord stump clean and dry and let it fall off on its own.",
        "Wash hands before handling the baby. Limit visitors, especially those who are unwell.",
        "A gentle sponge bath or bath as advised by your paediatrician is enough. Keep the baby warm and dry.",
        "Keep the vaccination schedule given by your paediatrician. Vaccines should be given at a clinic or hospital."
      ]),
      h2("Warning signs in the mother: call your doctor or 108"),
      ul([
        "Soaking a pad in an hour, or passing large clots.",
        "Fever, severe pain, foul-smelling discharge, or a wound that is red, swollen or opening.",
        "Severe headache, vision changes, chest pain or breathlessness.",
        "Pain, swelling or redness in one leg.",
        "Persistent low mood, hopelessness or thoughts of harming yourself or the baby. Please talk to a doctor or someone you trust now."
      ]),
      h2("Warning signs in the baby: contact a paediatrician at once"),
      ul([
        "Fever, or an unusually cold baby.",
        "Poor feeding, very sleepy and hard to wake, or fewer wet nappies.",
        "Yellow skin or eyes that is spreading or deepening.",
        "Fast or difficult breathing, blue lips, or a fit."
      ]),
      p("Our " + link("/services/new-mother-baby-care-at-home-lucknow/", "new mother and baby care service") + " provides a trained nurse at home on day, night or 24-hour plans, and our " + link("/services/physiotherapy-at-home-lucknow/", "home physiotherapy") + " can help with postnatal back pain. Our " + link("/doctors/", "doctor team") + " includes a women's health specialist."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "How soon after delivery can a nurse start at home?", a: "A nurse can start the day you reach home, or even earlier if you arrange it. Call +91 96530 01359 a few days before discharge if possible." },
      { q: "Is it normal to feel low after delivery?", a: "Mild mood swings in the first two weeks are common. If sadness is strong or lasts longer, talk to your doctor, because help is available and treatment works." },
      { q: "Do you give baby vaccines at home?", a: "No. Vaccines should be given at a clinic or hospital that follows proper storage. Our nurse can remind you of the schedule." }
    ]
  },

  /* ------------------------------------------------------------------ Hindi */
  {
    slug: "dialysis-mareez-ki-ghar-par-dekhbhal",
    lang: "hi-IN",
    title: "डायलिसिस मरीज़ की घर पर देखभाल: फिस्टुला, पानी, खाना और ख़तरे के संकेत",
    shortTitle: "डायलिसिस मरीज़ की घर पर देखभाल",
    date: DATE,
    author: AUTHOR,
    metaTitle: "डायलिसिस मरीज़ की घर पर देखभाल | फिस्टुला, खाना, पानी",
    metaDescription: "डायलिसिस के मरीज़ की घर पर देखभाल: फिस्टुला की सावधानी, पानी और नमक की सीमा, डायलिसिस के बाद कमज़ोरी और ख़तरे के संकेत। लखनऊ।",
    readTime: "6 मिनट",
    category: "किडनी की देखभाल",
    excerpt: "डायलिसिस सेंटर में होता है, लेकिन बीच के दिनों में घर की देखभाल से बहुत फ़र्क पड़ता है। फिस्टुला, पानी, खाने और ख़तरे के संकेतों की ज़रूरी बातें।",
    relatedServices: ["dialysis-patient-care-support-lucknow", "patient-attendant-lucknow", "home-nursing-lucknow"],
    relatedTools: ["vitals-checker"],
    contentHtml: [
      lead("हीमोडायलिसिस डायलिसिस सेंटर में होता है, आमतौर पर हफ़्ते में तीन बार। बाकी दिनों में पानी, खाना, दवा और फिस्टुला की देखभाल घर पर परिवार को करनी होती है। यह लेख मोटी-मोटी बातें बताता है। हर मरीज़ के लिए नेफ्रोलॉजिस्ट की सलाह सबसे ऊपर है।"),
      h2("फिस्टुला की देखभाल"),
      ul([
        "<strong>रोज़ कंपन महसूस करें।</strong> फिस्टुला पर उँगली रखने पर हल्की धड़कन या सरसराहट (थ्रिल) महसूस होनी चाहिए। न मिले तो उसी दिन डायलिसिस सेंटर को बताएँ।",
        "उस हाथ में BP नहीं नापना चाहिए, खून नहीं निकलवाना चाहिए और इंजेक्शन या ड्रिप नहीं लगवानी चाहिए, जब तक नेफ्रोलॉजिस्ट न कहें।",
        "उस हाथ में कसी घड़ी, चूड़ी या तंग आस्तीन न पहनें, भारी बैग न उठाएँ और उस पर सोएँ नहीं।",
        "त्वचा साफ़ रखें। लालिमा, सूजन, मवाद या दर्द दिखे तो बताएँ। गले या सीने में लगा कैथेटर सूखा और ढका रखें, उसे केवल डायलिसिस टीम खोले।"
      ]),
      h2("पानी और नमक"),
      p("जब किडनी कम पेशाब बनाती है तो सेशनों के बीच शरीर में पानी जमा होता है। इससे सूजन, ब्लड प्रेशर बढ़ना और साँस फूलना हो सकता है। नेफ्रोलॉजिस्ट हर मरीज़ की रोज़ की पानी की सीमा तय करते हैं, जिसमें चाय, दूध, सूप और पानी सब गिने जाते हैं। नमक कम रखें, क्योंकि नमक से प्यास बढ़ती है। अचार, पापड़ और पैकेट वाले नमकीन से बचें।"),
      h2("खाना"),
      p("कई मरीज़ों को पोटैशियम, फॉस्फोरस और नमक सीमित रखने को कहा जाता है, साथ ही पर्याप्त प्रोटीन भी लेना होता है। सूची हर मरीज़ की खून की रिपोर्ट के हिसाब से बदलती है, इसलिए किसी और का चार्ट न अपनाएँ, अपने डाइटिशियन से पूछें। नेफ्रोलॉजिस्ट से पूछे बिना जड़ी-बूटी या सप्लीमेंट न लें।"),
      h2("डायलिसिस के बाद"),
      ul([
        "कुछ घंटे थकान और कमज़ोरी, BP में हल्की गिरावट आम है। आराम करें और धीरे-धीरे उठें।",
        "रोज़ एक ही समय पर वज़न लें। सेशनों के बीच वज़न तेज़ी से बढ़े तो पानी ज़्यादा जमा हुआ है।",
        "हर सेशन के बाद BP, नब्ज़ और वज़न लिख लें। " + link("/tools/vitals-checker/", "वाइटल्स रेफरेंस चेकर") + " एक आम संदर्भ देता है, पर आपके डायलिसिस सेंटर के लक्ष्य ही मायने रखते हैं।",
        "अटेंडेंट मरीज़ को सहारा देने और सेंटर तक ले जाने-लाने में मदद कर सकता है।"
      ]),
      h2("तुरंत सेंटर या डॉक्टर को बताएँ"),
      ul([
        "फिस्टुला की धड़कन बंद हो जाए, या हाथ ठंडा, नीला या बहुत दर्द वाला हो।",
        "फिस्टुला या कैथेटर के आसपास लालिमा, सूजन, मवाद, या ठंड के साथ बुखार।",
        "तेज़ी से वज़न बढ़ना, नई सूजन या साँस फूलना।",
        "अचानक बहुत कमज़ोरी, बहुत धीमी या अनियमित नब्ज़ या तेज़ उल्टी।",
        "सीने में दर्द, गंभीर साँस की तकलीफ़, बेहोशी या न रुकने वाला खून बहना: 108 पर कॉल करें।"
      ]),
      p("हम घर पर हीमोडायलिसिस नहीं करते, क्योंकि इसके लिए लाइसेंस प्राप्त डायलिसिस यूनिट चाहिए। हम नर्स और अटेंडेंट की देखभाल, वाइटल्स और वज़न का चार्ट, फिस्टुला की निगरानी और सेंटर तक एस्कॉर्ट में मदद करते हैं। देखें " + link("/services/dialysis-patient-care-support-lucknow/", "डायलिसिस मरीज़ केयर सपोर्ट") + "।"),
      NOTE_HI
    ].join("\n"),
    faqs: [
      { q: "क्या फिस्टुला वाले हाथ में BP नापा जा सकता है?", a: "नहीं। BP, खून की जाँच और इंजेक्शन दूसरे हाथ में कराएँ, जब तक नेफ्रोलॉजिस्ट कुछ और न कहें।" },
      { q: "क्या डायलिसिस के बाद कमज़ोरी सामान्य है?", a: "कुछ घंटे की थकान आम है। चक्कर, बेहोशी, सीने में दर्द या साँस फूलना सामान्य नहीं है और इसमें तुरंत मदद लेनी चाहिए।" },
      { q: "क्या घर पर नर्स डायलिसिस मरीज़ के पास रुक सकती है?", a: "हाँ। नर्स, अटेंडेंट, GDA या EMT शिफ़्ट या मासिक आधार पर मिल सकते हैं। +91 96530 01359 पर कॉल करें।" }
    ]
  },
  {
    slug: "palliative-care-ghar-par-kya-hota-hai",
    lang: "hi-IN",
    title: "घर पर पैलिएटिव केयर क्या होती है: किसके लिए, क्या मिलता है और परिवार कैसे तैयारी करे",
    shortTitle: "घर पर पैलिएटिव केयर",
    date: DATE,
    author: AUTHOR,
    metaTitle: "घर पर पैलिएटिव केयर क्या है | आराम और सम्मान की देखभाल",
    metaDescription: "पैलिएटिव केयर का मतलब, किसे चाहिए, घर पर क्या सुविधा मिलती है और परिवार कैसे तैयारी करे। लखनऊ में नर्स और अटेंडेंट। कॉल +91 96530 01359।",
    readTime: "6 मिनट",
    category: "पैलिएटिव केयर",
    excerpt: "पैलिएटिव केयर का मतलब इलाज छोड़ देना नहीं है। यह मरीज़ के आराम, सम्मान और परिवार के सहारे की देखभाल है। जानिए आम सवालों के जवाब।",
    relatedServices: ["palliative-care-at-home-lucknow", "home-nursing-lucknow", "patient-attendant-lucknow"],
    relatedTools: ["home-care-needs-finder"],
    contentHtml: [
      lead("जब किसी को गंभीर बीमारी हो तो परिवार को एक साथ कई फ़ैसले लेने पड़ते हैं। पैलिएटिव केयर वह देखभाल है जो मरीज़ के आराम, तकलीफ़ में राहत और जीवन की गुणवत्ता पर ध्यान देती है, और परिवार को भी सहारा देती है। इसका मतलब हार मान लेना नहीं है। यह बीमारी की किसी भी अवस्था में इलाज के साथ-साथ शुरू हो सकती है।"),
      h2("किसके लिए"),
      ul([
        "एडवांस्ड कैंसर, हार्ट फेल्योर, किडनी फेल्योर, फेफड़ों या नसों की गंभीर बीमारी वाले मरीज़।",
        "बहुत कमज़ोर बुज़ुर्ग, जिनके इलाज का लक्ष्य अब आराम और बेहतर जीवन है।",
        "वे परिवार जिन्हें घर पर नर्सिंग, अटेंडेंट और उपकरणों की मदद चाहिए।"
      ]),
      h2("घर पर क्या-क्या मिल सकता है"),
      ul([
        "<strong>तकलीफ़ में राहत:</strong> दर्द, साँस की तकलीफ़, उल्टी, कब्ज़ और नींद की दिक्कत में डॉक्टर की लिखी दवाओं और नर्सिंग से मदद।",
        "<strong>रोज़ की देखभाल:</strong> साफ़-सफ़ाई, करवट बदलवाना, मुँह और त्वचा की देखभाल और " + link("/blog/bedsore-prevention-bedridden-patient-home/", "बेडसोर से बचाव") + "।",
        "<strong>मेडिकल मदद:</strong> ड्रेसिंग, कैथेटर, फ़ीडिंग ट्यूब या स्टोमा की देखभाल, ऑक्सीजन और सक्शन।",
        "<strong>परिवार को सहारा:</strong> जानकारी, देखभाल की ट्रेनिंग और रात की शिफ़्ट में नर्स या अटेंडेंट ताकि परिवार आराम कर सके।"
      ]),
      h2("पैलिएटिव केयर और हॉस्पिस में फ़र्क"),
      p("पैलिएटिव केयर बीमारी के पता चलने के बाद कभी भी शुरू हो सकती है और कीमोथेरेपी या डायलिसिस जैसे इलाज के साथ चल सकती है। हॉस्पिस जीवन के आख़िरी चरण के लिए होती है, जब ठीक करने वाला इलाज रोक दिया गया हो। आपके डॉक्टर बता सकते हैं कि आपके परिवार के लिए क्या सही है।"),
      h2("परिवार की तैयारी"),
      ol([
        "इलाज करने वाले डॉक्टर से बीमारी, आगे की संभावना और इलाज के लक्ष्य सरल भाषा में समझ लें।",
        "रिपोर्ट, पर्चे और ज़रूरी फ़ोन नंबर एक फ़ाइल में रखें।",
        "जहाँ मरीज़ बात कर सकें, वहाँ उनकी इच्छा पूछें, जैसे वे कहाँ रहना चाहते हैं।",
        "ज़रूरी उपकरण पहले से देख लें: अस्पताल का बिस्तर, एयर मैट्रेस, ऑक्सीजन या सक्शन। ये किराये पर भी मिलते हैं।",
        "रात की ड्यूटी बाँट लें। थका हुआ देखभालकर्ता ख़ुद बीमार पड़ सकता है।",
        "अचानक गंभीर बदलाव में 108 पर कॉल करें।"
      ]),
      p("देखभाल करने वाले अपने स्वास्थ्य का भी ख़याल रखें, खाएँ, सोएँ और मदद लें। हमारी " + link("/services/palliative-care-at-home-lucknow/", "घर पर पैलिएटिव केयर सेवा") + " में नर्स, अटेंडेंट और उपकरणों की मदद उपलब्ध है। बात करने के लिए +91 96530 01359 पर कॉल करें।"),
      NOTE_HI
    ].join("\n"),
    faqs: [
      { q: "क्या पैलिएटिव केयर का मतलब इलाज बंद हो गया?", a: "नहीं। पैलिएटिव केयर इलाज के साथ भी दी जा सकती है। यह आराम और जीवन की गुणवत्ता पर ध्यान देती है, और इलाज के फ़ैसले मरीज़, परिवार और डॉक्टर मिलकर लेते हैं।" },
      { q: "क्या दर्द घर पर नियंत्रित हो सकता है?", a: "ज़्यादातर मामलों में हाँ, रजिस्टर्ड डॉक्टर की लिखी दवाओं और अच्छी नर्सिंग देखभाल से। डॉक्टर मरीज़ की हालत देखकर योजना बदलते रहते हैं।" },
      { q: "क्या रात में नर्स रुक सकती है?", a: "हाँ। रात की शिफ़्ट में नर्स या अटेंडेंट लगाए जा सकते हैं ताकि परिवार आराम कर सके।" }
    ]
  }
];

module.exports = POSTS;
