export const siteConfig = {
  name: "Armaghan Hasan",
  role: "Designer",
  city: "Delhi",
  timezone: "Asia/Kolkata",
  email: "armaghanhasan2005@gmail.com",
  emailHref: "mailto:armaghanhasan2005@gmail.com",
  phone: "+91 96433 48550",
  phoneHref: "tel:+919643348550",
  resume: {
    url: "https://drive.google.com/file/d/1_lH_64xfrT-wIpN7LwkBp0jWfCnqe6zV/view?usp=sharing",
  },
  social: {
    instagram: {
      label: "@ar.ma.ghan",
      href: "https://instagram.com/ar.ma.ghan",
    },
    linkedin: {
      label: "@armaghan-hasan",
      href: "https://www.linkedin.com/in/armaghan-hasan-1745a7281/",
    },
  },
  avatar: "/about-photo.webp",
  logoWhite: "/logo-white.png",
  logoBlack: "/logo-black.png",
  faviconLightUi: "/favicon-light-ui.png",
  faviconDarkUi: "/favicon-dark-ui.png",
};

export type ProjectSlug =
  | "furugiya"
  | "reflect"
  | "cridget"
  | "mesut"
  | "ergoflow-station";

export interface Project {
  slug: ProjectSlug;
  title: string;
  category: string;
  role: string;
  year: string;
  description: string;
  thumbnail: string;
  thumbnailPosition?: string;
  images: string[];
  challenge: string;
  objective: string;
  results: string;
  additionalInsights?: { label: string; value: string }[];
  prototype?: {
    label: string;
    url: string;
  };
  video?: {
    src: string;
    poster?: string;
  };
  prev?: ProjectSlug;
  next?: ProjectSlug;
}

