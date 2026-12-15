// Diet and feeding posts added 15 Dec 2026 for baby (0-12 months), adult and elderly age groups.
// Each post links to the free Diet Plan Finder by Age (/tools/diet-plan-by-age/).
// General education only: no doses, no supplement amounts, no weight-loss targets.
// Dr. Piyush Saxena should read these once (see medical-review-checklist.md).
const A = 'class="text-sky-600 font-semibold hover:underline"';
const h2 = t => `<h2 class="text-2xl font-bold text-slate-900 mt-8 mb-4">${t}</h2>`;
const h3 = t => `<h3 class="text-xl font-bold text-slate-800 mt-6 mb-3">${t}</h3>`;
const p = t => `<p class="text-slate-600 leading-relaxed mb-4">${t}</p>`;
const lead = t => `<p class="lead text-lg text-slate-700 leading-relaxed font-medium mb-6">${t}</p>`;
const ul = items => `<ul class="list-disc pl-6 space-y-2 text-slate-600 mb-6">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
const link = (url, text) => `<a href="${url}" ${A}>${text}</a>`;

const NOTE_EN = `
      <div class="p-6 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl my-8">
        <h4 class="text-lg font-bold text-amber-900 mb-2"><i class="fa-solid fa-triangle-exclamation mr-2"></i> Important Medical Disclaimer</h4>
        <p class="text-sm text-amber-800 leading-relaxed">
          This article is for general education and does not replace advice from a doctor or paediatrician. Call the doctor for poor feeding, repeated vomiting, fever, breathing trouble or any worry about weight or growth. For severe breathlessness, chest pain, fainting, a seizure or unconsciousness, call the national emergency helpline 108 or go to the nearest hospital straight away.
        </p>
      </div>`;

const TOOL_LINK = link("/tools/diet-plan-by-age/", "free Diet Plan Finder by Age");

const POSTS = [
  {
    slug: "baby-feeding-first-6-months-breastfeeding-guide",
    title: "Baby Feeding in the First 6 Months: Breastfeeding, Formula and Safe Habits",
    shortTitle: "Baby Feeding in First 6 Months",
    date: "2026-12-15",
    author: "Srinika Medisurge Medical Team (Guided by Dr. Piyush Saxena)",
    metaTitle: "Baby Feeding 0-6 Months: Breastfeeding Guide | Srinika",
    metaDescription: "Feeding a newborn in the first 6 months: breastfeeding on demand, formula advice, why no water or honey, and when to call the paediatrician. Lucknow families.",
    readTime: "6 min read",
    category: "Baby Nutrition",
    excerpt: "For the first six months a baby needs only breast milk, fed on demand. Learn the signs of a well-fed baby, what not to give and when to call the doctor.",
    relatedServices: ["doctor-home-visit-lucknow", "home-nursing-lucknow", "patient-attendant-lucknow"],
    relatedTools: ["diet-plan-by-age"],
    contentHtml: [
      lead("The first six months are the period when breast milk alone meets almost all of a baby's needs. Good feeding in these months builds growth, immunity and a calm routine for both mother and baby. This guide covers what to do day to day. The paediatrician decides any change in feeding, especially for premature babies or babies with health problems."),
      h2("Breastfeeding on demand"),
      p("Feed the baby whenever he or she shows hunger signs: rooting, sucking on hands, lip smacking or crying (crying is a late sign). In the early weeks, frequent feeding is normal. Let the baby finish one breast before offering the other, and feed from both sides in each session when possible."),
      p("Signs the baby is getting enough milk: wets the nappy several times a day, has regular stools, is alert between feeds, and gains weight at the check-ups. If you are unsure, ask the paediatrician to check weight at each visit."),
      h2("What not to give in the first six months"),
      ul([
        "<strong>No water or sugar water</strong>, even in hot weather. Breast milk gives enough fluid.",
        "<strong>No honey</strong>. It can cause infant botulism, and this is a risk until the baby is one year old.",
        "<strong>No tea, herbal drinks, gripe water or home remedies</strong> unless the paediatrician has advised them.",
        "<strong>No solid food or cereal in the bottle</strong>. Solids begin around six months, not before."
      ]),
      h2("If the baby is on formula"),
      p("Formula is a good option when breast milk is not possible or not enough. Follow the paediatrician's advice on the brand and the amount. Prepare each feed fresh, use clean boiled and cooled water as directed on the tin, and never dilute or strengthen the formula to make the baby feel full. Throw away any milk left in the bottle after a feed."),
      h2("Vitamin D and vaccines"),
      p("Ask the paediatrician whether vitamin D drops are needed, and keep the vaccine schedule on time. These are part of the first six months along with feeding, and they are often discussed at the same visit."),
      h2("Safe feeding habits"),
      ul([
        "Hold the baby upright during feeds and burp after feeds.",
        "Never prop the bottle or leave the baby to feed alone.",
        "Do not put the baby to sleep with a bottle or breast in the mouth.",
        "Wash hands before feeding and keep bottles and nipples clean.",
        "Mother's diet: eat a balanced home meal with enough fluids. The mother does not need special foods to make milk."
      ]),
      h2("When to call the doctor"),
      ul([
        "Feeds are poor, the baby is very sleepy, or does not wake to feed.",
        "Repeated vomiting, a swollen belly, or loose stools that do not stop.",
        "Fewer wet nappies than usual, dry lips, or no tears when crying.",
        "Fever, fast or noisy breathing, or the baby feeds too little to be satisfied.",
        "The weight is not increasing at check-ups."
      ]),
      p("For a feeding plan that fits your baby's age, use our " + TOOL_LINK + ". For a home visit by a doctor or nurse in Lucknow, see " + link("/services/doctor-home-visit-lucknow/", "doctor home visit") + ". Mothers recovering after delivery can read " + link("/blog/postnatal-care-first-six-weeks-mother-baby-home/", "postnatal care for the first six weeks at home") + "."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "How often should a newborn breastfeed?", a: "Feed on demand, usually every two to three hours in the early weeks, and more often at times. The aim is a baby who is satisfied and gaining weight, not a set timetable." },
      { q: "Can I give water to my baby in summer?", a: "No. Breast milk gives enough fluid in the first six months, even in heat. Keep the baby cool and dressed lightly, and call the doctor if the baby is dry or lethargic." },
      { q: "When can solid food start?", a: "Around six months, when the baby can sit with support and shows interest in food. Breast milk continues alongside solids. Our food chart for 6 to 12 months explains the next stage." }
    ]
  },
  {
    slug: "baby-food-chart-6-to-12-months-indian-home-food",
    title: "Baby Food Chart for 6 to 12 Months: Indian Home Foods Stage by Stage",
    shortTitle: "Baby Food Chart 6 to 12 Months",
    date: "2026-12-15",
    author: "Srinika Medisurge Medical Team (Guided by Dr. Piyush Saxena)",
    metaTitle: "Baby Food Chart 6-12 Months (Indian Recipes) | Srinika",
    metaDescription: "Baby food chart for 6 to 12 months with Indian home foods: ragi, dal khichdi, mashed fruit and vegetables. What to start, what to avoid and safety rules.",
    readTime: "7 min read",
    category: "Baby Nutrition",
    excerpt: "Solid food starts around six months alongside breast milk. This stage-by-stage chart uses ragi, dal, khichdi and fresh fruit, with no added salt or sugar.",
    relatedServices: ["doctor-home-visit-lucknow", "home-nursing-lucknow", "patient-attendant-lucknow"],
    relatedTools: ["diet-plan-by-age"],
    contentHtml: [
      lead("When a baby is about six months old, breast milk alone no longer meets all the needs for iron and energy. Soft, mashed home food should then be added, step by step, while breastfeeding continues. This chart shows what to give in each stage with everyday Indian foods. Use it as a guide and check with the paediatrician for babies who are premature or have health problems."),
      h2("Stage 1: 6 to 8 months (smooth and mashed)"),
      p("Start with one food at a time, cooked soft and mashed smooth. Begin with a few spoons, once a day, and offer 2 small meals a day after breast milk. Good first foods:"),
      ul([
        "Ragi or rice porridge cooked with water or milk, mashed smooth.",
        "Moong dal, mashed with a little water, or soft khichdi mashed well.",
        "Mashed banana, steamed and mashed apple or pear, or ripe papaya.",
        "Steamed and mashed potato, pumpkin, carrot or sweet potato.",
        "Curd (plain, fresh) in small spoons, and a well-cooked egg yolk if the family eats eggs."
      ]),
      p("Wait three to four days between new foods. If there is rash, vomiting, diarrhoea or breathing trouble, stop the new food and call the doctor."),
      h2("Stage 2: 9 to 11 months (mashed family food)"),
      p("Move to thicker mashed food and 3 meals a day with 1 or 2 snacks. Breast milk continues. Good options:"),
      ul([
        "Khichdi or dalia with a little ghee, mashed or lightly chunky.",
        "Idli or soft roti mashed with dal, or upma made with soft vegetables.",
        "Paneer mashed with vegetables, or soft-cooked dal and rice.",
        "For non-vegetarian families, soft-cooked chicken or fish, finely mashed and without spice.",
        "Soft finger foods the baby can hold: banana pieces, steamed carrot sticks, soft cooked vegetables."
      ]),
      h2("Stage 3: 12 months (family food in small, soft pieces)"),
      p("By one year most family food can be given, cut small, soft and mildly spiced. Keep salt and sugar out of the baby's food. Whole milk can now be a drink, and breastfeeding can continue. Honey is allowed only from one year onward."),
      h2("Foods and habits to avoid"),
      ul([
        "<strong>Added salt and sugar</strong>, including salt in dal and sugar in cereal. The baby's kidneys and taste are still developing.",
        "<strong>Honey before one year</strong> (risk of infant botulism).",
        "<strong>Cow's milk as the main drink before one year</strong>. Small amounts cooked into food are a different matter; ask the paediatrician.",
        "<strong>Choking hazards</strong>: whole nuts, popcorn, whole grapes, hard raw vegetables and large chunks. Cut food into small soft pieces.",
        "<strong>Packaged juices, biscuits, namkeen and sweets</strong>. They fill the stomach and teach a taste for salt and sugar.",
        "<strong>Feeding the baby in front of a screen or forcing food</strong>. Let the baby set the pace."
      ]),
      h2("Safety rules for every meal"),
      ul([
        "Wash hands, utensils and bowls before cooking and serving.",
        "Make fresh food each time. Throw away leftovers after feeding.",
        "Check the temperature before feeding, so it is warm, not hot.",
        "Sit the baby upright while eating, and stay close."
      ]),
      p("For a personal feeding plan based on your baby's exact age in months, try our " + TOOL_LINK + ". To keep track of growth at home, the paediatrician's weight check is the best guide, and our team can help arrange a doctor visit in Lucknow through " + link("/services/doctor-home-visit-lucknow/", "doctor home visit") + "."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "Can I add salt to my baby's dal or khichdi?", a: "Avoid it. Babies under one year should have no added salt. Use natural flavours like cumin, mild herbs or a little ghee instead." },
      { q: "My baby refuses solid food. What should I do?", a: "This is common. Offer small amounts at calm times, let the baby explore food, and do not force it. Keep breast milk going. If the baby is not gaining weight, speak to the paediatrician." },
      { q: "Can I give cow's milk to my 8-month-old?", a: "Not as the main drink before one year. Small amounts cooked into food are a separate question, so check with the paediatrician before starting." }
    ]
  },
  {
    slug: "healthy-adult-diet-plan-indian-daily-plate",
    title: "Healthy Diet Plan for Indian Adults: A Simple Daily Plate and Sample Day",
    shortTitle: "Healthy Diet Plan for Indian Adults",
    date: "2026-12-15",
    author: "Srinika Medisurge Medical Team (Guided by Dr. Piyush Saxena)",
    metaTitle: "Healthy Adult Diet Plan for Indians | Daily Plate | Srinika",
    metaDescription: "A simple healthy diet plan for Indian adults: build a daily plate with dal, vegetables, whole grains and curd, plus a sample day. Use the free diet calculator.",
    readTime: "7 min read",
    category: "Diet and Nutrition",
    excerpt: "You do not need a complicated diet to eat well. Build each meal around a simple plate, add protein and fibre, and keep oil, sugar and salt in check.",
    relatedServices: ["doctor-home-visit-lucknow", "online-doctor-consultation"],
    relatedTools: ["diet-plan-by-age", "bmi-calculator"],
    contentHtml: [
      lead("A healthy diet for an Indian adult is mostly ordinary home food, eaten in the right proportions. Most problems come from too much refined grain, too little protein and fibre, and too much oil, sugar and salt, often without noticing. This guide gives a simple plate to follow, a sample day and a way to check your own needs with the free calculator."),
      h2("Build every meal on the plate"),
      ul([
        "<strong>Half the plate: vegetables.</strong> Seasonal sabzi, salad, cucumber, tomato, onion or sprouts. Vegetables bring fibre and vitamins with few calories.",
        "<strong>One quarter: protein.</strong> Dal, rajma, chana, moong, paneer, tofu, soya, eggs, chicken or fish. Protein helps repair muscles and keeps you full for longer.",
        "<strong>One quarter: whole grains.</strong> Whole wheat roti, brown rice, millets such as bajra or jowar, or oats and dalia.",
        "<strong>Add one bowl of curd</strong> a day for calcium and gut health, and one or two fruits in place of juice."
      ]),
      h2("How much protein and water?"),
      p("ICMR-NIN 2020 sets the protein requirement for healthy Indian adults at 0.83 grams for each kilogram of body weight a day (the RDA), mostly from food. A 60 kg adult needs about 50 grams a day, and up to about 60 grams is fine for most healthy adults. Water needs depend on weather and work, but about 30 to 35 ml per kg of body weight a day is a common guide, so around 2 to 2.5 litres for many adults. Urine that is pale yellow is a simple sign you are drinking enough."),
      h2("A sample day of Indian food"),
      ul([
        "<strong>Morning:</strong> warm water. Tea or coffee with less sugar, or none.",
        "<strong>Breakfast:</strong> besan chilla or vegetable poha or upma, with one bowl of curd or a glass of milk.",
        "<strong>Mid-morning:</strong> a fruit such as guava, apple or papaya, or a few soaked almonds.",
        "<strong>Lunch:</strong> two whole wheat rotis or one cup of brown rice, one cup of dal, rajma or chana, a vegetable sabzi and a salad.",
        "<strong>Evening:</strong> roasted chana, sprouts chaat, or a cup of green tea and a handful of unsalted nuts.",
        "<strong>Dinner (2 to 3 hours before sleep):</strong> one or two rotis with paneer, egg, chicken, fish or dal, plus a light sabzi."
      ]),
      h2("Oil, sugar and salt"),
      p("ICMR-NIN advises a limit on visible fat (cooking oil and ghee). The limit depends on calorie needs: about 27 g (around 5 teaspoons) for a 2000 kcal diet, and between 20 and 50 g for most people. Measure it in a spoon rather than pouring from the bottle. Use fewer fried snacks, sweets and packaged foods, which are often high in oil, sugar and salt. Read the label on pickles, namkeen and sauces. Adults generally need less than one teaspoon of salt a day, and it is easy to go above that through pickles and papad."),
      h2("Check your numbers, then decide"),
      p("Use the " + link("/tools/diet-plan-by-age/", "Diet Plan Finder by Age") + " to see an estimate of daily calories and protein for your age, height, weight and activity. Use the " + link("/tools/bmi-calculator/", "BMI calculator with Indian cut-offs") + " to see where your weight sits. These are general guides. For weight loss or gain, or if you have diabetes, BP, thyroid, heart or kidney problems, talk to a doctor or dietitian before changing your diet in a big way."),
      h2("When to see a doctor"),
      ul([
        "Weight changes without a clear reason over a few weeks.",
        "Constant tiredness, very high thirst or frequent urination.",
        "Sugar or BP readings that stay high even after diet changes."
      ]),
      p("To book a doctor consultation, see " + link("/services/online-doctor-consultation/", "online doctor consultation") + ". For a home visit in Lucknow, see " + link("/services/doctor-home-visit-lucknow/", "doctor home visit") + "."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "How many calories should an Indian adult eat a day?", a: "It depends on age, sex, height, weight and activity. Most adults who work sitting down need about 1,600 to 2,200 calories, while very active people need more. The free calculator gives an estimate, and a doctor or dietitian can set a target for weight loss or gain." },
      { q: "Is it healthy to skip dinner to lose weight?", a: "Skipping meals is not a safe way to lose weight for most people and can cause tiredness, low blood sugar and overeating later. A balanced plate at each meal and a lighter dinner is a better approach. Talk to a doctor if you have diabetes." },
      { q: "Are sprouts and dal enough protein for vegetarians?", a: "Yes, with variety. Combine dal, rajma, chana, soya, paneer and curd through the day, and add nuts and seeds in small amounts. Vegetarians who are also short of iron or vitamin B12 should discuss a blood test with a doctor." }
    ]
  },
  {
    slug: "elderly-diet-plan-at-home-60-plus-soft-food-protein",
    title: "Diet Plan for Elderly at Home (60+): Soft Food, Protein and Fluids",
    shortTitle: "Diet Plan for Elderly at Home",
    date: "2026-12-15",
    author: "Srinika Medisurge Medical Team (Guided by Dr. Piyush Saxena)",
    metaTitle: "Elderly Diet Plan at Home (60+) | Soft Food & Protein | Srinika",
    metaDescription: "Diet plan for elderly parents at home: soft protein-rich meals, fibre, fluids, calcium and swallowing safety. Free age-wise diet finder. Lucknow families.",
    readTime: "8 min read",
    category: "Elderly Care",
    excerpt: "Older adults often need more protein, not less, and they often eat less. A soft, protein-rich plan with small frequent meals and enough fluids helps keep strength and energy up.",
    relatedServices: ["doctor-home-visit-lucknow", "home-nursing-lucknow", "patient-attendant-lucknow"],
    relatedTools: ["diet-plan-by-age", "vitals-checker"],
    contentHtml: [
      lead("As people age, muscle is lost more easily and appetite can fall, so an elderly parent may eat less without anyone noticing. The aim of a home diet after 60 is to keep up protein and energy, keep food soft and easy to swallow, and keep the body well hydrated. This guide gives a simple plan. Anyone with diabetes, BP, heart or kidney disease should follow the diet chart given by their own doctor."),
      h2("Protein matters more after 60"),
      p("Older adults usually need about 1.0 to 1.2 grams of protein for each kilogram of body weight a day, which is more than younger adults need. A 65 kg parent would aim for roughly 65 to 78 grams. Protein helps keep muscle, balance and healing strong. Spread it through the day rather than having most of it at dinner."),
      p("Good soft protein choices: dal, moong dal soup, paneer, tofu, curd, eggs, and soft-cooked chicken or fish. If the person has kidney disease, do not increase protein without the nephrologist's advice."),
      h2("Make meals soft and easy to swallow"),
      ul([
        "Khichdi, dalia, upma, idli, soft poha, or soft roti dipped in dal or milk.",
        "Vegetables cooked until very soft: lauki, tori, pumpkin, spinach, carrot and beans. Mash them if chewing is hard.",
        "Soft fruit such as banana, papaya, chikoo, ripe mango or stewed apple.",
        "Avoid hard, crunchy or sticky foods such as raw carrot, nuts, popcorn, sev and very dry roti if chewing is difficult."
      ]),
      h2("Five or six small meals a day"),
      p("Small, frequent meals are easier to finish than two heavy ones. A simple pattern:"),
      ul([
        "<strong>Morning:</strong> warm water, then breakfast such as dalia or oats upma with a glass of milk or curd.",
        "<strong>Mid-morning:</strong> a soft fruit and a glass of water.",
        "<strong>Lunch:</strong> khichdi with a little ghee, soft cooked vegetables and a bowl of curd.",
        "<strong>Evening:</strong> a glass of milk, a bowl of soup or a small portion of sprouts mashed.",
        "<strong>Dinner (early, 2 to 3 hours before bed):</strong> soft roti dipped in dal, or moong dal soup with soft vegetables."
      ]),
      h2("Fluids and fibre"),
      p("Most older adults need about 1.5 to 2 litres of fluid a day, spread through the day. Dehydration is common in older people and can cause confusion, dizziness and falls. Keep a glass of water near the bed and within reach. Heart and kidney patients may need a lower limit, so follow the doctor's advice on fluid."),
      p("Fibre helps with constipation, which is common after 60. Include dal, oats, dalia, ragi, cooked vegetables and soft fruit with skin where it is easy to chew. Increase fibre slowly and with enough water, or it can cause bloating."),
      h2("Calcium and vitamin D"),
      p("Milk or curd each day helps bones. Ask the doctor whether a vitamin D or calcium supplement is needed, because a blood test can show the level. Do not start supplements on your own without advice."),
      h2("Swallowing and safety at meals"),
      ul([
        "Sit upright while eating and for about 30 minutes after meals.",
        "Eat slowly, in a calm space, with the TV off.",
        "If the person coughs, chokes or has a wet voice while eating, or food seems stuck, tell the doctor. This can be a swallowing problem and needs checking.",
        "Keep salt low if BP is high, and avoid adding salt at the table.",
        "Do not skip meals when unwell. If appetite drops for more than a few days, or weight falls without reason, call the doctor."
      ]),
      h2("Check the plan with the free tool"),
      p("Use the " + link("/tools/diet-plan-by-age/", "Diet Plan Finder by Age") + " and choose the elderly option. It gives an estimate of calories, daily protein and fluid, and a soft plate to follow. Track blood pressure and sugar readings with the " + link("/tools/vitals-checker/", "Vitals Reference Checker") + " and share them with the doctor."),
      p("For a home nurse or attendant who can help with meals, check on the patient and track weight, see " + link("/conditions/elderly-care-at-home-lucknow/", "elderly care at home in Lucknow") + ". Winter brings extra risks for older people; our guide on " + link("/blog/winter-care-elderly-lucknow-cold-chest-infection/", "winter care for elderly people") + " covers those."),
      NOTE_EN
    ].join("\n"),
    faqs: [
      { q: "My mother is eating very little. What should I do?", a: "Offer small, soft meals more often, make food she likes, and check that she is not in pain, has no mouth problems and is not taking a new medicine that lowers appetite. If intake stays low for several days or weight falls, call the doctor." },
      { q: "Can an elderly person with diabetes follow this plan?", a: "Use it as a base for soft protein and vegetables, but follow the diabetes diet chart from the doctor for carbohydrate portions, timing and sugar targets. Do not change medicines because of food changes without the doctor." },
      { q: "How much protein is too much for an older adult?", a: "For most healthy older adults, about 1.0 to 1.2 g per kg a day is a useful target. People with kidney disease should not raise protein without the nephrologist's advice." }
    ]
  }
];

module.exports = POSTS;
