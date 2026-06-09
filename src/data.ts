// All content + asset mapping, extracted verbatim from akhilkrishnan.me

const img = (f: string) => `/img/${f}`;

export const profile = {
  name: "Akhil Krishnan",
  emailDisplay: "akhil.pazhore[at]gmail[dot]com",
  email: "akhil.pazhore@gmail.com",
  resumeUrl:
    "https://www.dropbox.com/scl/fi/powu6hy2x49n07nnr7nx7/Akhil_Krishnan_Resume.pdf?rlkey=h3fadbcozxhy74vjfsi2v6kf5&st=xx62yfn9&dl=0",
  linkedin: "https://www.linkedin.com/in/akhilllkrishnan/",
  twitter: "https://x.com/akhilllkrishnan",
};

export const navLinks = [
  { label: "Works", href: "#works" },
  { label: "About", href: "#about" },
  { label: "Blogs", href: "/blogs" },
];

export const hero = {
  title: "Design Builder, 11 years deep - now shipping what I design.",
  subtitle:
    "I build design systems, shape core product experiences, and use AI-first workflows to go from concept to production. Currently at Hevo Data.",
  scribbleLeft: img("9i1TNaUwsBSA0qcH2soEg5isM18.webp"), // "Hey, there! I am a Design Builder"
  scribbleRight: img("2c03npokXLkG8ienG52xdalO8.webp"), // "Recently built Clazar design system from the ground up"
};

export const worksScribble = img("CjswT3wr0taQjV7U8u9NHekbHoA.webp"); // "those can be shared publicly"

// Featured case study (large, with thumbnail strip)
export const featuredWork = {
  category: "B2B,SaaS,CSOps",
  title: "MessagePlus: Designing an AI-powered support platform",
  href: "https://www.akhilkrishnan.me/messageplusio",
  cover: img("messageplus-cover.mp4"),
  thumbs: [
    img("OZf8OdLrjOAbmg0g2QZOZtjQUXs.webp"),
    img("ntSzJQ56XuGICbl3acePdpnI.webp"),
    img("xkv3zCYpPSlXsGvw4GPiqZEI.webp"),
  ],
};

// Two-up case studies
export const works = [
  {
    category: "Government,Social Impact",
    title: "Rescue: A Resources Management and Mobilisation",
    href: "https://www.akhilkrishnan.me/rescue",
    image: img("vCtgDlGICGrUTpfkd67V8n81M8.webp"),
  },
  {
    category: "B2B,SaaS,Cloud",
    title: "CloudProud: Streamline, Unify, Revolutionize Data",
    href: "https://www.akhilkrishnan.me/cloudproud",
    image: img("7JwLuJEvopPaIkIQulYcNoBRgrs.webp"),
  },
];

export const worksNote =
  "Additional and more complex work is available and can be shared on request.";

// Featured tools / products
export const tools = [
  {
    eyebrow: "zephr.work",
    title: "I built UI library for AI teams who care about craft",
    body: "A UI framework I built from scratch, so early-stage teams who vibe code, can ship aesthetically polished product UI without the overhead of a full design system.",
    cta: "Read Case Study",
    href: "https://zephr.work/",
    visual: img("HXZIuviGFvoLv6VWH6j703Wvs.webp"),
  },
  {
    eyebrow: "Extensions / Plugins",
    title: "I built design token toolkit - Browser extensions & Figma plugins",
    body: "A set of tools built with Claude Code that bridge any live website and your design or dev workflow. Point them at any URL to extract colors, typography, and design language - exported as token files or Figma Variables, ready to drop into your next project.",
    cta: "Read Case Study",
    href: "https://chromewebstore.google.com/detail/design-system-extractor/nnjekphemngphnhkacefcnobblojapgc?authuser=0&hl=en",
    visual: img("CRvmrknRg8y8ypgk1fDmb7MkpM4.webp"),
  },
  {
    eyebrow: "Decode File",
    title: "Helping people understand what they're signing",
    body: "Insurance policies, offer letters, NDAs. Most people sign these without fully understanding what's in them. Decode File breaks down complex documents clause-by-clause, highlights risks, and surfaces the questions worth asking before you sign.",
    bodyExtra:
      "Built the product end-to-end: problem framing, UX, visual design, and development using Claude & Codex.",
    cta: "Read Case Study",
    href: "https://decodefile.com/",
    visual: img("H7VzHrZDIZ2Z7Z0RXFgG8ArMhoI.webp"),
  },
];

export const logosHeading = "From Early-Stage to Enterprise";