export const projects: Project[] = [
  {
    slug: "furugiya",
    title: "Furugiya",
    category: "App Design",
    role: "Interaction Designer",
    year: "2024",
    prototype: {
      label: "View prototype",
      url: "https://www.figma.com/proto/b4d3ww6n7UUygmV6BFyFgj/Untitled?node-id=41-54&p=f&t=rh8w5Gb8bvlJatTl-1&scaling=scale-down&content-scaling=fixed&page-id=41%3A49&starting-point-node-id=41%3A54",
    },
    description:
      "FURUGIYA is a platform for people to sell and thrift branded clothing, bags, shoes, and accessories — bringing the thrifting experience to the palm of your hands. Thrifting goes hand in hand with a sustainable lifestyle: with millions of tons of clothing discarded each year, fast fashion and overconsumption drive landfill waste, carbon emissions, and resource depletion. Thrifting promotes sustainability by diverting clothing from landfills for reuse through donating unwanted pieces and purchasing pre-owned fashion instead of buying new.",
    thumbnail: "/projects/furugiya/02-home-deal-of-the-day.jpg",
    images: [
      "/projects/furugiya/01-welcome-home.jpg",
      "/projects/furugiya/04-product-detail.jpg",
      "/projects/furugiya/05-home-browse.jpg",
      "/projects/furugiya/02-home-deal-of-the-day.jpg",
      "/projects/furugiya/03-product-grid.jpg",
      "/projects/furugiya/07-bidding-messages.jpg",
      "/projects/furugiya/06-categories-messages.jpg",
    ],
    challenge:
      "Create a digital thrifting platform that makes buying and selling pre-owned luxury clothing more accessible, trustworthy, and convenient. The experience needed to address concerns around authenticity, quality, brand selection, and the overall difficulty of finding desirable second-hand fashion.",
    objective:
      "Design a platform that brings the thrifting experience directly to users while promoting sustainable fashion and giving consumers access to authenticated luxury menswear and womenswear. Product lines span menswear, womenswear, bags, shoes, and accessories — with bidding, discovery, and seller messaging built into a cohesive mobile experience.",
    results:
      "Developed the concept and visual direction for FURUGIYA, including its branding, colour palette, typography, product categories, and overall digital experience. User research and survey insights from the target consumer base were used to shape the proposed solution around how people thrift today and how they would like that experience to feel.",
    additionalInsights: [
      {
        label: "Product Lines",
        value:
          "Menswear offers authentic branded luxury pieces for an exclusive consumer base. Womenswear features only luxury brands — fully authenticated, in the best condition, and drawn from a curated set of labels across clothing, bags, shoes, and accessories.",
      },
      {
        label: "Research",
        value:
          "Future consumers helped surface crucial insights into how their thrifting experience has been — and how they would like it to be. Survey data informed the product proposition, from browsing and bidding flows to categories, filters, and post-purchase messaging.",
      },
    ],
    next: "reflect",
  },
  {
    slug: "reflect",
    title: "Reflect",
    category: "UX/UI Design",
    role: "UX Designer",
    year: "2025",
    prototype: {
      label: "View prototype",
      url: "https://www.figma.com/proto/0GSkAqYTV9gu2SgEFb5uyw/Untitled?node-id=1-3&starting-point-node-id=1%3A3&t=6ozW1YCzhUn3ZhWO-1",
    },
    description:
      "Reflect is an emotionally-aware expense tracking app that helps people understand why they spend — not just how much. Traditional trackers focus on money, categories, and budgets, but ignore emotional spending, stress purchases, impulsive behaviour, and social pressure. Reflect connects expenses with moods, triggers, and post-purchase feelings to encourage more mindful financial decisions without guilt.",
    thumbnail:
      "https://framerusercontent.com/images/J2gg8U1BxqdNGCO4SHm2XP4HifE.png?width=803&height=601",
    images: [
      "/projects/reflect/01-onboarding.png",
      "/projects/reflect/05-money-personality.jpg",
      "/projects/reflect/06-reflection-insights.jpg",
      "/projects/reflect/03-emotion-tagging.png",
      "/projects/reflect/02-hand-dashboard.png",
      "/projects/reflect/04-journal.png",
    ],
    challenge:
      "Traditional expense trackers only track money, categories, and budgets while ignoring the emotional reasons behind spending. This makes it difficult for users to recognise impulsive behaviour, emotional triggers, and patterns that influence their financial decisions.",
    objective:
      "Design a financial experience that helps users understand why they spend, identify emotional triggers, and reflect on post-purchase feelings. The goal was to combine expense tracking with mood tracking, reflection journaling, spending insights, and a money personality — all in a simple, emotionally engaging mobile experience.",
    results:
      "Designed Reflect as a dark-mode, Gen Z–focused app with neon accents, rounded UI, and playful visual language. The experience includes onboarding, emotional tagging, reflection journaling, spending insights, money personality, and gamification — helping users build awareness and healthier habits through psychological insight rather than guilt.",
    additionalInsights: [
      {
        label: "Research",
        value:
          "Users often realise emotional spending only after purchasing. Stress and boredom emerged as the biggest triggers, while users wanted awareness — not financial guilt. Current finance apps also felt too corporate and robotic for the audience Reflect was designed for.",
      },
      {
        label: "Target Audience",
        value:
          "Students managing budgets, young professionals, impulsive spenders, people reducing financial stress, and families improving financial awareness.",
      },
    ],
    prev: "furugiya",
    next: "cridget",
  },
  {
    slug: "cridget",
    title: "Cridget",
    category: "Product Design",
    role: "Product Designer",
    year: "2024",
    description:
      "Cridget is a portable, sensory-based cross-stitch kit that transforms fidgeting into mindful breathing — one cross at a time. Designed for individuals with ADHD, anxiety, and psychomotor agitation, it offers a low-barrier, non-digital way to self-regulate and find calm. Each kit turns restless energy into rhythmic hand movement, creating visible, tactile proof of calm through box breathing and counted stitching.",
    thumbnail: "/projects/cridget/thumbnail.jpg",
    images: [
      "/projects/cridget/01-hero.jpg",
      "/projects/cridget/02-template-sketches.jpg",
      "/projects/cridget/03-kit-components.jpg",
      "/projects/cridget/04-blindbox-templates.jpg",
      "/projects/cridget/05-couple-packaging.jpg",
    ],
    challenge:
      "People who fidget or feel overstimulated often lack healthy, accessible calming tools. Digital habits like doom scrolling worsen overstimulation, while existing fidget products offer only momentary distraction — not grounding. Many tools feel too childish, clinical, noisy, or impractical for classrooms, commutes, and everyday life.",
    objective:
      "Design an accessible, portable activity that channels fidgeting and restlessness into mindful breathing — helping individuals with ADHD and similar conditions regulate their energy, focus better, and create repeatable moments of calm in everyday life.",
    results:
      "Developed Cridget as a pocket-sized cross-stitch kit built around rhythmic stitching and box breathing. The solution includes gender-neutral template sketches, blind-box collectible motifs, couple designs, portable packaging, and a complete kit with fabric, floss, needle, scissors, and pouch — bridging heritage craft with sensory regulation.",
    additionalInsights: [
      {
        label: "Research",
        value:
          "Research showed people fidget with whatever is available — pens, hands, phones, and small objects — and often use distraction or reflection to cope with overwhelm. Users wanted tactile, calming tools that feel grown-up, discreet, and community-aware rather than clinical or childish.",
      },
      {
        label: "Prototyping",
        value:
          "Template sketches focused on gender-neutral, intuitive designs. Blind-box templates encourage repeat engagement and collection, including monotone motifs for a simpler experience. Prototyping also explored couple designs and portable packaging ideas before arriving at the final kit components.",
      },
    ],
    prev: "reflect",
    next: "mesut",
  },
  {
    slug: "mesut",
    title: "Mesüt",
    category: "Character Design",
    role: "Character Designer",
    year: "2023",
    description:
      "Mesüt is a silent traveller guided by magic — a mysterious mage who wanders through dying macrocosms, carrying forgotten knowledge and searching for the force consuming reality itself. Once a Keeper of the Veil, he survived the collapse of his home realm and now moves alone between worlds. His design communicates mystery, loneliness, and spiritual depth through a triangular hood, damaged cloak, hidden face, and the Zenith Staff with its guiding bell.",
    thumbnail: "/projects/mesut/01-final-character.jpg",
    thumbnailPosition: "50% 12%",
    images: [
      "/projects/mesut/01-final-character.jpg",
      "/projects/mesut/02-design-process.jpg",
      "/projects/mesut/03-colour-palette.jpg",
      "/projects/mesut/04-environment.jpg",
    ],
    challenge:
      "Create a character whose design could communicate a rich backstory without relying on a visible face or excessive detail. Mesüt needed to feel mysterious, ancient, and isolated — an unpredictable, observant mage shaped by the collapse of interconnected worlds and the loss of the order he once served.",
    objective:
      "Develop a visually distinctive mage with a strong silhouette and clear visual language. The goal was to use shape, clothing, accessories, and symbolism — triangular hood, flowing damaged cloak, wooden Zenith Staff, and bell — to communicate his personality, history, and role as a silent wanderer between macrocosms.",
    results:
      "Delivered a complete character design for Mesüt, from rough ideation sketches through colour palette and final render. The final design establishes a lonely, spiritual figure whose torn fabric, hidden face, neutral palette, and staff details hint at long journeys, fading purity, and ancient magic. The bell on his staff is said to ring whenever a world nears collapse.",
    additionalInsights: [
      {
        label: "Character Profile",
        value:
          "Mesüt is a mage / wizard of unknown age who travels through different macrocosms with no fixed scene. He wields the Zenith Staff and carries a personality defined as unpredictable, observant, and tempestuous — worshipped as a prophet in some realms and feared as a sign of ruin in others.",
      },
      {
        label: "Design Philosophy",
        value:
          "Shape language centres on a triangular hood for mystery and caution, a long flowing cloak for wandering movement, and a thin silhouette for loneliness and fragility. Torn fabric shows long journeys; a hidden face creates anonymity; the wooden staff connects him to nature and ancient magic; the bell symbolises guidance and spiritual ritual. Neutral colours reflect a dead desert world, while the white cloak represents fading purity and forgotten history.",
      },
      {
        label: "Backstory",
        value:
          "Mesüt belonged to the Keepers of the Veil — mages who protected the balance between connected macrocosms. When barriers between worlds crumbled and civilizations vanished, he survived by crossing into the void between realms. He now wanders dying worlds, carrying fragments of forbidden knowledge and searching for the source of the force consuming reality.",
      },
    ],
    prev: "cridget",
    next: "ergoflow-station",
  },
  {
    slug: "ergoflow-station",
    title: "Ergoflow Station",
    category: "Product Design",
    role: "Product Designer / 3D Modelling",
    year: "2025",
    description:
      "ErgoFlow Station is a designer-focused drafting workstation built for the way creatives actually work. Despite being essential tools for designers, architects, and artists, most drafting tables fall short on stability, adjustability, storage, and ergonomics — 83.9% of surveyed designers wanted additional features in their workspace. ErgoFlow responds with spacious work surfaces, premium materials, customizable height, integrated storage, task lighting, and cable management in one organized creative station.",
    thumbnail: "/projects/ergoflow-station/01-hero-render.jpg",
    images: [
      "/projects/ergoflow-station/01-hero-render.jpg",
      "/projects/ergoflow-station/02-solution-slide.jpg",
    ],
    video: {
      src: "/projects/ergoflow-station/03-demo.mp4",
    },
    challenge:
      "Current drafting tables often lack the stability, adjustability, storage, and ergonomic support that long creative sessions demand. Survey research showed only 22.6% of participants were satisfied with table stability and storage, 72% needed angle adjustment, and 83.9% wanted additional features — yet most tables still weren't built for designer workflows.",
    objective:
      "How might we design a workspace for designers that reduces physical strain, organizes their tools, and adapts to the way they actually work? The goal was to create a next-generation drafting table that improves stability, adjustability, storage, durability, ergonomics, and features — enhancing workflow, productivity, and creative flow.",
    results:
      "Developed ErgoFlow Station as the ultimate design workstation — a meticulously designed table with adjustable height, 0°–45° tilt drafting surface, integrated storage drawers, repositionable supply trays, task lighting, cable management, and adjustable leveling feet. The concept was validated through surveys, user interviews, empathy mapping, and competitive analysis, positioned as a premium-but-accessible designer-focused product at ₹18,000–24,000.",
    additionalInsights: [
      {
        label: "Research",
        value:
          "A 30-person survey and 5 user interviews revealed that users care more about a feature-rich workspace than a basic table setup. Only 41.9% had height adjustment, 54.8% were satisfied with surface area, and many reported neck, back, and shoulder strain from disorganized, non-ergonomic setups. Users wanted tilt surfaces, task lighting, integrated storage, and stability they could trust during long sessions.",
      },
      {
        label: "Key Features",
        value:
          "Adjustable height reduces back and neck strain; tilt/angle adjustment supports long drafting sessions; integrated storage drawers address the 61.3% dissatisfied with current options; repositionable supply trays keep creative flow uninterrupted; task lighting improves eye comfort and color accuracy; cable management reduces tangled cords; adjustable leveling feet improve stability on uneven surfaces.",
      },
      {
        label: "Positioning",
        value:
          "ErgoFlow targets freelance designers, design students, and WFH professionals with premium-but-accessible positioning — not luxury, not budget. Compared to generic drafting desks, it offers designer workflow storage, integrated cable management, pen trays, modular accessories, and research-driven ergonomic integration in the ₹21,999–24,999 range.",
      },
    ],
    prev: "mesut",
  },
];

