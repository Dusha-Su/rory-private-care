const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`;

/** Set `photo` to an image path when Rory’s portrait file is ready. The frame does not move. */
export const rory = {
  name: "Rory",
  photo: "",
  phoneDisplay: "(210) 792-5560",
  phoneHref: "tel:+12107925560",
  email: "HomeHealth@gmail.com",
  emailHref: "mailto:HomeHealth@gmail.com",
  area: "North side of San Antonio, Helotes, and Boerne",
  updated: "12 December 2026",
};

export type Photo = {
  src: string;
  alt: string;
  credit: string;
  position?: string;
};

export const photos = {
  hero: {
    src: asset("images/hero.jpg"),
    alt: "An older man seated in a sunlit living room, looking toward the camera.",
    credit: "Andrea Piacquadio",
    position: "72% 40%",
  },
  home: {
    src: asset("images/home.jpg"),
    alt: "An older man in a brown sweater sitting beside a bright window.",
    credit: "Yaroslav Shuraev",
    position: "42% 8%",
  },
  out: {
    src: asset("images/out.jpg"),
    alt: "An older man walking a sunlit path through trees.",
    credit: "Mathias Reding",
    position: "center 40%",
  },
  bed: {
    src: asset("images/bed.jpg"),
    alt: "A made bed in a quiet bedroom, with daylight at the window.",
    credit: "Curtis Adams",
    position: "70% center",
  },
  walk: {
    src: asset("images/walk.jpg"),
    alt: "An older man with a cane walking along a park path.",
    credit: "Muhammed Hanefi",
    position: "center 40%",
  },
  meal: {
    src: asset("images/meal.jpg"),
    alt: "A breakfast table in daylight, with fruit, bread, and coffee.",
    credit: "Kate Filatova",
    position: "center 45%",
  },
  company: {
    src: asset("images/company.jpg"),
    alt: "An older man on a sofa, in conversation with someone in the room.",
    credit: "SHVETS production",
    position: "28% 40%",
  },
  afternoon: {
    src: asset("images/afternoon.jpg"),
    alt: "An older woman reading a book beside a window.",
    credit: "Ron Lach",
    position: "center 30%",
  },
  night: {
    src: asset("images/night.jpg"),
    alt: "A lived-in living room in the evening, with a lamp lit beside the sofa.",
    credit: "Sami Abdullah",
    position: "center center",
  },
  area: {
    src: asset("images/area.jpg"),
    alt: "Oak-covered hills under a clear sky in Texas.",
    credit: "Eddie O.",
    position: "center 60%",
  },
} satisfies Record<string, Photo>;

export const credits = [
  "Andrea Piacquadio",
  "Yaroslav Shuraev",
  "Mathias Reding",
  "Curtis Adams",
  "Muhammed Hanefi",
  "Kate Filatova",
  "SHVETS production",
  "Ron Lach",
  "Sami Abdullah",
  "Eddie O.",
];

export const chapters = [
  {
    title: "Personal care",
    photo: photos.bed,
    body: "He is the person in the room for a bath, a shower, or a bed bath. Hair, a shave, skin, teeth, and dentures. Dressing. Toileting, briefs, and emptying a catheter bag or an ostomy bag. He files nails. He does not cut nails for someone with diabetes.",
  },
  {
    title: "Mobility",
    photo: photos.walk,
    body: "Walking, with a cane or a walker or without one. Transfers from the bed to a chair, a wheelchair, the toilet, or the car. Repositioning in bed so skin stays intact. Range-of-motion exercises. He keeps the floor clear.",
  },
  {
    title: "Meals",
    photo: photos.meal,
    body: "He plans the meals and he cooks them. He helps with eating, pushes fluids, and writes down what your parent eats and drinks. He does the grocery run.",
  },
  {
    title: "Watching health",
    photo: photos.home,
    body: "He checks blood pressure, pulse, temperature, and breathing rate. He watches skin, mood, appetite, and behavior, and he tells the family, or your parent’s doctor or nurse, when something changes. Medication is a reminder only: the time, or a box that is already filled, handed to someone who is alert. He does not give medications. He does not set up a pill organizer.",
  },
  {
    title: "The house",
    photo: { ...photos.bed, position: "15% center" },
    body: "Dishes, tidying, trash, laundry, and clean sheets. He keeps the room in an order your parent can live in.",
  },
  {
    title: "Company",
    photo: photos.company,
    body: "Talk, a game, a puzzle, a book. He goes along to appointments, errands, and outings. He can stay in the house so you can leave it.",
  },
];

export const story = [
  "Barbara, who we all called Gigi, was my grandmother. I lived with her from the end of middle school on, and she was there for me through some of my toughest times.",
  "Gigi was one of the strongest people I have ever known. After losing her husband, she carried that heartbreak for years, but she kept going, giving our family more memories and wisdom whenever we needed it. She had an unconditional, motherly love for all her children, grandbabies, and great grandbabies. She was forgiving, understanding, and loved us more than we could imagine.",
  "I cared for her at home for several years, including at the end of her life.",
];

export const credentials = [
  {
    label: "Texas CNA",
    detail:
      "Nurse aide training through a state-approved program: at least 100 hours, 60 in the classroom and 40 in clinical care.",
  },
  {
    label: "CPR",
    detail: "American Heart Association.",
  },
  {
    label: "Registry",
    detail:
      "He keeps his Texas Nurse Aide Registry status active with PRN shifts at a licensed facility. You can look him up on the Texas HHSC Nurse Aide Registry.",
  },
  {
    label: "Training",
    detail:
      "An HHSC infection-control and PPE course every year. Twenty-four hours of in-service every two years, including geriatrics and dementia care. Immunizations and health screenings are current.",
  },
  {
    label: "Five years",
    detail:
      "Nursing homes and rehabilitation, including more than a year on a memory-care unit.",
  },
  {
    label: "School",
    detail:
      "High school diploma. Enrolled at ECPI University, bachelor’s degree in nursing in progress: Anatomy and Physiology I and II, Concepts of Nursing I, English Composition, College Algebra, and Psychology.",
  },
];

export const registryUrl =
  "https://www.hhs.texas.gov/business/licensing-credentialing-regulation/long-term-care-credentialing/nurse-aide-registry";

export type FaqItem = {
  q: string;
  a: string;
  href?: string;
  hrefLabel?: string;
};

export const faq: FaqItem[] = [
  {
    q: "Does he care for someone with dementia?",
    a: "Yes. He worked on a memory-care unit for over a year.",
  },
  {
    q: "What hours does he work?",
    a: "Full-time or part-time. Days, nights, and weekends.",
  },
  {
    q: "Is there a minimum visit?",
    a: "Three hours.",
  },
  {
    q: "How soon can he start?",
    a: "Usually within three days of the consultation, depending on his schedule.",
  },
  {
    q: "What does it cost?",
    a: "From $35 an hour, depending on the care and the schedule. The consultation and the quote are free.",
  },
  {
    q: "Can he bring supplies?",
    a: "He prefers to. He knows what a case needs and which products hold up, and he will follow a preference you or your parent already have. If he thinks a different product is better, he will say why. Supplies, food, and drinks are billed apart from the hourly rate, inside a cap you agree before he starts.",
  },
  {
    q: "How do you pay him?",
    a: "Cash, Zelle, debit, or check.",
  },
  {
    q: "Does Medicare pay for this?",
    a: "Usually no, when you hire him directly. Medicare pays for home health from a certified agency under a doctor’s plan, not for a caregiver the family hires.",
    href: "/how-care-works#pay",
    hrefLabel: "How payment works",
  },
  {
    q: "What about long-term care insurance?",
    a: "Sometimes, depending on the policy. Many policies reimburse you after care and expect an agency. A cash policy can be more flexible. There is often a waiting period first.",
    href: "/how-care-works#pay",
    hrefLabel: "Payment details",
  },
  {
    q: "What about Texas Medicaid, an HSA, or an FSA?",
    a: "Some Texas Medicaid programs let an eligible person hire an attendant through a financial management agency, with program rules. HSA or FSA funds are sometimes used, depending on the plan. He does not bill Medicare.",
    href: "/how-care-works#pay",
    hrefLabel: "Payment details",
  },
  {
    q: "Where does he work?",
    a: "The north side of San Antonio, Helotes, and Boerne. Call if you are farther. He wants to be close enough to come when the night goes wrong.",
  },
  {
    q: "How does a call go?",
    a: "You talk to him first, before he meets your parent. He will say so if he is the wrong person. If it fits, you meet, you sign a written agreement, and care usually starts within three days.",
  },
  {
    q: "Is he certified?",
    a: "Yes. He is a Texas certified nursing assistant, with more than five years in nursing homes, rehabilitation, and memory care, and a current CPR card.",
    href: registryUrl,
    hrefLabel: "Texas Nurse Aide Registry",
  },
  {
    q: "Will he drive?",
    a: "He rides in your car or a ride service. He drives your car only when your Texas policy lists him as a driver. He does not bring a vehicle.",
    href: "/how-care-works#driving",
    hrefLabel: "Driving terms",
  },
  {
    q: "What if he is sick?",
    a: "He tells you as early as he can, so the family can arrange someone else for that day.",
  },
];

export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "a"; href: string; label: string };

export type ScopeSection = {
  id: string;
  title: string;
  blocks: Block[];
};

export const scopeSections: ScopeSection[] = [
  {
    id: "hire",
    title: "You hire him",
    blocks: [
      {
        type: "p",
        text: "Rory works alone. When you hire him, you hire him and you pay him. He does not send another caregiver. He is not a licensed home health agency, a hospice, or a personal assistance services agency.",
      },
      {
        type: "p",
        text: "In Texas, a business that dispatches caregivers into homes can need a Home and Community Support Services Agency license from Texas Health and Human Services. A person hired and paid directly by a client or the family is a different arrangement. He works under the exemption in Texas Health and Safety Code § 142.003(a)(13).",
      },
      {
        type: "a",
        href: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.142.htm",
        label: "Texas Health and Safety Code Chapter 142",
      },
    ],
  },
  {
    id: "registry",
    title: "Certification",
    blocks: [
      {
        type: "p",
        text: "He keeps an active listing on the Texas Nurse Aide Registry by picking up shifts at a licensed facility, so the certification does not lapse. Each year he completes an HHSC infection-control and PPE course. Every two years he completes 24 hours of in-service, including geriatrics and dementia care.",
      },
      {
        type: "p",
        text: "HHSC has set a tentative date of 16 January 2027 for fingerprint background checks at nurse aide renewal. He will complete that check with his next renewal.",
      },
      {
        type: "a",
        href: registryUrl,
        label: "Look him up on the Texas HHSC Nurse Aide Registry",
      },
      {
        type: "a",
        href: "https://www.hhs.texas.gov/sites/default/files/documents/pl2026-19.pdf",
        label: "HHSC Provider Letter PL 2026-19, fingerprint checks",
      },
      {
        type: "a",
        href: "https://www.law.cornell.edu/regulations/texas/26-Tex-Admin-Code-SS-556.9",
        label: "26 Texas Administrative Code § 556.9, training",
      },
    ],
  },
  {
    id: "scope",
    title: "What the work includes",
    blocks: [
      {
        type: "p",
        text: "There is no registered nurse supervising him in the house, so the work stays inside a nursing assistant’s role: daily personal care and the tasks that keep a household going. Bathing, dressing, toileting, transfers, walking, meals, light housekeeping, and company.",
      },
      {
        type: "p",
        text: "He does not do wound care, tube feedings, catheter insertion, injections, or clinical assessments. He does not give medications, and he does not set up pill organizers. A reminder is the time, or a box already filled, handed to someone who is alert.",
      },
      {
        type: "p",
        text: "When your parent has a doctor, a nurse, or a hospice team, he will work beside them.",
      },
    ],
  },
  {
    id: "agreement",
    title: "A written agreement first",
    blocks: [
      {
        type: "p",
        text: "Before the first shift, you and he review and sign a private-care agreement. You can ask for changes before you sign. The agreement names:",
      },
      {
        type: "ul",
        items: [
          "The tasks he will do, and the tasks he will not do",
          "The schedule, the hours, and the three-hour minimum",
          "The hourly rate and how you pay",
          "Supplies and food, billed separately, inside a cap you set",
          "How cancellation and schedule changes work",
          "Emergency contacts, and what he does in an emergency",
          "Driving terms, if he will drive your car",
        ],
      },
    ],
  },
  {
    id: "pay",
    title: "Paying for care",
    blocks: [
      {
        type: "p",
        text: "The rate starts at $35 an hour. He takes cash, Zelle, debit, and check. The consultation is free.",
      },
      {
        type: "p",
        text: "Medicare usually does not pay when a family hires him directly. Medicare pays for home health delivered by a Medicare-certified agency under a doctor’s plan of care. Even through an agency, aide care is covered only part of the time, only if the person is homebound, and only alongside skilled care or therapy. It does not cover personal care by itself, around-the-clock care, or routine daily help alone.",
      },
      {
        type: "a",
        href: "https://www.medicare.gov/coverage/home-health-services",
        label: "Medicare home health coverage",
      },
      {
        type: "p",
        text: "Long-term care insurance sometimes pays, once a doctor certifies the policy’s trigger, often help with at least two daily activities or a cognitive impairment. Many policies reimburse the policyholder and require an agency or a specific credential. Some cash policies pay a set amount to the policyholder, usually after a waiting period.",
      },
      {
        type: "p",
        text: "Texas Medicaid programs that offer Consumer Directed Services can allow an eligible person to hire and direct an attendant through a financial management services agency, subject to program rules and to background and relationship limits. Depending on the plan, families sometimes use HSA or FSA funds, or veteran benefits.",
      },
    ],
  },
  {
    id: "taxes",
    title: "Taxes",
    blocks: [
      {
        type: "p",
        text: "A private caregiver may be a household employee or an independent contractor. It depends on who sets the hours, who directs the work, and who supplies the materials. Families who pay a caregiver directly can have tax duties. This page is not tax advice.",
      },
      {
        type: "a",
        href: "https://www.irs.gov/publications/p926",
        label: "IRS Publication 926, Household Employer’s Tax Guide",
      },
    ],
  },
  {
    id: "driving",
    title: "Driving",
    blocks: [
      {
        type: "p",
        text: "He does not provide a car for appointments. He will ride in your car or in a ride service.",
      },
      {
        type: "p",
        text: "In Texas the vehicle owner’s auto insurance is primary. He drives your car only if the policy is active, he has seen the insurance card and the declarations page, and the insurer has added him as a listed driver, with that confirmation in writing.",
      },
      {
        type: "p",
        text: "You remain responsible for maintenance, registration, inspection, and the insurance deductible, unless an accident is caused by his gross negligence or a traffic violation. Those terms go in the service agreement.",
      },
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    blocks: [
      {
        type: "ul",
        items: [
          "To be treated with dignity, respect, and kindness",
          "To have privacy and personal information kept in confidence",
          "To take part in decisions about the day",
          "To know the rate and the policies before care begins",
          "To refuse any task, or to end services as the agreement describes",
          "To raise a concern without being treated differently for it",
        ],
      },
      {
        type: "p",
        text: "If something is wrong, tell him directly. He will listen and work with you on it. Call (210) 792-5560 or email HomeHealth@gmail.com.",
      },
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    blocks: [
      {
        type: "p",
        text: "What you tell him, including health details, stays with him. He shares it with people you approve, such as family or your parent’s clinicians, or when the law requires it.",
      },
      {
        type: "p",
        text: "He does not take photos of clients or of their homes, and he does not share them.",
      },
      {
        type: "p",
        text: "He keeps dated notes for each shift: the care done, food and fluid intake and output, mood and mobility, and any fall, skin change, or unusual event.",
      },
      {
        type: "p",
        text: "This site has no form. A call or an email is used to answer you. It is not sold and it is not passed on.",
      },
    ],
  },
  {
    id: "safety",
    title: "Emergencies",
    blocks: [
      {
        type: "p",
        text: "In an emergency he calls 911 first, then the family and the contacts named in the agreement.",
      },
      {
        type: "p",
        text: "Texas law requires any person who suspects abuse, neglect, or financial exploitation of an older adult, or of an adult with a disability, to report it at once to the Texas Department of Family and Protective Services, Adult Protective Services.",
      },
      {
        type: "a",
        href: "tel:18002525400",
        label: "Texas Abuse Hotline, 1-800-252-5400",
      },
      {
        type: "a",
        href: "https://www.txabusehotline.org/",
        label: "txabusehotline.org",
      },
    ],
  },
];

export const sources = [
  {
    href: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.142.htm",
    label: "Texas Health and Safety Code Chapter 142",
  },
  {
    href: registryUrl,
    label: "Texas HHSC Nurse Aide Registry",
  },
  {
    href: "https://www.hhs.texas.gov/sites/default/files/documents/pl2026-19.pdf",
    label: "HHSC Provider Letter PL 2026-19",
  },
  {
    href: "https://www.law.cornell.edu/regulations/texas/26-Tex-Admin-Code-SS-556.9",
    label: "26 Texas Administrative Code § 556.9",
  },
  {
    href: "https://www.irs.gov/publications/p926",
    label: "IRS Publication 926",
  },
];
