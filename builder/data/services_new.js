// Services added 29 Nov 2026: ECG at home, dialysis patient support, stoma/PEG care, diabetes care, suture removal,
// and four care packages (post-surgery, stroke rehab, palliative, new mother and baby).
// Prices are not shown on the public site (see templates/ask_price.js), so price fields here are placeholders.
// Dr. Piyush Saxena should read these once (see medical-review-checklist.md).
const ASK = "Price on WhatsApp / Call";
const ALL_AREAS = ["home-nursing-gomti-nagar", "home-nursing-vibhuti-khand", "home-nursing-indira-nagar", "home-nursing-hazratganj"];

const NEW_SERVICES = [
  {
    slug: "ecg-at-home-lucknow",
    title: "ECG at Home in Lucknow – 12-Lead Digital ECG with Doctor Review",
    shortTitle: "ECG at Home",
    category: "icu",
    icon: "fa-heart-pulse",
    iconColor: "text-rose-600 bg-rose-50",
    badge: "Report on WhatsApp",
    price: ASK,
    priceNumber: 0,
    priceNote: "Charges are shared on WhatsApp or call, based on your area and timing.",
    duration: "20 - 30 mins",
    responseTime: "30 - 45 Mins across Lucknow",
    metaTitle: "ECG at Home Lucknow | 12-Lead ECG with Doctor Review",
    metaDescription: "12-lead digital ECG at your home in Lucknow with a doctor's review and the report on WhatsApp. For elderly and bedridden patients. Call +91 96530 01359.",
    summary: "A trained nurse brings a portable 12-lead ECG machine to your home, records the tracing in minutes and sends it for doctor review, so elderly and bedridden patients do not have to travel to a hospital for it.",
    whoNeedsIt: [
      "Elderly or bedridden patients who find a hospital visit tiring or risky just to get an ECG.",
      "People with a doctor-advised ECG before surgery, or as a regular follow-up for heart disease.",
      "Patients with palpitations, mild chest discomfort or dizziness who need a quick tracing and a doctor's opinion on what to do next.",
      "Diabetic and hypertensive patients on a routine heart check.",
      "Families who want an ECG report reviewed by a doctor on the same day."
    ],
    whatsIncluded: [
      "Portable 12-lead digital ECG recorded by a trained nurse at the bedside.",
      "Quick check of pulse, blood pressure and SpO2 along with the tracing.",
      "Doctor review of the tracing and a clear explanation of the result to the family.",
      "Report shared as a PDF on WhatsApp, which you can show to your own cardiologist.",
      "Guidance on whether the patient needs an urgent hospital visit, a doctor home visit or only follow-up."
    ],
    steps: [
      { step: 1, title: "Call or WhatsApp", desc: "Tell us the patient's age, symptoms and your locality in Lucknow. If there is severe chest pain, call 108 first." },
      { step: 2, title: "Nurse Arrives with ECG Machine", desc: "A trained nurse reaches your home with a portable 12-lead ECG machine and sterile electrodes." },
      { step: 3, title: "Recording and Vitals", desc: "The tracing is recorded in a few minutes in a comfortable position, along with pulse, BP and SpO2." },
      { step: 4, title: "Doctor Review and Report", desc: "The tracing is reviewed by our doctor and the PDF report is shared on WhatsApp with clear next steps." }
    ],
    oversight: "Tracings are reviewed under the guidance of Dr. Piyush Saxena and the Srinika medical team.",
    safetyNote: "An ECG is a screening tool and a normal tracing does not rule out every heart problem. Severe chest pain, sweating, fainting or sudden breathlessness is an emergency: call 108.",
    faqs: [
      { q: "Is a home ECG as reliable as one done in a hospital?", a: "A 12-lead digital ECG recorded at home uses the same type of tracing as a hospital ECG. What matters is correct lead placement and a doctor reading it in the right clinical context. We do both." },
      { q: "Can I use this for chest pain?", a: "No. Severe chest pain, pain spreading to the arm or jaw, sweating, or fainting is an emergency. Call 108 or go to the nearest hospital emergency department immediately instead of waiting for a home visit." },
      { q: "Will I get the report the same day?", a: "In most cases the doctor reviews the tracing straight away and the PDF is sent on WhatsApp the same day. We will tell you if a cardiologist's opinion is needed." },
      { q: "Do you also do vitals and blood sugar check at the same visit?", a: "Yes. Pulse, blood pressure, SpO2 and, if needed, a random blood sugar check can be done in the same visit. For blood tests from a lab, our team can guide you." }
    ],
    relatedServices: ["nebulization-vitals-ecg-at-home", "doctor-home-visit-lucknow", "online-doctor-consultation"],
    relatedAreas: ALL_AREAS
  },
  {
    slug: "dialysis-patient-care-support-lucknow",
    title: "Dialysis Patient Care Support at Home in Lucknow – Nursing, Escort & Aftercare",
    shortTitle: "Dialysis Patient Support",
    category: "nursing",
    icon: "fa-droplet",
    iconColor: "text-blue-600 bg-blue-50",
    badge: "Kidney Patient Care",
    price: ASK,
    priceNumber: 0,
    priceNote: "Charges depend on the support needed (escort, nursing visits or monthly care). Shared on WhatsApp or call.",
    duration: "As per plan",
    responseTime: "Same-day to 24 Hours",
    metaTitle: "Dialysis Patient Care at Home Lucknow | Nursing & Escort",
    metaDescription: "Home care for dialysis patients in Lucknow: nurse and attendant support, vitals, fistula-site care, escort to the dialysis centre. Call +91 96530 01359.",
    summary: "Support for patients on dialysis, before and after their sessions: trained attendants and nurses at home, vitals and fluid monitoring, fistula-site care and escort to and from the dialysis centre. We do not perform hemodialysis at home.",
    whoNeedsIt: [
      "Patients on regular hemodialysis who feel weak, dizzy or tired after sessions and need someone at home.",
      "Elderly kidney patients whose families cannot take them to the centre three times a week.",
      "Patients on peritoneal dialysis whose nephrologist wants trained nursing support at home.",
      "Kidney patients with swelling, low appetite and fluid limits who need daily monitoring.",
      "Families who need an attendant for a patient who cannot walk or sit for long."
    ],
    whatsIncluded: [
      "Escort and attendant support to and from the dialysis centre in Lucknow, with help in transfers.",
      "Post-dialysis vitals: BP, pulse, temperature and SpO2, with a written log to show your nephrologist.",
      "Observation of the fistula or catheter site, with sterile dressing as advised by the treating doctor.",
      "Daily weight and fluid and urine output charting, as the nephrologist has advised.",
      "Help in following the kidney diet and medicine schedule given by your nephrologist.",
      "Nurse, GDA or EMT support at home on a shift or monthly basis, and equipment on rent if needed."
    ],
    steps: [
      { step: 1, title: "Share the Treatment Plan", desc: "Call +91 96530 01359 with the dialysis schedule, centre, medicines and any instructions your nephrologist has given." },
      { step: 2, title: "Care Plan", desc: "We suggest a plan: escort only, post-dialysis nursing visits, or an attendant or nurse for longer hours." },
      { step: 3, title: "Staff Briefing and Start", desc: "The assigned staff learn the schedule and restrictions, such as fluid limits and no BP or injections on the fistula arm." },
      { step: 4, title: "Monitoring and Reporting", desc: "Vitals and weight are logged after every session. Any warning sign is reported to the family and the doctor immediately." }
    ],
    oversight: "Home support is coordinated under Dr. Piyush Saxena's team and always follows your treating nephrologist's instructions.",
    safetyNote: "We support dialysis; we do not replace it. Hemodialysis needs a licensed dialysis unit. Never skip a session. Call your nephrologist or 108 for breathlessness, chest pain, a fistula that has gone cold or has no pulse or vibration, or heavy bleeding.",
    faqs: [
      { q: "Can hemodialysis be done at home in Lucknow?", a: "We do not provide hemodialysis at home. It needs a dialysis machine, treated water and a trained dialysis team in a licensed unit. What we offer is care around dialysis: escort, nursing, monitoring and aftercare." },
      { q: "What about peritoneal dialysis (CAPD) at home?", a: "Peritoneal dialysis is done at home, but the family must first be trained by the patient's nephrology centre. If your nephrologist agrees, our nurse can support at home with monitoring and hygiene. We follow the centre's protocol and do not change it." },
      { q: "Can you take my father to the dialysis centre and bring him back?", a: "Yes. A trained attendant can escort the patient from home to the centre and back, help with wheelchair transfers and stay until the session ends if you wish. Ambulance or cab arrangements can be discussed on call." },
      { q: "Which arm should not be used for BP or injections?", a: "The arm with the fistula should not be used for BP measurement, blood draws or injections unless the nephrologist says so. Our staff are briefed on this before they start." }
    ],
    relatedServices: ["home-nursing-lucknow", "patient-attendant-lucknow", "doctor-home-visit-lucknow", "emt-staff-service-lucknow"],
    relatedAreas: ALL_AREAS
  },
  {
    slug: "stoma-and-peg-tube-care-at-home-lucknow",
    title: "Stoma, Colostomy & PEG Tube Care at Home in Lucknow",
    shortTitle: "Stoma & PEG Tube Care",
    category: "catheter",
    icon: "fa-notes-medical",
    iconColor: "text-orange-600 bg-orange-50",
    badge: "Skilled Nursing",
    price: ASK,
    priceNumber: 0,
    priceNote: "Charges per visit or monthly nursing plan. Shared on WhatsApp or call.",
    duration: "30 - 45 mins per visit",
    responseTime: "Same-day in Lucknow",
    metaTitle: "Stoma & PEG Tube Care at Home Lucknow | Nurse Visit",
    metaDescription: "Colostomy, ileostomy and PEG feeding tube care at home in Lucknow by trained nurses. Bag change, skin care and family training. Call +91 96530 01359.",
    summary: "Trained nurses help patients and families manage a colostomy, ileostomy or PEG feeding tube at home: bag and flange change, skin care around the site, feeding set-up and clear training so you feel confident.",
    whoNeedsIt: [
      "Patients who came home after surgery with a colostomy, ileostomy or urostomy bag.",
      "Patients fed through a PEG tube after stroke, head and neck surgery or swallowing problems.",
      "Families afraid of leakage, skin irritation or blocked tubes who need a nurse to show the correct method.",
      "Elderly patients who cannot manage the bag on their own.",
      "Patients who need regular checking of the site by a nurse between hospital follow-ups."
    ],
    whatsIncluded: [
      "Gentle removal of the old bag, cleaning of the skin and checking of the stoma or tube site.",
      "Fitting of a new bag or flange with correct sizing, as per the surgeon's advice.",
      "Skin care to prevent irritation, with guidance on barrier products your doctor approves.",
      "PEG tube site care, flushing method and feeding demonstration for the family.",
      "Training on diet, emptying the bag, hygiene and travel with an ostomy.",
      "Report of any redness, discharge, leakage or tube problem to the doctor."
    ],
    steps: [
      { step: 1, title: "Share Details", desc: "Call +91 96530 01359 with the type of stoma or tube, the surgery done and the hospital discharge summary if available." },
      { step: 2, title: "Nurse Visit with Sterile Kit", desc: "A trained nurse arrives with gloves, cleaning supplies and the bag or dressing supplies you have, or arranges them on request." },
      { step: 3, title: "Care and Teaching", desc: "The nurse performs the change and teaches a family member step by step, so day-to-day care becomes easy." },
      { step: 4, title: "Follow-Up Visits", desc: "Regular or as-needed visits, with a doctor review if the site looks infected or the tube is blocked." }
    ],
    oversight: "Care follows the operating surgeon's instructions, with the Srinika medical team under Dr. Piyush Saxena available for review.",
    safetyNote: "We do not change a feeding tube that has come out or been displaced. Take the patient to the surgeon or hospital the same day. Do not push a dislodged tube back in at home.",
    faqs: [
      { q: "How often does a stoma bag need to be changed?", a: "It depends on the type of bag and your skin. Many flanges are changed every few days, and the bag is emptied when about one third full. Your surgeon or stoma nurse gives you the exact schedule, and our nurse follows it." },
      { q: "What if the skin around the stoma is red or sore?", a: "Mild redness can come from a badly fitting flange or leakage. A nurse can check and adjust it. Bleeding, severe pain, pus or a change in the stoma colour needs a doctor's review the same day." },
      { q: "Can you teach us PEG tube feeding?", a: "Yes. Our nurse shows how to prepare the feed, position the patient, flush the tube and clean the site. The type and amount of feed are decided by the patient's doctor or dietitian." },
      { q: "Do you provide stoma bags and flanges?", a: "Many families already have supplies from the hospital. We can help you arrange the right size and brand on request, and our nurse will always check the fit." }
    ],
    relatedServices: ["home-nursing-lucknow", "ng-tube-insertion-at-home-lucknow", "wound-dressing-at-home-lucknow", "patient-attendant-lucknow"],
    relatedAreas: ALL_AREAS
  },
  {
    slug: "diabetes-care-insulin-training-at-home-lucknow",
    title: "Diabetes Care at Home in Lucknow – Insulin Training & Sugar Monitoring",
    shortTitle: "Diabetes Care & Insulin Training",
    category: "injection",
    icon: "fa-syringe",
    iconColor: "text-fuchsia-600 bg-fuchsia-50",
    badge: "Nurse-Led Diabetes Support",
    price: ASK,
    priceNumber: 0,
    priceNote: "Per visit or monthly plan. Shared on WhatsApp or call.",
    duration: "30 - 60 mins per visit",
    responseTime: "Same-day in Lucknow",
    metaTitle: "Diabetes Care at Home Lucknow | Insulin Injection Training",
    metaDescription: "Insulin injection by nurse, glucometer training, sugar charts and diabetic foot checks at home in Lucknow. Call +91 96530 01359.",
    summary: "A nurse visits at home to give insulin as prescribed, train the patient or family in injecting and using a glucometer, keep a sugar log and check the feet, so diabetes care is safe and regular.",
    whoNeedsIt: [
      "Elderly patients who cannot inject themselves because of poor vision, shaky hands or weakness.",
      "Newly started insulin patients who are afraid of injecting or of low sugar.",
      "Bedridden or post-surgery diabetic patients whose sugar needs close watching.",
      "Diabetic patients with foot ulcers or poor healing who need regular checking.",
      "Families who want a trained person to teach and supervise instead of guessing."
    ],
    whatsIncluded: [
      "Insulin injection at home as prescribed by the treating doctor, with correct site rotation.",
      "Step-by-step training in using insulin pens or syringes, storing insulin and disposing of needles safely.",
      "Glucometer training and a simple log of fasting and post-meal sugar readings.",
      "Teaching about low sugar symptoms and what to do, with the doctor's phone support.",
      "Basic foot check and moisturising advice. Wounds are dressed by a nurse as needed.",
      "Sharing of the sugar log with your doctor, or a video consultation with our doctor if you need one."
    ],
    steps: [
      { step: 1, title: "Share the Prescription", desc: "Call or WhatsApp +91 96530 01359 with the doctor's prescription, insulin type and sugar readings of the last few days." },
      { step: 2, title: "Nurse Visit", desc: "The nurse reaches your home with a glucometer, sterile supplies and a sharps container." },
      { step: 3, title: "Injection and Teaching", desc: "The nurse gives the dose as prescribed and trains the patient or a family member to do the same." },
      { step: 4, title: "Log and Follow-Up", desc: "A sugar log is kept, and any repeated high or low readings are passed to the doctor for a change in plan." }
    ],
    oversight: "Doses are always those prescribed by the patient's own doctor. Our team under Dr. Piyush Saxena is available for consultation if you need one.",
    safetyNote: "Our nurses never change an insulin dose on their own. Confusion, sweating, shaking or drowsiness with low sugar needs a sugary drink if the patient is awake and a call to the doctor or 108 straight away.",
    faqs: [
      { q: "Can your nurse give insulin every day at home?", a: "Yes, as prescribed by the patient's doctor. Many families prefer to learn it themselves, and our nurse trains them over a few visits. We can also arrange daily visits when the family cannot do it." },
      { q: "How often should sugar be checked at home?", a: "It depends on the type of diabetes and treatment, so follow your doctor's advice. Patients on insulin usually check more often, and a simple log makes review visits more useful." },
      { q: "What should we do if the sugar is very low?", a: "If the patient is awake and able to swallow, give a sugary drink or glucose, recheck in about 15 minutes and call the doctor. If the patient is drowsy, unconscious or fitting, do not give anything by mouth and call 108." },
      { q: "Do you look at diabetic foot problems?", a: "Yes. We check the feet for cuts, blisters and colour change and dress wounds. A non-healing ulcer needs a doctor's review." }
    ],
    relatedServices: ["iv-drip-injection-at-home-lucknow", "wound-dressing-at-home-lucknow", "home-nursing-lucknow", "online-doctor-consultation"],
    relatedAreas: ALL_AREAS
  },
  {
    slug: "suture-staple-removal-at-home-lucknow",
    title: "Suture & Staple Removal at Home in Lucknow – Sterile Nurse Visit",
    shortTitle: "Suture & Staple Removal",
    category: "dressing",
    icon: "fa-scissors",
    iconColor: "text-pink-600 bg-pink-50",
    badge: "Post-Surgery Follow-Up",
    price: ASK,
    priceNumber: 0,
    priceNote: "Charges per visit. Shared on WhatsApp or call.",
    duration: "20 - 30 mins",
    responseTime: "Same-day in Lucknow",
    metaTitle: "Suture & Staple Removal at Home Lucknow | Nurse Visit",
    metaDescription: "Sterile stitch and staple removal at home in Lucknow after surgery, with wound check and dressing, on your surgeon's advised date. Call +91 96530 01359.",
    summary: "Sterile removal of stitches or staples at home on the date your surgeon advised, with wound check, fresh dressing and clear advice, so you avoid a long trip back to the hospital.",
    whoNeedsIt: [
      "Elderly or bedridden patients after surgery who find hospital visits difficult.",
      "Patients after caesarean section, hernia, abdominal, orthopaedic or cardiac surgery whose surgeon has set a suture removal date.",
      "Patients after a stitched injury or minor procedure.",
      "Families who want a sterile procedure and a wound check without waiting in an OPD queue."
    ],
    whatsIncluded: [
      "Check of the wound for healing, redness, swelling or discharge before removal.",
      "Sterile removal of stitches or staples with a clean suture-removal kit.",
      "Antiseptic cleaning and a fresh sterile dressing.",
      "Clear instructions on wound care, bathing and signs to watch for.",
      "Message to our doctor if the wound looks unhealthy, and advice on contacting your surgeon."
    ],
    steps: [
      { step: 1, title: "Confirm the Date", desc: "Call +91 96530 01359 and share the surgery, the date and the surgeon's advice on when to remove the stitches." },
      { step: 2, title: "Nurse Arrives with Sterile Kit", desc: "A trained nurse brings a sterile suture-removal kit, antiseptic and dressing material." },
      { step: 3, title: "Wound Check and Removal", desc: "The wound is examined first. If healed, stitches or staples are removed gently with a sterile technique." },
      { step: 4, title: "Dressing and Advice", desc: "A fresh dressing is applied and you get aftercare advice and a follow-up plan if needed." }
    ],
    oversight: "Removal follows the operating surgeon's advised date. Doubtful wounds are referred to a doctor on our team under Dr. Piyush Saxena.",
    safetyNote: "We will not remove stitches if the wound is open, infected or not yet healed. In that case we advise you to see your surgeon or one of our doctors.",
    faqs: [
      { q: "When should stitches be removed?", a: "The timing depends on the body area and the type of surgery, so follow your surgeon's advice. Removing too early can reopen the wound and too late can leave marks." },
      { q: "Can you remove stitches from a caesarean wound at home?", a: "Yes, when the surgeon has advised the date and the wound has healed well. A nurse checks it first, and anything unusual is referred to a doctor." },
      { q: "Is it painful?", a: "Removal is usually quick and causes only a mild pulling sensation. The nurse works gently and explains each step." },
      { q: "What if the wound is red or oozing?", a: "Redness, pus, a bad smell, fever or the edges opening up need a doctor's review. Our nurse will stop and arrange it." }
    ],
    relatedServices: ["wound-dressing-at-home-lucknow", "home-nursing-lucknow", "doctor-home-visit-lucknow"],
    relatedAreas: ALL_AREAS
  },
  {
    slug: "post-surgery-care-package-lucknow",
    title: "Post-Surgery Home Care Package in Lucknow – Nurse, Dressing, Physio & Doctor Review",
    shortTitle: "Post-Surgery Care Package",
    category: "packages",
    icon: "fa-bed-pulse",
    iconColor: "text-emerald-600 bg-emerald-50",
    badge: "Care Package",
    price: ASK,
    priceNumber: 0,
    priceNote: "Package charges depend on the surgery, duration and staff needed. Shared on WhatsApp or call.",
    duration: "1 - 6 weeks",
    responseTime: "Start within 24 hours of discharge",
    metaTitle: "Post-Surgery Home Care Package Lucknow | Srinika",
    metaDescription: "Recovery at home after surgery in Lucknow: nursing, dressing, injections, physiotherapy and doctor review in one package. Call +91 96530 01359.",
    summary: "One organised package for recovery at home after knee or hip replacement, abdominal, cardiac, spine or other surgery: nurse, dressing, injections, physiotherapy and doctor review, with a single point of contact.",
    whoNeedsIt: [
      "Patients discharged after joint replacement, fracture fixation, hernia, abdominal, cardiac or spine surgery.",
      "Elderly patients who need help with walking, bathing, medicines and wound care at home.",
      "Families who live apart from the patient and want one team to coordinate everything.",
      "Patients who want to leave hospital sooner and recover in their own bed, as advised by their surgeon."
    ],
    whatsIncluded: [
      "Nursing visits or shifts for vitals, medicines, injections and IV, as prescribed.",
      "Sterile wound dressing and stitch removal on the dates advised by the surgeon.",
      "Home physiotherapy to restart movement safely, matched to the surgery.",
      "Attendant or GDA support for bathing, toileting and walking if needed.",
      "Doctor home visit or video review during recovery, with warning signs explained.",
      "Equipment on rent such as bed, walker, wheelchair, air mattress or oxygen if prescribed."
    ],
    steps: [
      { step: 1, title: "Share the Discharge Summary", desc: "Call or WhatsApp +91 96530 01359 and send the discharge summary and prescription." },
      { step: 2, title: "Plan the Package", desc: "We agree which staff, how many hours, and which equipment, based on the surgery and the patient's condition." },
      { step: 3, title: "Home Set-Up", desc: "Equipment is delivered and set up and the team meets the family before discharge or on the day of arrival home." },
      { step: 4, title: "Review and Adjust", desc: "A doctor reviews progress, and the plan is reduced or extended as the patient recovers." }
    ],
    oversight: "Coordinated by the Srinika medical team under Dr. Piyush Saxena, in line with the operating surgeon's discharge advice.",
    safetyNote: "Fever, spreading redness, wound opening, severe pain, calf swelling, chest pain or breathlessness after surgery needs urgent medical attention: call the surgeon or 108.",
    faqs: [
      { q: "How long does a post-surgery package last?", a: "It depends on the surgery and the patient. Many packages run for one to six weeks, and are shortened or extended after a doctor's review." },
      { q: "Can I pick only some parts of the package?", a: "Yes. You can take just nursing, or nursing with physiotherapy, and add or remove services as needed." },
      { q: "Do you coordinate with my surgeon?", a: "We follow the surgeon's discharge instructions and share updates with you. If a problem needs the operating surgeon, we tell you early so you can contact them." },
      { q: "Can you start before discharge from the hospital?", a: "Yes. Call us a day or two before discharge so equipment is ready and staff can be introduced to the family." }
    ],
    relatedServices: ["home-nursing-lucknow", "wound-dressing-at-home-lucknow", "physiotherapy-at-home-lucknow", "patient-attendant-lucknow", "suture-staple-removal-at-home-lucknow"],
    relatedAreas: ALL_AREAS
  },
  {
    slug: "stroke-paralysis-rehab-package-lucknow",
    title: "Stroke & Paralysis Rehab Package at Home in Lucknow – Nurse, Physio & Attendant",
    shortTitle: "Stroke & Paralysis Rehab Package",
    category: "packages",
    icon: "fa-brain",
    iconColor: "text-violet-600 bg-violet-50",
    badge: "Care Package",
    price: ASK,
    priceNumber: 0,
    priceNote: "Package charges depend on the patient's needs and hours. Shared on WhatsApp or call.",
    duration: "Weekly / Monthly Plans",
    responseTime: "Start within 24 hours",
    metaTitle: "Stroke & Paralysis Care at Home Lucknow | Rehab Package",
    metaDescription: "Home rehab after stroke or paralysis in Lucknow: physiotherapy, nursing, attendant, feeding and bedsore care in one plan. Call +91 96530 01359.",
    summary: "A structured home plan for stroke and paralysis patients: neuro physiotherapy, trained nursing, attendant care, feeding and bedsore prevention, with regular doctor review and family training.",
    whoNeedsIt: [
      "Patients discharged after a stroke, brain haemorrhage or head injury with weakness of one side.",
      "Paralysed or bedridden patients who need turning, hygiene and mobility care daily.",
      "Patients who need a feeding tube, catheter, suction or oxygen at home.",
      "Families who are tired and need trained support for the first difficult weeks and months."
    ],
    whatsIncluded: [
      "Home neuro-physiotherapy sessions to work on movement, balance and walking, matched to the patient's stage.",
      "Nursing for medicines, vitals, catheter, feeding tube and wound care as needed.",
      "Attendant or GDA support on a shift or monthly basis for bathing, turning and transfers.",
      "Bedsore prevention: turning schedule, skin checks and air mattress on rent.",
      "Caregiver training on safe transfers, feeding positions and warning signs.",
      "Doctor review and equipment on rent such as bed, wheelchair, suction or oxygen."
    ],
    steps: [
      { step: 1, title: "Assessment Call", desc: "Call +91 96530 01359 with the diagnosis, the date of stroke, medicines and current abilities." },
      { step: 2, title: "Build the Plan", desc: "We combine physiotherapy, nursing and attendant hours, and choose the equipment the patient needs." },
      { step: 3, title: "Start at Home", desc: "Staff are introduced to the family. Exercises, feeding and turning routines are set up and demonstrated." },
      { step: 4, title: "Review Progress", desc: "Progress is reviewed regularly with the family and the doctor, and the plan changes as the patient improves." }
    ],
    oversight: "Coordinated by the Srinika team under Dr. Piyush Saxena, alongside the patient's neurologist or treating physician.",
    safetyNote: "Sudden new weakness, slurred speech, face drooping, severe headache, seizure or drowsiness is an emergency: call 108 immediately. Do not wait for a home visit.",
    faqs: [
      { q: "How soon should rehabilitation start after a stroke?", a: "The treating doctor decides when it is safe. Early, regular and guided rehabilitation usually gives the best chance of recovery, so ask your doctor before you start." },
      { q: "Will the patient fully recover?", a: "Recovery varies from patient to patient and we cannot promise any outcome. Regular physiotherapy, good nursing care and family support give the patient the best chance." },
      { q: "Can the family do the exercises at home?", a: "Yes. The physiotherapist teaches the family safe, simple exercises and positions to continue between sessions." },
      { q: "Can you manage a patient with a Ryle's tube and catheter?", a: "Yes. Our nurses place and care for Ryle's tubes and catheters and train the family on feeding and hygiene." }
    ],
    relatedServices: ["physiotherapy-at-home-lucknow", "home-nursing-lucknow", "patient-attendant-lucknow", "gda-service-lucknow", "ng-tube-insertion-at-home-lucknow"],
    relatedAreas: ALL_AREAS
  },
  {
    slug: "palliative-care-at-home-lucknow",
    title: "Palliative Care at Home in Lucknow – Comfort, Dignity & Family Support",
    shortTitle: "Palliative Care at Home",
    category: "packages",
    icon: "fa-hand-holding-heart",
    iconColor: "text-rose-600 bg-rose-50",
    badge: "Comfort-Focused Care",
    price: ASK,
    priceNumber: 0,
    priceNote: "Plans depend on needs and hours. Shared with sensitivity on WhatsApp or call.",
    duration: "Flexible",
    responseTime: "Same-day in Lucknow",
    metaTitle: "Palliative Care at Home Lucknow | Comfort & Dignity",
    metaDescription: "Compassionate palliative care at home in Lucknow for advanced illness: nursing, symptom comfort, attendant support and family guidance. Call +91 96530 01359.",
    summary: "Gentle home-based care for people living with advanced illness such as cancer, organ failure or severe frailty. The focus is comfort, dignity and support for the whole family, in the familiar surroundings of home.",
    whoNeedsIt: [
      "Patients with advanced cancer or other serious illness whose treatment goal is comfort and quality of life.",
      "Elderly patients with severe frailty or multiple illnesses who prefer to be cared for at home.",
      "Families who need nursing, attendant and equipment support but do not wish for repeated hospital admissions.",
      "Families who need guidance, since caring for a loved one can be exhausting and overwhelming."
    ],
    whatsIncluded: [
      "Nursing care for comfort: positioning, mouth and skin care, wound dressing and bedsore prevention.",
      "Support with symptoms such as pain, breathlessness, nausea and sleeplessness, through doctor advice and medicines the doctor prescribes.",
      "Attendant or nurse for day and night shifts so the family can rest.",
      "Oxygen, suction, bed and air mattress on rent, with set-up and training.",
      "Feeding tube, catheter and stoma care when needed.",
      "Kind, honest communication with the family, and guidance on what to expect and when to call."
    ],
    steps: [
      { step: 1, title: "Talk to Us", desc: "Call or WhatsApp +91 96530 01359. Share the diagnosis, the current symptoms and what the family hopes for." },
      { step: 2, title: "Doctor Assessment", desc: "A doctor assesses comfort, symptoms and needs at home or by video, and discusses a plan with the family." },
      { step: 3, title: "Care at Home", desc: "Nurses and attendants begin care, with equipment set up and family training." },
      { step: 4, title: "Ongoing Support", desc: "Regular review, symptom management and a point of contact to call at any hour when things change." }
    ],
    oversight: "Care is guided by Dr. Piyush Saxena and the Srinika medical team, together with the patient's own oncologist or physician.",
    safetyNote: "Palliative care does not mean stopping all treatment, and the decisions about treatment always remain with the patient, the family and the treating doctor. For a sudden, severe change, call the doctor or 108.",
    faqs: [
      { q: "What is the difference between palliative care and hospice?", a: "Palliative care is comfort-focused care that can start at any stage of a serious illness, alongside treatment. Hospice is for the last stage of life. Your doctor can help you decide what suits your family." },
      { q: "Can a patient with cancer be cared for at home?", a: "Yes, many families choose this. Nursing, attendant support, oxygen, pain relief guided by a doctor, and dressings for wounds can all be arranged at home." },
      { q: "Can you give strong pain medicines?", a: "Pain medicines are prescribed only by a registered doctor, within the law. Our nurses give them as prescribed, and the doctor adjusts them. We guide the family on safe storage and use." },
      { q: "Is care available at night?", a: "Yes. Night-shift nurses and attendants can be arranged, so the family can sleep and the patient is not left alone." }
    ],
    relatedServices: ["home-nursing-lucknow", "patient-attendant-lucknow", "emt-staff-service-lucknow", "bipap-oxygen-support-at-home-lucknow", "doctor-home-visit-lucknow"],
    relatedAreas: ALL_AREAS
  },
  {
    slug: "new-mother-baby-care-at-home-lucknow",
    title: "New Mother & Baby Care at Home in Lucknow – Postnatal Nurse Support",
    shortTitle: "New Mother & Baby Care",
    category: "packages",
    icon: "fa-baby",
    iconColor: "text-pink-600 bg-pink-50",
    badge: "Postnatal Care",
    price: ASK,
    priceNumber: 0,
    priceNote: "Daily or weekly plans. Shared on WhatsApp or call.",
    duration: "12h / 24h, Weekly Plans",
    responseTime: "Start within 24 hours",
    metaTitle: "New Mother & Baby Care at Home Lucknow | Postnatal Nurse",
    metaDescription: "Postnatal nurse at home in Lucknow: new mother care, caesarean wound, breastfeeding help and newborn care guidance. Call +91 96530 01359.",
    summary: "A trained nurse supports the new mother and newborn at home in the first weeks: wound care after delivery, breastfeeding help, baby bathing and hygiene guidance and rest for the family.",
    whoNeedsIt: [
      "New mothers after normal or caesarean delivery who need help with wound care, rest and recovery.",
      "First-time parents who feel unsure about holding, feeding, bathing and changing the baby.",
      "Families without older relatives nearby to help in the first weeks.",
      "Mothers who had a difficult delivery or have back pain or weakness."
    ],
    whatsIncluded: [
      "Check of the mother's vitals and wound, with dressing for a caesarean or stitched area.",
      "Support with breastfeeding position and latch, and guidance on when to ask a doctor.",
      "Newborn hygiene: bathing, cord care guidance, nappy care and safe sleep position.",
      "Medicine reminders for the mother as prescribed by her doctor.",
      "Teaching the family about danger signs in both mother and baby.",
      "Women's health consultation with Dr. Reshmi R on request, and physiotherapy for postnatal back pain."
    ],
    steps: [
      { step: 1, title: "Tell Us the Details", desc: "Call +91 96530 01359 with the date and type of delivery, your locality and the hours of support you want." },
      { step: 2, title: "Nurse Assigned", desc: "A trained nurse with newborn experience is assigned, with a female nurse if you prefer." },
      { step: 3, title: "Daily Support", desc: "The nurse checks mother and baby, assists with feeding and hygiene and teaches the family." },
      { step: 4, title: "Doctor Review", desc: "Any concern about the wound, bleeding, feeding or the baby is sent to the doctor, and a visit is arranged if needed." }
    ],
    oversight: "Under the guidance of Dr. Piyush Saxena and Dr. Reshmi R (Women's Health Specialist).",
    safetyNote: "Heavy bleeding, fever, a very sleepy or hard-to-feed baby, yellow skin, fast breathing or fits are warning signs: contact your doctor or paediatrician at once or call 108.",
    faqs: [
      { q: "Do you provide baby massage?", a: "Our nurses can show gentle baby care. Any massage oil or technique should be what your paediatrician is comfortable with." },
      { q: "Can the nurse stay at night?", a: "Yes. Night shifts and 24-hour plans can be arranged, so the mother can rest." },
      { q: "Is a female nurse available?", a: "Yes. We assign female nurses for new mothers." },
      { q: "Do you give vaccinations to the baby?", a: "We do not give vaccines at home. The nurse can remind you of your baby's schedule, and vaccinations should be taken at a clinic or hospital that follows the cold chain." }
    ],
    relatedServices: ["home-nursing-lucknow", "wound-dressing-at-home-lucknow", "physiotherapy-at-home-lucknow", "online-doctor-consultation"],
    relatedAreas: ALL_AREAS
  }
];