export const logos = [
  {
    name: "Clazar",
    href: "https://clazar.io/",
    image: img("Q0H1IYbed1tsQu9j6bCUWMy530.webp"),
    caption:
      "CLAZAR — BUILT THE DESIGN SYSTEM FROM THE GROUND UP AND CREATED AN ENTITY FRAMEWORK THAT CUT DESIGN-TO-DEV TIME FOR NEW FEATURES. SHIPPED ACROSS CLOUD MARKETPLACE TOOLS.",
  },
  {
    name: "Simbian",
    href: "https://simbian.ai/",
    image: img("kwPYTU3DhAcbdCiIlSU4pALYM.webp"),
    caption:
      "SIMBIAN.AI — DESIGNED CORE PRODUCT EXPERIENCES FOR AN AI-NATIVE CYBERSECURITY PLATFORM.",
  },
  {
    name: "Hevo Data",
    href: "https://hevodata.com/",
    image: img("H8c8MnP7cqoDbDmXkQ4CN8PXnwA.webp"),
    caption:
      "HEVO DATA — LED AN 8-MEMBER DESIGN TEAM. BUILT THE DESIGN SYSTEM AND FIGMA VARIABLES END-TO-END. CREATED CLAUDE-POWERED SKILLS TO MAINTAIN DESIGN CONSISTENCY AT SPEED.",
  },
  {
    name: "MessagePlus",
    href: "https://messageplus.io/",
    image: img("cIhUMCifCBotIKgnPNqDwOfbGLk.webp"),
    caption:
      "MESSAGEPLUS — DESIGNED THE PRODUCT EXPERIENCE FROM SCRATCH. DELIVERED THE PRODUCT, WEBSITE, AND PITCH DECKS ACROSS MULTIPLE PROJECT CYCLES.",
  },
  {
    name: "CloudProud",
    href: "https://cloudproud.nl/",
    image: img("FmdjzGr8wRvVySAT7IZ95f3yHE0.webp"),
    caption:
      "CLOUDPROUD — DESIGNED THE INTERFACE FOR A CLOUD INFRASTRUCTURE PLATFORM FOCUSED ON DATA UNIFICATION AND DIGITAL TRANSFORMATION.",
  },
];

export const about = {
  label: "A little about me",
  heading: "From zero-to-one builds to scaling enterprise products.",
  paragraphs: [
    "I've spent 11 years building product foundations - design systems, component libraries, and core experiences that teams ship on top of. I've shaped the design language for Hevo, Clazar, Simbian.AI, and MessagePlus, some from scratch, some to help them scale.",
    "I work AI-first. Most of my projects start in Claude, not Figma. I use Claude Code to build and maintain design systems, prototype working UIs, and run UX research workflows. Figma comes in when precision matters — variables, components, visual refinement. The result: fewer handoffs, faster iteration, and design that's closer to production from day one.",
  ],
  stats: [
    {
      value: "11 Years",
      desc: "Designing and shipping products across B2B SaaS, AI, cybersecurity, and data infrastructure.",
    },
    {
      value: "5+ Companies",
      desc: "From early-stage startups to enterprise platforms. Led an 8-member design team at Hevo.",
    },
  ],
  photo: img("iN2u2Zes5U71FWdvOiHH4Y8Q8as.webp"),
};

export const testimonialsHeading = "People love working with me!";

export const testimonials = [
  {
    name: "Benoit Dureisseix",
    flag: "🇫🇷",
    role: "Founder & CEO",
    company: "@ Message+",
    photo: img("bQWPBzl45GvVIyl5KjcacD9A9hc.webp"),
    quote:
      "Akhil worked closely with us at MessagePlus across multiple projects — from designing the core product experience from scratch to helping with our website and marketing materials like pitch decks. He’s thoughtful, fast, and always focused on making things clearer and easier for users. What stood out the most was how easy it was to work with him — no fluff, just solid design thinking and reliable execution. He asks the right questions, understands the business context quickly, and brings clarity to ambiguous problems. Whether it was a tight deadline or a last-minute iteration, we could always count on Akhil to deliver without compromising on quality.",
  },
  {
    name: "Jonathan Todd",
    flag: "🇺🇸",
    role: "Principal Engineer",
    company: "@ Dropzone AI",
    photo: img("brzBGBtsPqfHES0ur7PnqC6K8.webp"),
    quote:
      "As someone who spent a decade as a graphic designer, I truly understand the pursuit of perfection in every deliverable. That's why I can confidently say that Akhil is one of the best UX designers I've ever had the pleasure of working with. Akhil is not only incredibly talented but also a fantastic colleague - prompt, professional, and loyal. If you're looking to enhance your front-end design team with a fully remote designer, Akhil should be your top choice. His dedication and expertise make him an invaluable asset to any project.",
  },
  {
    name: "Sarath S Pillai",
    flag: "🇳🇱",
    role: "Tech Lead",
    company: "@ WellSync",
    photo: img("JanF1KBMX8OIShobhMFu8DWnSXE.webp"),
    quote:
      "I had the pleasure of working with Akhil on the UX design for our Message+ product, and the collaboration was exceptional. Akhil went above and beyond to understand our needs and goals, delivering user-centric designs that perfectly aligned with our vision. He seamlessly integrated into our workflow, making communication and decision-making effortless. Akhil's professionalism, approachability, and dedication to excellence ensured a smooth and stress-free process. I highly recommend Akhil for expert UX design services. His collaborative nature and commitment to outstanding results make him an invaluable partner in bringing your product vision to life.",
  },
];

export const contact = {
  line1: "Thanks for stopping by, it means a lot for me!  If you feel like connect with me",
  line2pre: "Drop me an email at",
  line3: "I’d love to chat about design, trends, or pain points",
  bg: img("8Ta0EZ0xkJHJjIVl6QCXtRdQ7BE.webp"),
};

export const footer = {
  text: "2026 - Akhil Krishnan",
  framerIcon: img("tBistF30iVVAfgMSLYZmE0oxGM.webp"),
  claudeIcon: img("cu4MfUe9qRDMpZkhNA7m7eIhaM.webp"),
};
