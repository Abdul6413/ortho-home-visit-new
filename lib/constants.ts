import type { ImageKey } from "./images";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/areas-we-serve", label: "Areas We Serve" },
  { href: "/contact", label: "Contact" },
];

/** Extra links shown only at the bottom of the site (footer). */
export const FOOTER_LINKS = [{ href: "/faq", label: "FAQ" }];

export type Service = {
  slug: string;
  title: string;
  icon: string;
  /** Optional picture. Services without one show an icon panel instead. */
  image?: ImageKey;
  /** "ortho" = fibre cast plaster / fracture / physio. "care" = nursing and home-care staff. */
  category: "ortho" | "care";
  short: string;
  intro: string;
  covers: string[];
  consult: string[];
  seoTitle: string;
  seoDescription: string;
};

export const SERVICES: Service[] = [
  {
    "slug": "fibre-cast-plaster-at-home",
    "category": "ortho",
    "image": "fibreCastPlaster",
    "title": "Fibre Cast Plaster at Home",
    "icon": "bone",
    "short": "Lightweight blue fibre cast plaster applied at your home by our trained team.",
    "intro": "Fibre cast and plaster of Paris are the standard supports used to hold a broken bone in place while it heals. Our team brings the material to your home in Delhi NCR, so you avoid a long hospital trip while in pain. Fibre cast is light, strong and water-resistant compared with traditional plaster.",
    "covers": [
      "Application of blue fibre cast or plaster over proper padding",
      "Slab, half cast and full cast options as advised for the injury",
      "Check of fingers or toes for colour, warmth and movement",
      "Care instructions: keeping the cast dry, elevation and what to avoid",
      "Cast check, trimming and removal when the doctor advises"
    ],
    "consult": [
      "A fracture has been diagnosed and a cast is advised",
      "A hospital cast is loose, cracked or uncomfortable",
      "You need a replacement cast at home",
      "Travelling to a clinic is painful or difficult"
    ],
    "seoTitle": "Fibre Cast Plaster at Home in Delhi NCR",
    "seoDescription": "Fibre cast plaster at home in Delhi NCR. Blue fibre cast, slab and full cast applied by a trained team. Call or WhatsApp to book a home visit."
  },
  {
    "slug": "fracture-care",
    "category": "ortho",
    "image": "fractureCare",
    "title": "Fracture Care & X-ray Review",
    "icon": "bone",
    "short": "Fracture follow-up, X-ray review and cast care during recovery at home.",
    "intro": "A new or suspected fracture needs an X-ray and, in many cases, urgent hospital care. Once the injury has been assessed, our home service helps with the cast, follow-up visits and reviewing your X-rays and reports during recovery.",
    "covers": [
      "Review of fracture X-rays and reports from your hospital",
      "Check that the cast is comfortable and not too tight",
      "Guidance on elevation, movement and weight-bearing as advised",
      "Advice on when a repeat X-ray or hospital review is needed",
      "Support with walking aids and boots during recovery"
    ],
    "consult": [
      "You are recovering from a fracture and find travel difficult",
      "You want your X-rays explained",
      "You are unsure about activity during recovery",
      "Your cast feels tight, painful or damaged"
    ],
    "seoTitle": "Fracture Care & X-ray Review at Home in Delhi NCR",
    "seoDescription": "Fracture care at home in Delhi NCR: X-ray review, fibre cast plaster and follow-up visits. Request a fracture home visit by phone or WhatsApp."
  },
  {
    "slug": "hairline-non-displaced-fracture",
    "category": "ortho",
    "image": "hairline",
    "title": "Hairline & Non-displaced Fracture",
    "icon": "bone",
    "short": "Cast care for hairline cracks and fractures where the bone has stayed in line.",
    "intro": "A hairline fracture is a thin crack in a bone, and a non-displaced fracture is a break where the bone ends remain in their normal position. These usually heal well with proper support, and a fibre cast or slab is often used to keep the area still. A confirming X-ray is important.",
    "covers": [
      "Review of your X-ray or report confirming the fracture",
      "Fibre cast, slab or splint to protect the area",
      "Advice on rest, elevation and gradual return to activity",
      "Follow-up checks to see that the bone is healing in position"
    ],
    "consult": [
      "Pain and tenderness over a bone after a fall or twist",
      "An X-ray report shows a hairline or non-displaced fracture",
      "Swelling that does not settle after a minor injury",
      "A cast is needed but travelling is difficult"
    ],
    "seoTitle": "Hairline Fracture & Non-displaced Fracture Cast at Home, Delhi NCR",
    "seoDescription": "Hairline fracture and non-displaced fracture care at home in Delhi NCR. Fibre cast, slab and follow-up visits. Book by phone or WhatsApp."
  },
  {
    "slug": "linear-fracture-care",
    "category": "ortho",
    "image": "linear",
    "title": "Linear Fracture Care",
    "icon": "bone",
    "short": "Cast and follow-up care for fractures that run in a straight line along the bone.",
    "intro": "A linear fracture is a break line that runs along the length of the bone rather than across it. When the bone remains well aligned, support with a cast and regular review are the usual approach, as decided by your treating doctor.",
    "covers": [
      "Review of the X-ray and the doctor's advice",
      "Application of a suitable fibre cast",
      "Care instructions for the cast and the limb",
      "Follow-up cast checks and guidance on repeat X-rays"
    ],
    "consult": [
      "Your X-ray report mentions a linear fracture",
      "You need cast application or a cast change at home",
      "You want to understand your fracture and recovery time"
    ],
    "seoTitle": "Linear Fracture Care & Fibre Cast at Home in Delhi NCR",
    "seoDescription": "Linear fracture care at home in Delhi NCR with fibre cast and follow-up. Request a home visit by phone or WhatsApp."
  },
  {
    "slug": "slab-cast-for-swelling",
    "category": "ortho",
    "image": "slab",
    "title": "Slab Cast for Swelling",
    "icon": "bone",
    "short": "A slab cast for fresh injuries where swelling is expected, followed by a full cast later.",
    "intro": "In a fresh fracture the limb often swells over the first days. A slab (back-slab) cast supports the bone but is open, leaving room for the swelling. Once the swelling settles, it is commonly changed to a full fibre cast.",
    "covers": [
      "Application of a padded slab to support the injury",
      "Advice on elevation and signs of too much swelling",
      "A planned visit to change the slab to a full cast",
      "Guidance on when to go to hospital urgently"
    ],
    "consult": [
      "A fresh injury with marked swelling",
      "You were given a slab at hospital and need a change at home",
      "The limb is swollen and the cast feels tight"
    ],
    "seoTitle": "Slab Cast for Swelling at Home in Delhi NCR",
    "seoDescription": "Slab cast service for swollen fractures at home in Delhi NCR. Slab to full fibre cast change by a trained team. Call or WhatsApp."
  },
  {
    "slug": "soft-tissue-injury-care",
    "category": "ortho",
    "image": "softTissue",
    "title": "Soft Tissue Injury Care",
    "icon": "activity",
    "short": "Care for sprains, strains, ligament and tendon injuries with supports, splints and advice.",
    "intro": "Not every injury is a fracture. Sprains, muscle strains and ligament or tendon injuries are soft tissue injuries and often need support, rest and rehabilitation. Where needed, imaging such as an MRI may be advised by your doctor.",
    "covers": [
      "Examination of the injured joint or muscle",
      "Splint, brace, walking boot or light cast for support",
      "Advice on rest, ice, compression and elevation",
      "Guidance on when MRI or specialist review is advisable",
      "Referral to home physiotherapy for rehabilitation"
    ],
    "consult": [
      "Pain and swelling after a twist, fall or sports injury",
      "An ankle or wrist sprain that is not improving",
      "An X-ray is normal but pain continues",
      "You need support for a soft tissue injury"
    ],
    "seoTitle": "Soft Tissue Injury Care at Home in Delhi NCR",
    "seoDescription": "Soft tissue injury, sprain and ligament injury care at home in Delhi NCR with splints, boots and physiotherapy. Book a home visit."
  },
  {
    "slug": "hand-wrist-fracture-cast",
    "category": "ortho",
    "image": "handWrist",
    "title": "Hand & Wrist Fracture Cast",
    "icon": "bone",
    "short": "Cast and splint care for finger, hand and wrist fractures, including wrist (Colles) injuries.",
    "intro": "Hand and wrist fractures are common after a fall onto an outstretched hand. A well-moulded fibre cast or splint keeps the bones in position while allowing the fingers to move as advised.",
    "covers": [
      "Forearm and wrist cast or splint in blue fibre cast",
      "Thumb spica and finger splints where needed",
      "Advice on finger movement to reduce stiffness",
      "Cast checks, removal and exercises after healing"
    ],
    "consult": [
      "Pain or swelling in the wrist or hand after a fall",
      "A cast or splint has been advised for a hand fracture",
      "You need a cast change or removal at home"
    ],
    "seoTitle": "Hand & Wrist Fracture Cast at Home in Delhi NCR",
    "seoDescription": "Hand and wrist fracture fibre cast and splint at home in Delhi NCR. Call or WhatsApp to book."
  },
  {
    "slug": "elbow-arm-fracture-cast",
    "category": "ortho",
    "image": "elbowArm",
    "title": "Elbow & Arm Fracture Cast",
    "icon": "bone",
    "short": "Above-elbow and below-elbow cast and slab care for elbow, forearm and arm fractures.",
    "intro": "Elbow and arm injuries need the joint to be held still in a comfortable position. Our team applies above-elbow or below-elbow fibre casts and slabs and supports you through recovery.",
    "covers": [
      "Above-elbow and below-elbow fibre cast or slab",
      "Arm sling advice and comfortable positioning",
      "Circulation and nerve checks of the hand",
      "Follow-up visits and cast removal"
    ],
    "consult": [
      "Pain and swelling around the elbow or forearm after a fall",
      "A slab or cast is needed for an arm fracture",
      "Children or elderly patients who find travel difficult"
    ],
    "seoTitle": "Elbow & Arm Fracture Cast at Home in Delhi NCR",
    "seoDescription": "Elbow and arm fracture cast and slab at home in Delhi NCR. Blue fibre cast by a trained team. Book by phone or WhatsApp."
  },
  {
    "slug": "ankle-foot-fracture-cast",
    "category": "ortho",
    "image": "ankleFoot",
    "title": "Ankle & Foot Fracture Cast",
    "icon": "footprints",
    "short": "Below-knee fibre cast, slab and walking boot guidance for ankle and foot fractures.",
    "intro": "Ankle and foot fractures are among the most common reasons for a cast. A below-knee fibre cast or slab protects the injury, and a walking boot may be used later as advised.",
    "covers": [
      "Below-knee fibre cast or back-slab",
      "Review of ankle and foot X-rays",
      "Guidance on elevation and weight-bearing",
      "Walking boot and crutch advice",
      "Follow-up cast checks and removal"
    ],
    "consult": [
      "Ankle or foot pain and swelling after a twist or fall",
      "An X-ray shows an ankle or foot fracture",
      "A cast change is due"
    ],
    "seoTitle": "Ankle & Foot Fracture Cast at Home in Delhi NCR",
    "seoDescription": "Ankle and foot fracture cast at home in Delhi NCR. Below-knee fibre cast, slab and X-ray review. Call or WhatsApp."
  },
  {
    "slug": "knee-leg-injury-cast",
    "category": "ortho",
    "image": "kneeLeg",
    "title": "Knee & Leg Injury Cast",
    "icon": "footprints",
    "short": "Cylinder casts, knee immobilisers and leg casts for knee and leg injuries.",
    "intro": "Knee and leg injuries may need the whole leg to be held straight while healing. A cylinder cast, long leg cast or knee immobiliser is used according to the injury and the doctor's advice.",
    "covers": [
      "Cylinder cast, long leg cast or knee immobiliser",
      "Review of knee and leg X-rays or MRI reports",
      "Guidance on walking aids and positioning",
      "Follow-up checks and cast removal"
    ],
    "consult": [
      "Knee pain and swelling after a fall or twist",
      "A cylinder or long leg cast has been advised",
      "Difficulty travelling with a leg injury"
    ],
    "seoTitle": "Knee & Leg Injury Cast at Home in Delhi NCR",
    "seoDescription": "Knee and leg injury cast at home in Delhi NCR: cylinder cast, long leg cast and immobiliser. Book a home visit."
  },
  {
    "slug": "physiotherapy-at-home",
    "category": "ortho",
    "image": "physio",
    "title": "Physiotherapy at Home",
    "icon": "activity",
    "short": "Home physiotherapy for recovery after fractures, cast removal, sprains and surgery.",
    "intro": "After a cast comes off, joints are often stiff and muscles weak. A physiotherapist visits your home with a plan of exercises and mobility training to help you recover movement and strength safely.",
    "covers": [
      "Assessment of movement, strength and pain",
      "Exercises for stiffness after cast removal",
      "Walking and balance training",
      "Rehabilitation after sprains, fractures and surgery",
      "A home exercise plan for you and your family"
    ],
    "consult": [
      "A cast has just been removed and the joint feels stiff",
      "You need rehabilitation after a fracture or surgery",
      "An elderly family member needs help to regain mobility"
    ],
    "seoTitle": "Physiotherapy at Home in Delhi NCR",
    "seoDescription": "Physiotherapist at home in Delhi NCR for fracture recovery, cast removal stiffness and rehabilitation. Call or WhatsApp to book."
  },
  {
    "slug": "ortho-home-services",
    "category": "ortho",
    "image": "followup",
    "title": "Ortho Home Services",
    "icon": "home",
    "short": "Orthopedic assessment, supports and follow-up delivered at your doorstep.",
    "intro": "Our ortho home services bring bone and cast care to you in Delhi NCR. This helps patients who find travelling painful or tiring, including elderly family members and people with limited mobility.",
    "covers": [
      "Assessment of the injured area and review of existing reports",
      "Casts, slabs, splints and braces",
      "Guidance on mobility and caring for yourself at home",
      "Advice on when tests or a hospital visit are needed",
      "Support for elderly patients and their caregivers"
    ],
    "consult": [
      "Travelling to a clinic is difficult",
      "A review visit has been advised after an earlier consultation",
      "An elderly family member has limited mobility"
    ],
    "seoTitle": "Ortho Home Services in Delhi NCR",
    "seoDescription": "Ortho home services in Delhi NCR: fibre cast plaster, fracture care and physiotherapy at home. Call or WhatsApp to book."
  },
  {
    "slug": "nursing-staff-at-home",
    "category": "care",
    "title": "Nursing Staff at Home",
    "icon": "nurse",
    "short": "Trained nursing staff for injections, dressings, vitals and post-injury or post-surgery care at home.",
    "intro": "Recovering at home is easier with a trained nurse close by. Our nursing staff can visit for a single procedure or stay on a shift basis, and follow the treatment plan and prescriptions given by your doctor. Please confirm availability and shift options with us before booking.",
    "covers": [
      "Injections and IV medicines or drips as prescribed by your doctor",
      "Wound care and dressing changes",
      "Checking blood pressure, pulse, temperature, oxygen level and sugar",
      "Care after a fracture, cast or surgery, including cast and skin checks",
      "Bedridden patient care, pressure-sore prevention and positioning",
      "Guidance for family members on medicines and daily care"
    ],
    "consult": [
      "A family member has returned home after a fracture or surgery",
      "Regular injections, dressings or monitoring are needed at home",
      "An elderly or bedridden patient needs skilled nursing care",
      "You want a nurse for day or night shifts"
    ],
    "seoTitle": "Nursing Staff at Home in Delhi NCR",
    "seoDescription": "Home nursing staff in Delhi NCR for injections, dressings, patient monitoring and post-surgery or fracture care. Call or WhatsApp to book."
  },
  {
    "slug": "gda-staff-at-home",
    "category": "care",
    "title": "GDA Staff (General Duty Assistant)",
    "icon": "gda",
    "short": "Trained General Duty Assistants for bedside help, hygiene, feeding and mobility support at home.",
    "intro": "A General Duty Assistant (GDA) helps with everyday personal care for patients who cannot manage on their own, such as after a fracture, surgery, stroke or in old age. GDAs support daily activities and do not replace a nurse or doctor. Day, night and 24-hour options can be discussed, subject to availability.",
    "covers": [
      "Help with bathing, toileting, grooming and changing clothes",
      "Feeding and drinking support, including positioning while eating",
      "Safe lifting, turning, sitting up and walking with support",
      "Bed-making, hygiene and keeping the patient comfortable",
      "Reminders for medicines and recording basic observations for the family",
      "Companionship and an extra pair of hands for the caregiver"
    ],
    "consult": [
      "A patient in a cast cannot move around or look after themselves easily",
      "An elderly family member needs daily help at home",
      "Care is needed after surgery, a stroke or a long illness",
      "The family needs day or night support"
    ],
    "seoTitle": "GDA Staff (General Duty Assistant) at Home in Delhi NCR",
    "seoDescription": "General Duty Assistant (GDA) staff at home in Delhi NCR for patient care, hygiene, feeding and mobility support. Day, night and 24-hour options. Call or WhatsApp."
  },
  {
    "slug": "catheter-service-at-home",
    "category": "care",
    "title": "Catheter Service at Home",
    "icon": "catheter",
    "short": "Urinary catheter insertion, change and care at home by trained staff, as advised by your doctor.",
    "intro": "A urinary catheter is a thin tube that drains urine from the bladder. It is used after surgery, during illness, or when a patient cannot pass urine on their own. Our trained staff can place, change and look after a catheter at home, following your doctor's advice and prescription.",
    "covers": [
      "Urinary catheter (Foley) insertion and replacement as advised by the doctor",
      "Catheter bag and drainage care, and changing the bag",
      "Cleaning and hygiene care around the catheter",
      "Watching for blockage, leakage, pain, fever or blood in the urine",
      "Teaching family members how to handle the bag safely",
      "Catheter removal when your doctor says it is time"
    ],
    "consult": [
      "Your doctor has advised a catheter for use at home",
      "An existing catheter is due for a change",
      "A bedridden or post-surgery patient needs catheter care",
      "The catheter is blocked, leaking or uncomfortable"
    ],
    "seoTitle": "Catheter Service at Home in Delhi NCR",
    "seoDescription": "Urinary catheter insertion, change and care at home in Delhi NCR by trained staff. Call or WhatsApp to book a catheter home visit."
  },
  {
    "slug": "ryles-tube-service-at-home",
    "category": "care",
    "title": "Ryles Tube Service at Home",
    "icon": "ryles",
    "short": "Ryles tube (nasogastric tube) insertion, change, feeding and care at home by trained staff.",
    "intro": "A Ryles tube, also called a nasogastric (NG) tube, is a soft tube passed through the nose into the stomach. It is used to give liquid food and medicines to patients who cannot eat or swallow safely. Our trained staff can place and change the tube at home and teach your family how to feed safely, as advised by your doctor.",
    "covers": [
      "Ryles tube insertion and replacement as advised by the doctor",
      "Checking that the tube is correctly placed before feeding",
      "Guidance on tube feeding, including positioning, quantity and timing",
      "Giving medicines through the tube as prescribed",
      "Care of the nose and skin, and fixing the tube securely",
      "Spotting problems such as blockage, vomiting, coughing or a displaced tube"
    ],
    "consult": [
      "Your doctor has advised tube feeding at home",
      "A patient cannot swallow safely after a stroke, surgery or illness",
      "The tube has become blocked or is due for a change",
      "Family members need training in tube feeding"
    ],
    "seoTitle": "Ryles Tube Service at Home in Delhi NCR",
    "seoDescription": "Ryles tube (nasogastric tube) insertion, change and feeding care at home in Delhi NCR by trained staff. Call or WhatsApp to book."
  }
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const PROCESS = [
  { icon: "phone", title: "Contact Us", text: "Book on WhatsApp, call us, or fill in the request form." },
  { icon: "clipboard", title: "Share Your Requirement", text: "Tell us about the injury, your location and share any X-ray or report." },
  { icon: "calendar", title: "Schedule Home Visit", text: "We confirm a date and time that works for you, subject to availability." },
  { icon: "stethoscope", title: "Cast, Care & Follow-up", text: "Our team applies the cast or care at home and explains the next steps." },
];

export const WHY_CHOOSE = [
  { icon: "home", title: "Cast care at your home", text: "No travel, no waiting rooms. Helpful when moving with a fracture is painful." },
  { icon: "bone", title: "Fibre cast plaster specialists", text: "Our focus is fracture support: blue fibre cast plaster, slabs and splints." },
  { icon: "heart", title: "Physiotherapy after the cast", text: "Home physiotherapy to regain movement and strength after a fracture." },
  { icon: "nurse", title: "Nursing & home-care staff", text: "Nurses, GDA staff, catheter and Ryles tube care for patients recovering at home." },
  { icon: "calendar", title: "Easy booking", text: "Book a visit in one tap on WhatsApp, or call us directly." },
  { icon: "map", title: "Delhi NCR coverage", text: "Visits across selected areas of Delhi, Noida, Ghaziabad, Gurugram and Faridabad." },
  { icon: "phone", title: "Direct communication", text: "Speak to us directly to confirm details before the visit." },
];

export const AREA_DETAILS: Record<string, string> = {
  Delhi:
    "Fibre cast plaster and ortho home services across Delhi. Share your locality when you contact us so we can confirm timing.",
  Noida:
    "Fibre cast plaster at home in Noida, by sector or society, so you can avoid travelling through traffic with an injury.",
  "Greater Noida":
    "Residents of Greater Noida and nearby societies can enquire about fibre cast plaster, physiotherapy and available time slots.",
  Ghaziabad:
    "Families in Ghaziabad can request a home visit for fracture care, fibre cast plaster and physiotherapy.",
  Gurugram:
    "Patients in Gurugram (Gurgaon) can ask about fibre cast plaster and ortho home services and the best time for a visit.",
  Faridabad:
    "Fibre cast plaster at home in Faridabad can be arranged subject to location and team availability.",
};

export const FAQS = [
  {
    q: "What are fibre cast plaster home services?",
    a: "We bring fibre cast plaster, slab and splint application to your home instead of you travelling to a hospital or clinic. Our team also helps with cast checks, cast removal, X-ray review and physiotherapy.",
  },
  {
    q: "Which areas of Delhi NCR are covered?",
    a: "We offer visits across parts of Delhi, Noida, Greater Noida, Ghaziabad, Gurugram and Faridabad. Availability depends on your exact location and schedule, so please confirm by phone or WhatsApp.",
  },
  {
    q: "How can I book a home visit?",
    a: "Tap Book Home Visit to message us on WhatsApp, or call us. Tell us your area, the injury and your preferred date and time, and we will confirm the appointment.",
  },
  {
    q: "What is the difference between fibre cast and plaster?",
    a: "Plaster of Paris is the traditional cast. It is heavier and must be kept dry. Fibre cast is lighter, stronger and more water-resistant, and comes in colours such as blue. Which one is suitable depends on the injury.",
  },
  {
    q: "Do you handle hairline, non-displaced and linear fractures?",
    a: "Yes. We provide cast and follow-up care for hairline fractures, non-displaced fractures and linear fractures, based on your X-ray and your treating doctor's advice.",
  },
  {
    q: "What is a slab cast and when is it used?",
    a: "A slab is an open, padded cast used for fresh injuries where swelling is expected. It leaves room for the swelling and is commonly changed to a full fibre cast after the swelling settles.",
  },
  {
    q: "Do you provide physiotherapy at home?",
    a: "Yes. Home physiotherapy can help with stiffness after cast removal, weakness, and rehabilitation after fractures, sprains and surgery.",
  },
  {
    q: "Do you provide nursing staff, GDA staff, catheter and Ryles tube services at home?",
    a: "Yes. Trained nursing staff and General Duty Assistants (GDA) can be arranged for day, night or 24-hour care, and our team can place, change and care for a urinary catheter or a Ryles (nasogastric) tube at home, as advised by your doctor. Availability depends on your location, so please confirm by phone or WhatsApp.",
  },
  {
    q: "Is a home visit suitable for emergencies?",
    a: "No. Severe injuries, a bone sticking out, heavy bleeding, chest pain, or loss of movement or feeling need urgent care. Go to the nearest hospital emergency department or call 112.",
  },
  {
    q: "How much does a home visit cost?",
    a: "Fees depend on the location and the type of cast or service. Please ask when you contact us and the charges will be shared before the visit is confirmed.",
  },
];

export const TIME_SLOTS = ["Morning (9 am – 12 pm)", "Afternoon (12 pm – 4 pm)", "Evening (4 pm – 8 pm)", "Flexible"];

export const MEDICAL_DISCLAIMER =
  "The information on this website is for general awareness and does not replace professional medical advice, diagnosis or treatment. Always consult a qualified doctor about your health. In an emergency, go to the nearest hospital or call 112.";

export const LAST_UPDATED = "10 October 2026";