// The service page template defaults to "sterile kits, 30-45 minute arrival" wording, which does not fit
// packages, escort or monthly support. Override the hero, trust badge and call-to-action text per service.
const TEXT = {
  "ecg-at-home-lucknow": ["a trained nurse with a portable 12-lead ECG machine, a doctor's review and the report on WhatsApp, usually within <strong>30 to 45 minutes</strong> of your call.", "Report", "PDF on WhatsApp", "Our nurse brings the ECG machine to your home, and a doctor reviews the tracing. For chest pain, call 108 first."],
  "dialysis-patient-care-support-lucknow": ["trained staff, vitals and weight charting, and guidance from <strong>Dr. Piyush Saxena</strong>'s team. We support dialysis and follow your nephrologist's instructions.", "Staff Verification", "100% Background Verified", "Share the dialysis schedule on WhatsApp or call us. We will suggest escort, nursing or attendant support that fits your patient."],
  "stoma-and-peg-tube-care-at-home-lucknow": ["a trained nurse with sterile supplies, family training and doctor backup from <strong>Dr. Piyush Saxena</strong>'s team.", "Care", "Nurse + Family Training", "Tell us the type of stoma or tube on WhatsApp or call. A trained nurse can visit the same day in Lucknow."],
  "diabetes-care-insulin-training-at-home-lucknow": ["a nurse who gives insulin as prescribed, teaches the family and keeps a sugar log, with doctor backup from <strong>Dr. Piyush Saxena</strong>'s team.", "Doses", "Only as Prescribed", "Share the prescription on WhatsApp or call. A nurse can visit the same day in Lucknow."],
  "suture-staple-removal-at-home-lucknow": ["a sterile kit, a wound check before removal and a fresh dressing, with a doctor review if the wound looks unhealthy.", "Kit Sterility", "100% Sealed Sterile Disposables", "Share the surgery and the date your surgeon advised on WhatsApp or call. A nurse can visit the same day in Lucknow."],
  "post-surgery-care-package-lucknow": ["a single plan for nursing, dressing, physiotherapy, attendant and doctor review, led by <strong>Dr. Piyush Saxena</strong>'s team and following your surgeon's advice.", "Plan", "One Team, One Contact", "Send the discharge summary on WhatsApp or call us. We will suggest a package and start within 24 hours of discharge."],
  "stroke-paralysis-rehab-package-lucknow": ["neuro physiotherapy, nursing and attendant care in one plan, with doctor review by <strong>Dr. Piyush Saxena</strong>'s team and family training.", "Plan", "Physio + Nursing + Attendant", "Share the diagnosis and the current abilities on WhatsApp or call. We will build a plan and start within 24 hours."],
  "palliative-care-at-home-lucknow": ["nursing, attendant support and symptom comfort guided by <strong>Dr. Piyush Saxena</strong>'s team, with respect for the patient's wishes and support for the family.", "Focus", "Comfort & Dignity", "Talk to us on WhatsApp or call. We will listen, suggest a plan and arrange nurses, attendants or equipment at home."],
  "new-mother-baby-care-at-home-lucknow": ["a trained nurse for the mother and newborn, with the women's health team of <strong>Dr. Piyush Saxena</strong> and <strong>Dr. Reshmi R</strong> available for consultation.", "Staff Verification", "100% Background Verified", "Share the delivery date and your locality on WhatsApp or call. A trained nurse can start within 24 hours."]
};
NEW_SERVICES.forEach(s => {
  const t = TEXT[s.slug];
  if (!t) return;
  s.heroNote = "What you get: " + t[0];
  s.trustLabel = t[1];
  s.trustValue = t[2];
  s.safetyLabel = "Safety Note";
  s.ctaNote = t[3];
});

module.exports = NEW_SERVICES;
