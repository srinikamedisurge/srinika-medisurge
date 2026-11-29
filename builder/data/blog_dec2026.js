// Blog posts added 29 Nov 2026 to complete three topic clusters: breathing and oxygen, bedridden-patient care,
// and elderly vitals monitoring (English + Hindi). Concatenated onto the main list by data/blog.js.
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
          This guide is for general education and does not replace a doctor's examination. If the patient has severe breathlessness, chest pain, heavy bleeding, fainting, confusion or a seizure, call the national emergency helpline 108 or go to the nearest hospital emergency department immediately. Do not start, stop or change oxygen or any medicine without your doctor's advice.
        </p>
      </div>`;

const NOTE_HI = `
      <div class="p-6 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl my-8">
        <h4 class="text-lg font-bold text-amber-900 mb-2"><i class="fa-solid fa-triangle-exclamation mr-2"></i> ज़रूरी चिकित्सकीय सूचना</h4>
        <p class="text-sm text-amber-800 leading-relaxed">
          यह लेख केवल सामान्य जानकारी के लिए है और डॉक्टर की जाँच का विकल्प नहीं है। अगर मरीज को साँस लेने में बहुत तकलीफ़, सीने में दर्द, ज़्यादा खून बहना, बेहोशी, भ्रम या दौरा पड़े, तो तुरंत 108 पर कॉल करें या नज़दीकी अस्पताल की इमरजेंसी में जाएँ। डॉक्टर की सलाह के बिना ऑक्सीजन या कोई दवा शुरू, बंद या बदलें नहीं।
        </p>
      </div>`;

const AUTHOR = "Srinika Medisurge Medical Team (Guided by Dr. Piyush Saxena)";
const DATE = "2026-11-29";

const POSTS = [
  /* ---------------------------------------------------------------- English */
  {
    slug: "oxygen-concentrator-at-home-safety-lucknow",
    title: "Oxygen Concentrator at Home: Safety Rules and Daily Care for Lucknow Families",
    shortTitle: "Oxygen Concentrator Safety at Home",
    date: DATE,
    author: AUTHOR,
    metaTitle: "Oxygen Concentrator at Home | Safety Rules & Care Guide",
    metaDescription: "Using an oxygen concentrator at home in Lucknow? Learn the fire-safety rules, daily checks, cleaning and when to call a doctor. Call +91 96530 01359.",
    readTime: "6 min read",
    category: "Respiratory Support",
    excerpt: "An oxygen concentrator can make life at home safer for a patient with low oxygen, but only if the family follows a few simple safety rules every day.",
    relatedServices: ["bipap-oxygen-support-at-home-lucknow", "doctor-home-visit-lucknow", "home-nursing-lucknow"],
    relatedTools: ["vitals-checker"],
    contentHtml: [
      lead("When a doctor advises oxygen at home, many families in Lucknow rent or buy an oxygen concentrator. It is a safe machine when used properly, but oxygen makes fire burn faster, so a few rules matter more than anything else. This guide covers the daily basics. The flow setting and the number of hours are always decided by the patient's doctor, never by the family."),
      h2("What an oxygen concentrator does"),
      p("A concentrator takes in room air, removes most of the nitrogen and delivers air with a higher share of oxygen through a tube and a nasal cannula or mask. It needs electricity, so families should also plan for power cuts. A cylinder or a second source is a sensible backup if the patient depends on oxygen for long hours."),
      h2("Fire safety: the non-negotiables"),
      ul([
        "<strong>No smoking and no open flame</strong> in the room, including incense sticks, diyas, candles, gas stoves and matchsticks. Nobody should smoke near the patient.",
        "Keep the machine and tubing <strong>at least two metres away from heat sources</strong> such as heaters, geysers, kitchen gas and sparks from switches.",
        "Do not use <strong>oil, petroleum jelly or alcohol-based rubs</strong> on the face or around the cannula. Water-based lubricants are the safer choice. Ask the nurse which one to use.",
        "Place the machine in an <strong>open, ventilated spot</strong>, not inside a cupboard and not covered with cloth.",
        "Plug it straight into a wall socket. Avoid overloaded extension boards."
      ]),
      h2("Daily care checklist"),
      ol([
        "Check the power cable and that the machine switches on and the alarm is silent.",
        "Check the tubing for kinks, cracks and water drops. Straighten it so oxygen flows freely.",
        "Confirm the flow setting matches what the doctor wrote down. Mark it with tape so nobody changes it by mistake.",
        "Wipe the outside with a dry or slightly damp cloth. Clean or replace the humidifier water and the cannula as the machine's manual and your nurse advise.",
        "Check the patient: lips and fingertips should not look blue or grey, and the patient should be comfortable and alert."
      ]),
      h2("Check the oxygen level at home"),
      p("A fingertip pulse oximeter helps you see how the patient is doing between doctor visits. Our guide on " + link("/blog/how-to-use-pulse-oximeter-at-home-correctly/", "using a pulse oximeter correctly") + " explains how to get a steady reading, and the " + link("/tools/vitals-checker/", "Vitals Reference Checker") + " shows where a reading sits against common adult ranges."),
      h2("When to call the doctor or 108"),
      ul([
        "Breathlessness increases, or the patient cannot speak a full sentence.",
        "Lips or face turn blue or grey, or the patient is unusually drowsy or confused.",
        "SpO2 stays low even with the oxygen on, or keeps falling.",
        "The machine alarms, stops working or the power fails and there is no backup.",
        "Call 108 straight away for severe breathlessness or collapse."
      ]),
      h2("Where BiPAP fits in"),
      p("Some patients need more than extra oxygen. They need help moving air in and out of the lungs. That is a different machine. Read " + link("/blog/bipap-vs-oxygen-concentrator-difference/", "BiPAP vs oxygen concentrator") + " and " + link("/blog/when-is-bipap-oxygen-support-needed-at-home/", "when BiPAP or oxygen is needed at home") + ". At Srinika, a trained team can set up equipment, teach the family and check the patient at home. See our " + link("/services/bipap-oxygen-support-at-home-lucknow/", "BiPAP and oxygen support at home") + " service."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "Can I change the oxygen flow myself if the patient feels breathless?", a: "No. The flow setting is a medical decision. If the patient is more breathless than usual, call your doctor or our team. If the breathlessness is severe, call 108." },
      { q: "Is it safe to keep an oxygen concentrator running all night?", a: "Yes, if the doctor has advised it and the safety rules are followed: no flame or smoking near the patient, good ventilation, and a backup plan for power cuts." },
      { q: "Can a nurse set up the machine at home?", a: "Yes. Our team can set up the equipment, show the family how to check it and monitor the patient. Call +91 96530 01359 to arrange it." }
    ]
  },
  {
    slug: "how-to-use-pulse-oximeter-at-home-correctly",
    title: "How to Use a Pulse Oximeter at Home Correctly: Normal SpO2 and Common Mistakes",
    shortTitle: "Using a Pulse Oximeter at Home",
    date: DATE,
    author: AUTHOR,
    metaTitle: "Pulse Oximeter at Home | How to Read SpO2 Correctly",
    metaDescription: "How to use a pulse oximeter at home: correct steps, normal SpO2, common mistakes and when a low reading needs a doctor. Srinika Medisurge, Lucknow.",
    readTime: "5 min read",
    category: "Respiratory Support",
    excerpt: "A pulse oximeter is cheap and useful, but cold hands, nail polish and movement can fool it. Learn how to take a reliable reading and what the numbers mean.",
    relatedServices: ["nebulization-vitals-ecg-at-home", "bipap-oxygen-support-at-home-lucknow", "doctor-home-visit-lucknow"],
    relatedTools: ["vitals-checker"],
    contentHtml: [
      lead("A pulse oximeter clips on a fingertip and shows two numbers: oxygen saturation (SpO2) and pulse rate. It is one of the most useful devices in a home with an elderly, post-operative or breathless patient, as long as you take the reading properly and read it together with how the patient looks and feels."),
      h2("How to take a reliable reading"),
      ol([
        "Let the patient sit quietly and rest for about five minutes.",
        "Keep the hand warm, relaxed and resting at about heart level. Rub cold hands first.",
        "Remove nail polish and artificial nails from the finger you use.",
        "Clip the device on the middle or index finger. Do not use a finger that is swollen, injured or has a BP cuff on the same arm.",
        "Hold still and wait 20 to 30 seconds until the number stops jumping, then note it.",
        "Write down the reading, the time and whether the patient was resting or had just walked."
      ]),
      h2("What the numbers usually mean"),
      p("In most healthy adults SpO2 is 95% or more. A reading of 92 to 94% is a reason to recheck and call a doctor the same day, especially with cough, fever or breathlessness. A reading below 92% needs prompt medical attention. Patients with long-term lung disease may have a lower target set by their doctor, so follow the doctor's advice for that person. A resting pulse of 60 to 100 beats per minute is the usual adult range."),
      p("Use the " + link("/tools/vitals-checker/", "Vitals Reference Checker") + " to compare a reading with these ranges."),
      h2("Common mistakes that give wrong readings"),
      ul([
        "Cold fingers or poor circulation, which cause false low readings.",
        "Moving or shivering during the reading.",
        "Nail polish, mehndi or dirt on the fingertip.",
        "Bright light falling on the sensor.",
        "Taking one reading and panicking. Always recheck on another finger."
      ]),
      h2("Treat the person, not the number"),
      p("A normal number does not rule out illness. If the patient is struggling to breathe, is confused, very sleepy or has blue lips, get help even if the oximeter shows a good number. The reverse is also true: a single low number on a cold finger does not mean an emergency until you recheck."),
      h2("Related reading"),
      p("If a doctor has advised oxygen, read about " + link("/blog/oxygen-concentrator-at-home-safety-lucknow/", "oxygen concentrator safety at home") + ". For elderly patients also see " + link("/blog/bp-and-sugar-monitoring-at-home-for-elderly/", "BP and sugar monitoring at home") + "."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "What is a normal SpO2 level?", a: "In most healthy adults it is 95% or higher. Some people with long-term lung disease have a lower target set by their doctor." },
      { q: "How often should I check SpO2 at home?", a: "Only as often as your doctor advises. For a patient who is unwell or recovering, many families check once or twice a day and whenever breathing changes. Checking every few minutes tends to cause worry without helping." },
      { q: "Do smartphone apps measure SpO2 reliably?", a: "They are not a substitute for a proper fingertip pulse oximeter. If the reading matters for a medical decision, use a proper device and a doctor's advice." }
    ]
  },
  {
    slug: "bipap-vs-oxygen-concentrator-difference",
    title: "BiPAP vs Oxygen Concentrator: What Is the Difference and Which Does a Patient Need?",
    shortTitle: "BiPAP vs Oxygen Concentrator",
    date: DATE,
    author: AUTHOR,
    metaTitle: "BiPAP vs Oxygen Concentrator | Difference Explained",
    metaDescription: "BiPAP vs oxygen concentrator: how each machine works, who needs which, and why only a doctor can decide. Home setup in Lucknow. Call +91 96530 01359.",
    readTime: "6 min read",
    category: "Respiratory Support",
    excerpt: "Both machines help breathing, but they solve different problems. Knowing the difference helps families ask the right questions and avoid buying the wrong equipment.",
    relatedServices: ["bipap-oxygen-support-at-home-lucknow", "doctor-home-visit-lucknow", "online-doctor-consultation"],
    relatedTools: ["vitals-checker"],
    contentHtml: [
      lead("Families often hear \"he needs a machine for breathing\" and are not sure which one. The two most common home devices are the oxygen concentrator and the BiPAP. They look similar from a distance but they do different jobs, and the right choice depends on what is wrong with the patient's breathing."),
      h2("Oxygen concentrator: more oxygen in the air you breathe"),
      p("A concentrator raises the oxygen level of the air that the patient breathes in. It helps when the lungs can take in air but the blood oxygen is low. The patient still does all the work of breathing. It is used for many chronic lung problems and during recovery, as prescribed. " + link("/blog/oxygen-concentrator-at-home-safety-lucknow/", "Read the safety rules")),
      h2("BiPAP: help with the breathing effort itself"),
      p("BiPAP stands for bilevel positive airway pressure. A mask delivers air at a higher pressure when the patient breathes in and a lower pressure when breathing out. This supports the breathing muscles, helps clear carbon dioxide and keeps airways open. It is often used for certain long-term lung conditions, sleep-related breathing problems and some patients who tire easily from breathing. Oxygen can be added to a BiPAP when the doctor advises."),
      h2("Quick comparison"),
      ul([
        "<strong>Main job:</strong> concentrator raises oxygen; BiPAP supports the act of breathing.",
        "<strong>Interface:</strong> concentrator uses a nasal cannula or simple mask; BiPAP uses a tight-fitting mask.",
        "<strong>Settings:</strong> concentrator has a flow setting; BiPAP has pressure settings. Both are set by a doctor.",
        "<strong>Training:</strong> BiPAP needs more training and mask fitting than a concentrator.",
        "<strong>Used together?</strong> Sometimes, when the doctor prescribes both."
      ]),
      h2("Why the family should not choose on their own"),
      p("Giving extra oxygen to a patient who actually needs ventilatory support can be unsafe, and the wrong settings on a BiPAP can cause harm. Tests such as a chest examination and blood gas or sleep studies guide the choice. A doctor should decide the machine, the settings and the hours of use."),
      h2("How we can help in Lucknow"),
      p("If you are unsure, start with a doctor's assessment. Our team can " + link("/services/doctor-home-visit-lucknow/", "visit your home") + " or advise by " + link("/services/online-doctor-consultation/", "online consultation") + ", and arrange equipment with set-up and training through our " + link("/services/bipap-oxygen-support-at-home-lucknow/", "BiPAP and oxygen support service") + ". For more detail, see " + link("/blog/when-is-bipap-oxygen-support-needed-at-home/", "when BiPAP or oxygen support is needed at home") + "."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "Can an oxygen concentrator replace a BiPAP?", a: "Not when the patient needs help with the breathing effort. The two machines solve different problems, so the doctor chooses based on the patient's condition and tests." },
      { q: "Can I rent instead of buying?", a: "Yes. Many families rent while the need is short-term or being assessed. Ask us about rental and set-up on +91 96530 01359." },
      { q: "Who sets the BiPAP pressures?", a: "The treating doctor. Family members should not change settings on their own." }
    ]
  },
  {
    slug: "how-to-turn-and-position-bedridden-patient-at-home",
    title: "How to Turn and Position a Bedridden Patient at Home: A Practical Guide for Families",
    shortTitle: "Turning and Positioning a Bedridden Patient",
    date: DATE,
    author: AUTHOR,
    metaTitle: "Turning a Bedridden Patient at Home | Positioning Guide",
    metaDescription: "Step-by-step guide to turning and positioning a bedridden patient at home to prevent bedsores and stiffness. Tips for families in Lucknow. Call +91 96530 01359.",
    readTime: "6 min read",
    category: "Patient Care",
    excerpt: "Regular turning protects the skin and lungs of a bedridden patient. These simple steps keep the patient comfortable and protect the person helping too.",
    relatedServices: ["patient-attendant-lucknow", "gda-service-lucknow", "physiotherapy-at-home-lucknow"],
    relatedTools: ["bedsore-risk-checker"],
    contentHtml: [
      lead("Lying in one position for hours presses on the same patches of skin and slows blood flow, which is how bedsores begin. Turning the patient on a schedule is the single most effective thing a family can do. Done well, it also helps the lungs, reduces stiffness and makes the patient feel more comfortable."),
      h2("How often to turn"),
      p("A common guide is to change position at least every two hours, day and night, unless the doctor or physiotherapist gives a different plan. Write each turn on a simple chart so night and day helpers know which side the patient was on last. Use the " + link("/tools/bedsore-risk-checker/", "Bedsore Risk Checker") + " to judge how closely the skin needs watching."),
      h2("Before you start"),
      ul([
        "Wash your hands and explain to the patient what you are about to do, even if they are drowsy.",
        "Lower the bed rail on your side, raise the bed to a comfortable working height if it is adjustable, and keep the path clear.",
        "Check tubes, bags and drips so none is pulled during the turn.",
        "Ask for a second person if the patient is heavy or in pain, and ask a nurse or physiotherapist to show you the safe way once."
      ]),
      h2("Turning from back to side"),
      ol([
        "Bring the patient's far arm across the chest and bend the far knee.",
        "Place one hand on the far shoulder and the other on the far hip.",
        "Roll the patient gently towards you in one smooth movement. Do not drag them across the sheet, because dragging scrapes the skin.",
        "Place a pillow behind the back so the patient stays on the side, and a pillow between the knees and under the upper arm.",
        "Smooth out creases in the sheet and nightdress, and check that nothing is pressing on the ears, hips or ankles."
      ]),
      h2("Good positions and what to protect"),
      ul([
        "<strong>On the side, tilted about 30 degrees:</strong> take pressure off the tailbone and hip bone.",
        "<strong>On the back:</strong> keep heels floating by placing a pillow under the calves, not under the heels.",
        "<strong>Head of the bed:</strong> raise it only as much as needed for eating or breathing, then lower it, because sitting up for long slides the body down and rubs the skin.",
        "Support the weak arm or leg after a stroke and never pull it. See our " + link("/blog/stroke-patient-care-at-home-first-weeks/", "stroke care guide") + "."
      ]),
      h2("Check the skin at every turn"),
      p("Look at the tailbone, hips, heels, elbows and the back of the head. Skin that stays red after the pressure is removed, a blister, or an open area needs a nurse or doctor soon. Our " + link("/blog/bedsore-prevention-bedridden-patient-home/", "bedsore prevention guide") + " explains this in detail, and our " + link("/conditions/bedridden-patient-care-at-home-lucknow/", "bedridden patient care") + " page lists the support we offer."),
      h2("Protect your own back"),
      p("Bend at the knees, keep the patient close to your body and do not twist while lifting. If you are caring alone for long periods, consider a trained attendant. Our " + link("/services/patient-attendant-lucknow/", "patient attendants") + " handle turning and hygiene in day, night or 24-hour shifts."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "Do I need to wake a sleeping patient to turn them?", a: "Usually yes, gently, unless the doctor says otherwise. Skin damage can start overnight. A pressure-relieving mattress, if advised, may allow longer gaps. Ask the nurse or doctor." },
      { q: "What if turning causes pain?", a: "Pain should be reported. The doctor may adjust pain relief before turns. Do not force a stiff or painful joint. A physiotherapist can show a safer way." },
      { q: "Can a nurse teach us?", a: "Yes. A nurse or physiotherapist can show your family the correct technique at home in one visit. Call +91 96530 01359." }
    ]
  },
  {
    slug: "feeding-bedridden-patient-safely-at-home",
    title: "Feeding a Bedridden Patient Safely at Home: Positioning, Texture and Choking Warning Signs",
    shortTitle: "Feeding a Bedridden Patient Safely",
    date: DATE,
    author: AUTHOR,
    metaTitle: "Feeding a Bedridden Patient Safely | Choking Prevention",
    metaDescription: "How to feed a bedridden or stroke patient safely at home: sitting position, food texture, pace and the warning signs of swallowing trouble. Lucknow guide.",
    readTime: "6 min read",
    category: "Patient Care",
    excerpt: "Poor positioning or the wrong food texture can send food into the windpipe. Learn how to feed safely and when swallowing trouble needs a doctor.",
    relatedServices: ["patient-attendant-lucknow", "ng-tube-insertion-at-home-lucknow", "home-nursing-lucknow"],
    relatedTools: ["home-care-needs-finder"],
    contentHtml: [
      lead("Eating looks simple until a patient is weak, drowsy or recovering from a stroke. Then a spoonful that goes the wrong way can reach the lungs and cause a chest infection (aspiration pneumonia). Safe feeding is mostly about position, pace and food texture, and a family can learn all three."),
      h2("Get the position right"),
      ul([
        "Sit the patient <strong>as upright as possible</strong> in bed or a chair, with the head slightly forward (chin tucked, not tilted back).",
        "Support the back with pillows and keep the patient upright for <strong>at least 30 minutes after the meal</strong>.",
        "Never feed a patient who is lying flat, very sleepy or not fully awake."
      ]),
      h2("Pace and technique"),
      ol([
        "Wash hands, and make sure dentures, if used, are in place.",
        "Offer small spoonfuls and wait until the patient has swallowed fully before the next one.",
        "Give the patient time. Rushing causes coughing and choking.",
        "Alternate food with sips of fluid only if the doctor or speech therapist has said it is safe.",
        "Keep the room quiet so the patient can focus. Do not talk to them while they have food in the mouth."
      ]),
      h2("Food texture"),
      p("Patients with weak swallowing often do better with soft, moist, uniform food such as khichdi, dalia, mashed fruit, thick dal or curd, and worse with dry, crumbly or mixed-texture food such as dry toast, nuts or thin watery soup with lumps. A doctor or speech and swallowing therapist can advise the exact texture and whether liquids need thickening for that patient."),
      h2("Warning signs of swallowing trouble"),
      ul([
        "Coughing or choking during or just after meals.",
        "A wet or gurgly voice after swallowing.",
        "Food pocketing in the cheek or taking very long to swallow.",
        "Repeated chest infections, fever after meals or unexplained weight loss."
      ]),
      p("These signs mean the patient should be examined. Do not keep forcing oral feeding. A doctor may recommend a swallowing assessment or a feeding tube. If a Ryle's tube is advised, see " + link("/blog/ryles-tube-ng-feeding-at-home-safe-steps/", "NG tube feeding at home") + "."),
      h2("Keep the mouth clean"),
      p("Clean the mouth and teeth after meals. A clean mouth lowers the germs that can reach the lungs. Also check for pressure on the skin after meals, as described in our " + link("/blog/how-to-turn-and-position-bedridden-patient-at-home/", "turning and positioning guide") + "."),
      h2("Who can help"),
      p("A trained attendant can handle daily feeding, and a nurse can manage tube feeding and monitor intake. Use the " + link("/tools/home-care-needs-finder/", "Home Care Needs Finder") + " to see what fits, or read about our " + link("/services/patient-attendant-lucknow/", "patient attendant service") + "."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "What should I do if the patient starts choking?", a: "Stop feeding. If the patient can cough, encourage coughing. If they cannot breathe, cough or speak, call 108 and begin the first-aid steps for choking that you have been taught. Take a first-aid course if you care for a patient at risk." },
      { q: "How much should a bedridden patient eat and drink?", a: "This depends on the patient's condition, kidneys, heart and sugar, so ask the treating doctor. Watch for poor intake, dark or very little urine and drowsiness, and report them." },
      { q: "Is a feeding tube always needed when swallowing is weak?", a: "No. Many patients improve with therapy and texture changes. The decision belongs to the doctor after assessing swallowing and nutrition." }
    ]
  },
  {
    slug: "bp-and-sugar-monitoring-at-home-for-elderly",
    title: "BP and Sugar Monitoring at Home for the Elderly: How, When and What the Numbers Mean",
    shortTitle: "BP and Sugar Monitoring at Home (Elderly)",
    date: DATE,
    author: AUTHOR,
    metaTitle: "BP & Sugar Monitoring at Home for Elderly | Lucknow Guide",
    metaDescription: "How to check BP and blood sugar at home for elderly parents: correct method, a simple log, common ranges and when to call a doctor. Srinika, Lucknow.",
    readTime: "6 min read",
    category: "Elderly Care",
    excerpt: "Home readings help a doctor adjust treatment, but only if they are taken correctly and written down. Here is a simple routine for families.",
    relatedServices: ["nebulization-vitals-ecg-at-home", "doctor-home-visit-lucknow", "home-nursing-lucknow"],
    relatedTools: ["vitals-checker"],
    contentHtml: [
      lead("For many elderly people in Lucknow, high blood pressure and diabetes are daily companions. Hospital visits show only a snapshot, while home readings show the pattern. A doctor can make better decisions when the family brings a few days of correct readings. This guide covers how to measure and record them."),
      h2("Checking blood pressure correctly"),
      ol([
        "Do not take BP right after tea, smoking, exercise or when the bladder is full. Rest five minutes first.",
        "Sit with the back supported, feet flat on the floor and legs uncrossed.",
        "Rest the arm on a table at heart level with the cuff on bare skin, not over a sleeve.",
        "Stay quiet and still while the machine measures.",
        "Take two readings a minute apart and note both, with the date and time.",
        "Use the same arm each time, unless the doctor says otherwise."
      ]),
      p("Usual adult ranges: below 120/80 is ideal, 140/90 or more is high and needs a doctor's review, and 180/120 or more with symptoms is an emergency. Elderly people can also have a drop in BP on standing, causing dizziness, so ask the doctor if this happens."),
      h2("Checking blood sugar"),
      ul([
        "Wash and dry hands before pricking the finger, since sugar on the skin can falsely raise the reading.",
        "Use strips that are within their expiry date and stored closed.",
        "Fasting means at least eight hours without food. Usual fasting values are under 100 mg/dL, and 126 or more is high.",
        "Random or after-meal readings under 140 are usual, and 200 or more is high.",
        "Low sugar below 70 mg/dL with sweating, shaking or confusion needs a sweet drink at once if the patient is awake, followed by a call to the doctor."
      ]),
      h2("Keep a simple log"),
      p("Use a notebook with columns for date, time, BP (two readings), pulse, sugar and a note such as \"before breakfast\" or \"felt dizzy\". Take the log to every doctor visit. The " + link("/tools/vitals-checker/", "Vitals Reference Checker") + " can help you see whether a reading is in the usual range, but it does not replace the doctor's targets for your parent."),
      h2("Do not change medicines on your own"),
      p("A high reading on one day does not mean the dose should go up, and a low one does not mean tablets should be skipped. Always speak to the doctor first."),
      h2("When to ask for help"),
      ul([
        "Readings are repeatedly high or low over several days.",
        "There is headache, chest pain, vision change, weakness, slurred speech or confusion, which need emergency care. Call 108.",
        "The patient forgets medicines or cannot measure on their own. A nurse can visit, check vitals and teach the family."
      ]),
      p("Our team offers " + link("/services/nebulization-vitals-ecg-at-home/", "vitals, ECG and nebulization at home") + " and " + link("/services/doctor-home-visit-lucknow/", "doctor home visits") + ". For winter issues in older adults see " + link("/blog/winter-care-elderly-lucknow-cold-chest-infection/", "winter care for the elderly") + "."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "How often should an elderly person check BP at home?", a: "Follow the doctor's advice. Many people with high BP take readings at the same times each day for a week before a review. Daily checking without a reason can increase anxiety." },
      { q: "Which BP machine is better, wrist or upper arm?", a: "Upper-arm machines are generally recommended as more reliable. Choose a validated brand and keep the cuff size right for the arm." },
      { q: "Can a nurse check vitals at home regularly?", a: "Yes. Our nurses can visit on a schedule, record vitals and inform the doctor of any change. Call +91 96530 01359." }
    ]
  },

  /* ------------------------------------------------------------------ Hindi */
  {
    slug: "pulse-oximeter-ghar-par-kaise-use-karein",
    lang: "hi-IN",
    title: "पल्स ऑक्सीमीटर घर पर सही तरीके से कैसे इस्तेमाल करें: सामान्य SpO2 और आम गलतियाँ",
    shortTitle: "पल्स ऑक्सीमीटर का सही इस्तेमाल",
    date: DATE,
    author: AUTHOR,
    metaTitle: "पल्स ऑक्सीमीटर कैसे इस्तेमाल करें | सामान्य SpO2 कितना",
    metaDescription: "घर पर पल्स ऑक्सीमीटर से सही रीडिंग कैसे लें, सामान्य SpO2 कितना होता है, आम गलतियाँ और कब डॉक्टर को बुलाएँ। श्रीनिका मेडिसर्ज, लखनऊ।",
    readTime: "5 मिनट",
    category: "साँस की सहायता",
    excerpt: "ठंडी उँगली, नेल पॉलिश और हिलना-डुलना ऑक्सीमीटर की रीडिंग बिगाड़ देते हैं। सही रीडिंग लेने का तरीका और नतीजों का मतलब जानें।",
    relatedServices: ["nebulization-vitals-ecg-at-home", "bipap-oxygen-support-at-home-lucknow", "doctor-home-visit-lucknow"],
    relatedTools: ["vitals-checker"],
    contentHtml: [
      lead("पल्स ऑक्सीमीटर उँगली पर लगता है और दो संख्याएँ दिखाता है: ऑक्सीजन सैचुरेशन (SpO2) और नब्ज़। बुज़ुर्ग, ऑपरेशन के बाद के मरीज़ या साँस की तकलीफ़ वाले मरीज़ के घर में यह बहुत काम की मशीन है, बशर्ते रीडिंग सही तरीके से ली जाए और मरीज़ की हालत देखकर ही उसका मतलब निकाला जाए।"),
      h2("सही रीडिंग कैसे लें"),
      ol([
        "मरीज़ को लगभग पाँच मिनट आराम से बैठने दें।",
        "हाथ को गर्म, ढीला और दिल की ऊँचाई पर रखें। हाथ ठंडे हों तो पहले हल्का रगड़ लें।",
        "जिस उँगली पर लगाना है, उस पर से नेल पॉलिश या नकली नाखून हटा दें।",
        "बीच वाली या तर्जनी उँगली पर लगाएँ। सूजी हुई या चोटिल उँगली पर न लगाएँ।",
        "हिलें नहीं। 20 से 30 सेकंड रुकें जब तक संख्या टिक न जाए, फिर रीडिंग नोट करें।",
        "रीडिंग, समय और यह लिखें कि मरीज़ आराम में था या अभी चलकर आया था।"
      ]),
      h2("संख्याओं का मतलब"),
      p("ज़्यादातर स्वस्थ वयस्कों में SpO2 95% या उससे ज़्यादा होता है। 92 से 94% की रीडिंग पर दोबारा जाँचें और उसी दिन डॉक्टर से बात करें, खासकर अगर खाँसी, बुखार या साँस फूलना हो। 92% से कम रीडिंग पर तुरंत चिकित्सकीय मदद चाहिए। फेफड़ों की पुरानी बीमारी वाले मरीज़ों का लक्ष्य डॉक्टर कम रख सकते हैं, इसलिए उनके लिए डॉक्टर की सलाह मानें। वयस्क में आराम की नब्ज़ आमतौर पर 60 से 100 प्रति मिनट होती है।"),
      p(link("/tools/vitals-checker/", "वाइटल्स रेफरेंस चेकर") + " में अपनी रीडिंग डालकर सामान्य सीमा से मिला सकते हैं।"),
      h2("गलत रीडिंग देने वाली आम गलतियाँ"),
      ul([
        "ठंडी उँगलियाँ या कमज़ोर सर्कुलेशन, जिससे रीडिंग झूठी कम आती है।",
        "रीडिंग के दौरान हिलना या काँपना।",
        "उँगली पर नेल पॉलिश, मेहँदी या गंदगी।",
        "सेंसर पर तेज़ रोशनी पड़ना।",
        "एक रीडिंग देखकर घबरा जाना। हमेशा दूसरी उँगली पर दोबारा जाँचें।"
      ]),
      h2("संख्या नहीं, मरीज़ को देखें"),
      p("सामान्य संख्या का मतलब यह नहीं कि सब ठीक है। अगर मरीज़ को साँस लेने में दिक्कत हो, वह भ्रमित या बहुत सुस्त हो, या होंठ नीले हों, तो ऑक्सीमीटर ठीक दिखाए तब भी मदद लें। इसी तरह, ठंडी उँगली पर आई एक कम रीडिंग दोबारा जाँचे बिना इमरजेंसी नहीं है।"),
      h2("संबंधित लेख"),
      p("डॉक्टर ने ऑक्सीजन की सलाह दी हो तो " + link("/blog/oxygen-concentrator-ghar-par-sawdhaniyan/", "घर पर ऑक्सीजन कंसंट्रेटर की सावधानियाँ") + " पढ़ें। बुज़ुर्गों के लिए " + link("/blog/bp-sugar-ghar-par-check-buzurg/", "BP और शुगर की घर पर जाँच") + " भी देखें।"),
      NOTE_HI
    ].join("\n"),
    faqs: [
      { q: "सामान्य SpO2 कितना होता है?", a: "ज़्यादातर स्वस्थ वयस्कों में 95% या उससे ज़्यादा। फेफड़ों की पुरानी बीमारी वाले कुछ मरीज़ों में डॉक्टर कम लक्ष्य तय करते हैं।" },
      { q: "घर पर कितनी बार SpO2 जाँचना चाहिए?", a: "जितनी बार डॉक्टर कहें। बीमार या रिकवरी वाले मरीज़ में कई परिवार दिन में एक-दो बार और साँस बदलने पर जाँचते हैं। हर कुछ मिनट पर जाँचने से सिर्फ़ चिंता बढ़ती है।" },
      { q: "क्या मोबाइल ऐप से SpO2 सही नापा जा सकता है?", a: "नहीं, वह उँगली वाले असली पल्स ऑक्सीमीटर की जगह नहीं ले सकता। किसी चिकित्सकीय फ़ैसले के लिए सही मशीन और डॉक्टर की सलाह लें।" }
    ]
  },
  {
    slug: "oxygen-concentrator-ghar-par-sawdhaniyan",
    lang: "hi-IN",
    title: "घर पर ऑक्सीजन कंसंट्रेटर: सुरक्षा के नियम और रोज़ की देखभाल (लखनऊ)",
    shortTitle: "ऑक्सीजन कंसंट्रेटर की सावधानियाँ",
    date: DATE,
    author: AUTHOR,
    metaTitle: "घर पर ऑक्सीजन कंसंट्रेटर | सुरक्षा नियम और देखभाल",
    metaDescription: "घर पर ऑक्सीजन कंसंट्रेटर इस्तेमाल करने के सुरक्षा नियम, रोज़ की जाँच, सफ़ाई और कब डॉक्टर या 108 बुलाएँ। लखनऊ। कॉल +91 96530 01359।",
    readTime: "6 मिनट",
    category: "साँस की सहायता",
    excerpt: "ऑक्सीजन कंसंट्रेटर घर पर मरीज़ को सहारा देता है, पर आग से जुड़े कुछ आसान नियम रोज़ मानने ज़रूरी हैं।",
    relatedServices: ["bipap-oxygen-support-at-home-lucknow", "doctor-home-visit-lucknow", "home-nursing-lucknow"],
    relatedTools: ["vitals-checker"],
    contentHtml: [
      lead("जब डॉक्टर घर पर ऑक्सीजन की सलाह देते हैं, तो कई परिवार कंसंट्रेटर किराये पर लेते हैं या खरीदते हैं। सही तरीके से इस्तेमाल हो तो यह सुरक्षित मशीन है, लेकिन ऑक्सीजन आग को तेज़ भड़काती है, इसलिए कुछ नियम सबसे ज़्यादा मायने रखते हैं। ऑक्सीजन का फ्लो और घंटे हमेशा मरीज़ के डॉक्टर तय करते हैं, परिवार नहीं।"),
      h2("कंसंट्रेटर क्या करता है"),
      p("यह कमरे की हवा लेकर उसमें से ज़्यादातर नाइट्रोजन हटाता है और ज़्यादा ऑक्सीजन वाली हवा ट्यूब और नेज़ल कैन्युला या मास्क से देता है। इसे बिजली चाहिए, इसलिए बिजली जाने की तैयारी रखें। मरीज़ को लंबे समय तक ऑक्सीजन पर रहना हो तो सिलेंडर या दूसरा इंतज़ाम रखना समझदारी है।"),
      h2("आग से सुरक्षा: इनमें कोई छूट नहीं"),
      ul([
        "कमरे में <strong>धूम्रपान और खुली लौ बिल्कुल नहीं</strong>: अगरबत्ती, दीया, मोमबत्ती, गैस चूल्हा और माचिस भी नहीं। मरीज़ के पास कोई सिगरेट-बीड़ी न पिए।",
        "मशीन और ट्यूब को हीटर, गीज़र, रसोई की गैस और स्विच की चिंगारी से <strong>कम से कम दो मीटर दूर</strong> रखें।",
        "चेहरे या कैन्युला के आसपास <strong>तेल, वैसलीन या अल्कोहल वाली क्रीम</strong> न लगाएँ। पानी आधारित लुब्रिकेंट बेहतर है; नर्स से पूछ लें।",
        "मशीन को <strong>खुली, हवादार जगह</strong> पर रखें। अलमारी में या कपड़े से ढककर नहीं।",
        "सीधे दीवार के सॉकेट में लगाएँ, ओवरलोड एक्सटेंशन बोर्ड से बचें।"
      ]),
      h2("रोज़ की जाँच"),
      ol([
        "बिजली का तार देखें, मशीन चालू होती है और अलार्म बंद है।",
        "ट्यूब में मोड़, दरार या पानी की बूँदें तो नहीं, यह देखें और उसे सीधा रखें।",
        "फ्लो की सेटिंग वही है जो डॉक्टर ने लिखी है। टेप से निशान लगा दें ताकि कोई गलती से न बदले।",
        "मशीन का बाहरी हिस्सा सूखे या हल्के गीले कपड़े से पोंछें। ह्यूमिडिफ़ायर का पानी और कैन्युला मशीन के मैनुअल व नर्स की सलाह के अनुसार साफ़ या बदलें।",
        "मरीज़ को देखें: होंठ और उँगलियाँ नीली या स्लेटी न हों और मरीज़ सहज और सतर्क हो।"
      ]),
      h2("घर पर ऑक्सीजन लेवल जाँचें"),
      p("उँगली वाला पल्स ऑक्सीमीटर डॉक्टर की विज़िट के बीच मरीज़ की हालत समझने में मदद करता है। सही रीडिंग के लिए " + link("/blog/pulse-oximeter-ghar-par-kaise-use-karein/", "पल्स ऑक्सीमीटर का सही इस्तेमाल") + " पढ़ें और " + link("/tools/vitals-checker/", "वाइटल्स रेफरेंस चेकर") + " से रीडिंग मिलाएँ।"),
      h2("कब डॉक्टर या 108 को बुलाएँ"),
      ul([
        "साँस फूलना बढ़ जाए या मरीज़ पूरा वाक्य न बोल पाए।",
        "होंठ या चेहरा नीला/स्लेटी हो जाए, या मरीज़ असामान्य रूप से सुस्त या भ्रमित हो।",
        "ऑक्सीजन चालू होने पर भी SpO2 कम रहे या गिरता जाए।",
        "मशीन का अलार्म बजे, मशीन बंद हो जाए, या बिजली चली जाए और कोई बैकअप न हो।",
        "बहुत ज़्यादा साँस की तकलीफ़ या बेहोशी पर तुरंत 108 पर कॉल करें।"
      ]),
      p("हमारी टीम उपकरण लगाकर परिवार को सिखा सकती है और घर पर मरीज़ की जाँच कर सकती है। देखें " + link("/services/bipap-oxygen-support-at-home-lucknow/", "घर पर BiPAP और ऑक्सीजन सपोर्ट") + "।"),
      NOTE_HI
    ].join("\n"),
    faqs: [
      { q: "मरीज़ को साँस फूल रही हो तो क्या मैं खुद फ्लो बढ़ा सकता हूँ?", a: "नहीं। फ्लो की सेटिंग चिकित्सकीय फ़ैसला है। सामान्य से ज़्यादा तकलीफ़ हो तो डॉक्टर या हमारी टीम को कॉल करें। बहुत ज़्यादा तकलीफ़ हो तो 108 पर कॉल करें।" },
      { q: "क्या कंसंट्रेटर रातभर चला सकते हैं?", a: "हाँ, अगर डॉक्टर ने कहा हो और सुरक्षा नियम माने जाएँ: मरीज़ के पास कोई लौ या धूम्रपान नहीं, अच्छा वेंटिलेशन, और बिजली जाने का बैकअप।" },
      { q: "क्या नर्स घर पर मशीन लगा सकती है?", a: "हाँ। हमारी टीम उपकरण लगाती है, परिवार को जाँचना सिखाती है और मरीज़ की निगरानी करती है। +91 96530 01359 पर कॉल करें।" }
    ]
  },
  {
    slug: "bp-sugar-ghar-par-check-buzurg",
    lang: "hi-IN",
    title: "बुज़ुर्गों का BP और शुगर घर पर कैसे जाँचें: सही तरीका, लॉग और सामान्य सीमा",
    shortTitle: "बुज़ुर्गों का BP और शुगर घर पर जाँच",
    date: DATE,
    author: AUTHOR,
    metaTitle: "बुज़ुर्गों का BP और शुगर घर पर कैसे जाँचें | लखनऊ",
    metaDescription: "घर पर बुज़ुर्गों का BP और ब्लड शुगर सही तरीके से कैसे नापें, लॉग कैसे रखें, सामान्य सीमा और कब डॉक्टर को बुलाएँ। श्रीनिका मेडिसर्ज, लखनऊ।",
    readTime: "6 मिनट",
    category: "बुज़ुर्ग देखभाल",
    excerpt: "घर की रीडिंग से डॉक्टर इलाज बेहतर तय कर पाते हैं, पर तभी जब वे सही तरीके से ली गई हों और लिखी गई हों। परिवारों के लिए एक आसान रूटीन।",
    relatedServices: ["nebulization-vitals-ecg-at-home", "doctor-home-visit-lucknow", "home-nursing-lucknow"],
    relatedTools: ["vitals-checker"],
    contentHtml: [
      lead("लखनऊ में कई बुज़ुर्गों के साथ हाई बीपी और डायबिटीज़ रोज़ का हिस्सा है। अस्पताल की जाँच सिर्फ़ एक तस्वीर देती है, जबकि घर की रीडिंग पूरा पैटर्न दिखाती है। कुछ दिन की सही रीडिंग लेकर जाने पर डॉक्टर बेहतर फ़ैसला ले पाते हैं। यह लेख बताता है कि कैसे नापें और कैसे लिखें।"),
      h2("BP सही तरीके से कैसे नापें"),
      ol([
        "चाय, सिगरेट, कसरत के तुरंत बाद या पेशाब रोककर BP न नापें। पहले पाँच मिनट आराम करें।",
        "पीठ को सहारा देकर बैठें, पैर ज़मीन पर सपाट और टाँगें क्रॉस न हों।",
        "बाँह को मेज़ पर दिल की ऊँचाई पर रखें और कफ़ खुली त्वचा पर बाँधें, आस्तीन के ऊपर नहीं।",
        "नापते समय चुप और स्थिर रहें।",
        "एक मिनट के अंतर पर दो रीडिंग लें और दोनों तारीख़ व समय के साथ लिखें।",
        "डॉक्टर ने कुछ और न कहा हो तो हर बार वही बाँह इस्तेमाल करें।"
      ]),
      p("वयस्कों की सामान्य सीमा: 120/80 से कम आदर्श है, 140/90 या ज़्यादा हाई है और डॉक्टर से दिखाना चाहिए, और लक्षणों के साथ 180/120 या ज़्यादा इमरजेंसी है। बुज़ुर्गों में खड़े होने पर BP गिर भी सकता है और चक्कर आ सकता है, ऐसा हो तो डॉक्टर को बताएँ।"),
      h2("ब्लड शुगर कैसे जाँचें"),
      ul([
        "उँगली चुभाने से पहले हाथ धोकर सुखा लें, क्योंकि त्वचा पर लगी चीनी रीडिंग गलत बढ़ा सकती है।",
        "एक्सपायरी में आने वाली स्ट्रिप इस्तेमाल करें और डिब्बा बंद रखें।",
        "फास्टिंग का मतलब कम से कम आठ घंटे कुछ न खाना। सामान्य फास्टिंग 100 mg/dL से कम और 126 या ज़्यादा हाई है।",
        "खाने के बाद या रैंडम रीडिंग 140 से कम सामान्य और 200 या ज़्यादा हाई मानी जाती है।",
        "शुगर 70 mg/dL से कम हो और पसीना, काँपना या भ्रम हो तो मरीज़ जागा हो तो तुरंत मीठा पेय दें और फिर डॉक्टर को कॉल करें।"
      ]),
      h2("एक आसान लॉग रखें"),
      p("एक कॉपी में तारीख़, समय, BP (दो रीडिंग), नब्ज़, शुगर और नोट जैसे \"नाश्ते से पहले\" या \"चक्कर आया\" लिखें। हर डॉक्टर विज़िट पर यह लॉग साथ ले जाएँ। " + link("/tools/vitals-checker/", "वाइटल्स रेफरेंस चेकर") + " से देख सकते हैं कि रीडिंग सामान्य सीमा में है या नहीं, लेकिन यह आपके माता-पिता के लिए डॉक्टर के तय लक्ष्य की जगह नहीं लेता।"),
      h2("दवा खुद न बदलें"),
      p("किसी एक दिन की ऊँची रीडिंग का मतलब यह नहीं कि दवा बढ़ा दी जाए, और कम रीडिंग का मतलब यह नहीं कि गोली छोड़ दी जाए। हमेशा पहले डॉक्टर से बात करें।"),
      h2("कब मदद लें"),
      ul([
        "कई दिन तक रीडिंग बार-बार ज़्यादा या कम आ रही हो।",
        "सिरदर्द, सीने में दर्द, नज़र में बदलाव, कमज़ोरी, बोलने में लड़खड़ाहट या भ्रम हो। यह इमरजेंसी है, 108 पर कॉल करें।",
        "मरीज़ दवा भूल जाता हो या खुद नाप न पाता हो। नर्स घर आकर वाइटल्स जाँच सकती है और परिवार को सिखा सकती है।"
      ]),
      p("हमारी टीम " + link("/services/nebulization-vitals-ecg-at-home/", "घर पर वाइटल्स, ECG और नेबुलाइज़ेशन") + " और " + link("/services/doctor-home-visit-lucknow/", "डॉक्टर होम विज़िट") + " देती है। सर्दियों की दिक्कतों के लिए " + link("/blog/buzurgon-ki-dekhbhal-ghar-par-lucknow/", "बुज़ुर्गों की देखभाल") + " पढ़ें।"),
      NOTE_HI
    ].join("\n"),
    faqs: [
      { q: "बुज़ुर्ग को घर पर कितनी बार BP जाँचना चाहिए?", a: "डॉक्टर की सलाह के अनुसार। हाई बीपी वाले कई लोग रिव्यू से पहले एक हफ़्ते तक रोज़ तय समय पर रीडिंग लेते हैं। बिना कारण रोज़ बार-बार जाँचने से चिंता बढ़ सकती है।" },
      { q: "कलाई वाली या बाँह वाली BP मशीन, कौन सी बेहतर है?", a: "आमतौर पर बाँह (अपर-आर्म) वाली मशीन ज़्यादा भरोसेमंद मानी जाती है। प्रमाणित ब्रांड चुनें और बाँह के नाप का सही कफ़ रखें।" },
      { q: "क्या नर्स नियमित रूप से घर पर वाइटल्स जाँच सकती है?", a: "हाँ। हमारी नर्स तय समय पर आकर वाइटल्स दर्ज कर सकती हैं और बदलाव पर डॉक्टर को बता सकती हैं। +91 96530 01359 पर कॉल करें।" }
    ]
  }
];

module.exports = POSTS;