export const homeNavItems = [
  {
    label: "Armaghan Hasan",
    href: "/about",
    preview:
      "https://framerusercontent.com/images/yB0uJtHYuwcORowUN7rgTINgFMs.jpeg?width=854&height=740",
  },
  {
    label: "About",
    href: "/about",
    preview:
      "https://framerusercontent.com/images/yB0uJtHYuwcORowUN7rgTINgFMs.jpeg?width=854&height=740",
  },
  {
    label: "Portfolio",
    href: "/portfolio",
    preview:
      "https://framerusercontent.com/images/fycitaOJaK1vNaXFKPqV0nLwqg.jpg?width=1920&height=1080",
  },
  {
    label: "Contact",
    href: siteConfig.emailHref,
    preview:
      "https://framerusercontent.com/images/J2gg8U1BxqdNGCO4SHm2XP4HifE.png?width=803&height=601",
  },
  {
    label: "Stack",
    href: null,
    preview:
      "https://framerusercontent.com/images/TYnAWe40HMxz4pwJRcf5ydnQEdc.webp?width=592&height=592",
  },
  {
    label: "Resume",
    href: "https://drive.google.com/file/d/1_lH_64xfrT-wIpN7LwkBp0jWfCnqe6zV/view?usp=sharing",
    preview:
      "https://framerusercontent.com/images/0j5gYeoRsZG8PJ9hniVzHMcaYo.webp?width=340&height=500",
  },
  {
    label: "Hey",
    href: null,
    preview:
      "https://framerusercontent.com/images/YSG9Il0233T2Woq4Fpetvt6FxGA.webp?width=334&height=500",
  },
] as const;

export const stackTools = [
  "Claude",
  "Framer",
  "Figma",
  "Notion",
  "Arc",
] as const;

export const aboutContent = {
  fullName: "Syed Armaghan Hasan",
  bio: [
    "I'm a designer and student at DTU, drawn to the space where thoughtful ideas meet clear, purposeful experiences. I care about how things look, feel, and work, from the overall structure down to the small details that often go unnoticed.",
    "I believe good design should feel effortless, intentional, and human, while still having a personality of its own.",
    "Alongside my studies, I'm constantly exploring new ideas, experimenting with different mediums, and building things that challenge me, teach me something new, or simply make me curious every day.",
  ],
  skills: ["Digital Design –", "Art Direction –", "Illustrator"],
};

export const contactServices = [
  "Multipage Website Design",
  "Landing Page Design",
  "Character Design",
  "Branding/Packaging",
] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function splitTitle(title: string): string {
  return title.split("").join(" ");
}
