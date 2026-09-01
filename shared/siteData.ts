import {
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  FileBadge,
  FileText,
  Globe2,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Landmark,
  Leaf,
  Scale,
  ShieldCheck,
  Sprout,
  Target,
  TreePine,
  Users,
  Waves,
} from "lucide-react";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Focus", href: "/focus" },
  { label: "Impact", href: "/#impact" },
  { label: "Partners", href: "/partners" },
  { label: "Resources", href: "/documents" },
  { label: "Notifications", href: "/notifications" },
  { label: "Get Involved", href: "/donate" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "2.5M+", label: "Lives Impacted", icon: Users },
  { value: "850+", label: "Villages Reached", icon: Building2 },
  { value: "120+", label: "Projects Completed", icon: Sprout },
  { value: "25+", label: "Years of Impact", icon: CalendarDays },
];

export const focusAreas = [
  {
    slug: "womens-empowerment",
    title: "Women Empowerment",
    shortTitle: "Women Empowerment",
    description:
      "Enabling women to build confidence, capability, independence and greater control over their lives.",
    color: "#67308f",
    soft: "#f4eff9",
    href: "/focus/womens-empowerment",
    icon: HandHeart,
    logo: "/images/WE%20Logo.png",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "education",
    title: "Education, Employment & Empowerment",
    shortTitle: "Education & Livelihoods",
    description:
      "Creating pathways to education, skills, livelihoods and opportunities for people to become self-reliant.",
    color: "#df6f12",
    soft: "#fff5e8",
    href: "/focus/education",
    icon: GraduationCap,
    logo: "/images/EEE%20Logo.png",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "health",
    title: "Nurturing an Equal & Healthy Society",
    shortTitle: "Health & Equality",
    description:
      "Strengthening health, well-being, inclusion and social support so that every person has the opportunity to live with dignity.",
    color: "#097d78",
    soft: "#edfafa",
    href: "/focus/health",
    icon: HeartPulse,
    logo: "/images/NEHS%20Logo.png",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "climate-change",
    title: "Combating Climate Change",
    shortTitle: "Climate Change",
    description:
      "Protecting our environment and helping communities respond to climate challenges through practical, sustainable action.",
    color: "#2f8d2d",
    soft: "#eff8ec",
    href: "/focus/climate-change",
    icon: TreePine,
    logo: "/images/CCC%20Logo.png",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "sustainable-development",
    title: "Sustainable Development",
    shortTitle: "Sustainable Development",
    description:
      "Building resilient communities through solutions that create lasting social, economic and environmental value.",
    color: "#1f6f9d",
    soft: "#edf6fb",
    href: "/focus/sustainable-development",
    icon: Globe2,
    logo: "/images/SD%20Logo.png",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1400&q=80",
  },
];

export const stories = [
  {
    title: "Empowering Rural Women Through Livelihoods",
    category: "Women Empowerment",
    image:
      "https://images.unsplash.com/photo-1602524816188-82dc13d2ef79?auto=format&fit=crop&w=900&q=80",
    href: "/focus/womens-empowerment",
  },
  {
    title: "Creating Bright Futures Through Education",
    category: "Education",
    image:
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80",
    href: "/focus/education",
  },
  {
    title: "Healthy Communities, Stronger Tomorrow",
    category: "Health",
    image:
      "https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=900&q=80",
    href: "/focus/health",
  },
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1469571486292-b53601010376?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=900&q=80",
];

export const values = [
  {
    label: "Dignity",
    description:
      "We respect every person's inherent worth and believe development should expand choice, confidence and opportunity.",
    icon: ShieldCheck,
  },
  {
    label: "Inclusion",
    description:
      "We work to ensure that those who are often excluded have a voice, access and opportunity to participate.",
    icon: Users,
  },
  {
    label: "Ownership",
    description:
      "We build the capability of communities to shape, lead and sustain their own development.",
    icon: Target,
  },
  {
    label: "Partnership",
    description:
      "We bring communities, government, institutions, corporates and other stakeholders together to create solutions greater than what any one of us can achieve alone.",
    icon: Landmark,
  },
  {
    label: "Sustainability",
    description: "We seek solutions that create lasting social, economic and environmental value",
    icon: Leaf,
  },
];

export const leaders = [
  {
    name: "Arun Kumar",
    role: "Founder & Director",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Meera Nair",
    role: "CEO",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Ravi Sharma",
    role: "Program Director",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Anita Verma",
    role: "Finance Director",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
  },
];

export const focusDetails = {
  "womens-empowerment": {
    title: "Creating opportunity. Building confidence. Enabling independence.",
    shortTitle: "Women Empowerment",
    eyebrow: "Our Focus Areas",
    description:
      "PES works with women and communities to create pathways to greater opportunity, economic independence and participation — helping women strengthen their capabilities, make informed choices and shape their own futures",
    cta: "Support Women Empowerment",
    color: "#67308f",
    soft: "#f4eff9",
    heroImage:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?auto=format&fit=crop&w=1400&q=80",
    approachIntro:
      "We begin by understanding the realities women face — and work with them to build pathways to greater security, capability and self-reliance. Our approach combines:",
    approach: [
      {
        label: "Education & Life Skills",
        description:
          "Building knowledge, confidence and capabilities that help women make informed choices and participate more fully in their lives and communities.",
        icon: BookOpen,
      },
      {
        label: "Protection & Rehabilitation",
        description:
          "Creating access to care, counselling, safety and rehabilitation for women facing vulnerability, violence, trafficking, destitution or social exclusion.",
        icon: ShieldCheck,
      },
      {
        label: "Skills & Livelihoods",
        description:
          "Developing practical skills and connecting women to employment, self-employment and sustainable livelihood opportunities.",
        icon: BriefcaseBusiness,
      },
      {
        label: "Collective Empowerment",
        description:
          "Strengthening women's participation through self-help groups, community platforms and networks that enable them to support one another and act collectively.",
        icon: Users,
      },
      {
        label: "Handholding for Self-Reliance",
        description:
          "Staying alongside women through the journey — from intervention and support to capability, independence and sustained opportunity",
        icon: HandHeart,
      },
    ],
    impact: [
      { value: "50,000+", label: "Women Empowered" },
      { value: "350+", label: "Self Help Groups" },
      { value: "250+", label: "Livelihood Programs" },
      { value: "25+", label: "Districts Reached" },
    ],
    stories: ["From Homemaker to Entrepreneur", "Building Leaders in Rural India", "Financial Freedom Through SHGs"],
    help: {
      heading: "Be part of creating opportunities for women to thrive.",
      text: "Your support can help women access education, skills, livelihoods, protection and the resources they need to build more secure and independent lives",
    },
  },
  education: {
    title: "Creating pathways to learning, skills and dignified livelihoods.",
    shortTitle: "Education, Employment & Empowerment",
    eyebrow: "Our Focus Areas",
    description:
      "PES works to expand access to education, develop relevant skills and create opportunities for employment and self-reliance — enabling individuals and communities to build more secure futures",
    cta: "Support Education & Empowerment",
    color: "#df6f12",
    soft: "#fff5e8",
    heroImage:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=80",
    approachIntro:
      "We connect learning to opportunity — helping people build the knowledge, skills and capabilities they need to become self-reliant.",
    approach: [
      {
        label: "Quality Education",
        description:
          "Creating access to meaningful education that builds knowledge, awareness and the confidence to participate in society.",
        icon: BookOpen,
      },
      {
        label: "Skills for Opportunity",
        description:
          "Providing vocational and sector-specific training aligned with real employment and livelihood opportunities.",
        icon: Target,
      },
      {
        label: "Industry & Market Linkages",
        description:
          "Connecting learners and skilled individuals with employers, markets and institutions to turn capability into opportunity.",
        icon: Building2,
      },
      {
        label: "Employment & Self-Employment",
        description:
          "Creating pathways to dignified employment and supporting those who want to build sustainable livelihoods of their own.",
        icon: BriefcaseBusiness,
      },
      {
        label: "Continuous Empowerment",
        description:
          "Going beyond training through counselling, guidance, mentoring and handholding that help people translate learning into lasting progress",
        icon: GraduationCap,
      },
    ],
    impact: [
      { value: "75,000+", label: "Students Supported" },
      { value: "18,500+", label: "Youth Trained" },
      { value: "6,200+", label: "Placed in Jobs" },
      { value: "240+", label: "Training Partners" },
    ],
    stories: ["From Classroom to Career", "Skill Training that Changed Lives", "Building Entrepreneurs in Rural India"],
    help: {
      heading: "Help turn potential into opportunity.",
      text: "Support education, skill development, employment and entrepreneurship initiatives that help individuals build capabilities, earn livelihoods and become self-reliant. Partner with PES. Support a programme. Create an opportunity",
    },
  },
  health: {
    title: "Building healthier, more inclusive communities where everyone can live with dignity.",
    shortTitle: "Nurturing an Equal & Healthy Society",
    eyebrow: "Our Focus Areas",
    description:
      "PES works with communities to improve access to healthcare and essential services, address social exclusion and vulnerability, and build awareness, care and support systems that strengthen the well-being of society",
    cta: "Support Healthy Communities",
    color: "#097d78",
    soft: "#edfafa",
    heroImage:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1400&q=80",
    approachIntro: undefined as string | undefined,
    approach: [
      {
        label: "Community Health",
        description:
          "Taking healthcare, awareness and preventive services closer to communities, especially those with limited access.",
        icon: HeartPulse,
      },
      {
        label: "Care & Rehabilitation",
        description:
          "Supporting people facing vulnerability, addiction, destitution and other difficult circumstances with care, protection and pathways towards rehabilitation.",
        icon: HandHeart,
      },
      {
        label: "Inclusion & Equality",
        description:
          "Addressing discrimination, social exclusion and inequality while creating spaces where every person can participate with dignity.",
        icon: Scale,
      },
      {
        label: "Community Well-being",
        description:
          "Building awareness and community-based platforms around health, cleanliness, harmony and responsible citizenship.",
        icon: Users,
      },
      {
        label: "Access to Essential Services",
        description:
          "Working to improve access to basic needs and services such as water, medicine, education, justice and fair treatment",
        icon: ShieldCheck,
      },
    ],
    impact: [
      { value: "62,000+", label: "People Reached" },
      { value: "320+", label: "Health Camps" },
      { value: "15,000+", label: "Women & Girls Supported" },
      { value: "95+", label: "Partners" },
    ],
    stories: ["Health Camps Bringing Care Closer", "Empowering Girls, Empowering Communities", "Building Inclusive Communities"],
    help: {
      heading: "Help build healthier and more inclusive communities.",
      text: "Support initiatives that bring healthcare, protection, rehabilitation and essential services closer to people who need them most. Partner with PES. Support a community. Help make dignity and well-being accessible to all",
    },
  },
  "climate-change": {
    title: "Building climate-conscious communities and protecting the natural systems they depend on.",
    shortTitle: "Combating Climate Change",
    eyebrow: "Our Focus Areas",
    description:
      "PES works with communities, institutions and governments to promote ecological preservation, responsible resource use and practical responses to the impacts of climate change",
    cta: "Support Climate Action",
    color: "#2f8d2d",
    soft: "#eff8ec",
    heroImage:
      "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1400&q=80",
    approachIntro: undefined as string | undefined,
    approach: [
      {
        label: "Awareness & Climate Consciousness",
        description:
          "Building understanding of climate change and encouraging individuals and communities to adopt responsible environmental practices.",
        icon: Leaf,
      },
      {
        label: "Water Conservation & Security",
        description:
          "Strengthening water resources through rainwater harvesting, watershed development and water-preservation initiatives.",
        icon: Waves,
      },
      {
        label: "Ecological Restoration",
        description:
          "Supporting plantations, afforestation, soil health and other measures that protect and restore natural ecosystems.",
        icon: TreePine,
      },
      {
        label: "Sustainable Resource Management",
        description:
          "Promoting practical solutions for composting, waste management and responsible use of natural resources.",
        icon: FileBadge,
      },
      {
        label: "Community Resilience",
        description:
          "Preparing communities to understand, respond to and adapt to climate-related challenges through grassroots action and participation",
        icon: Users,
      },
    ],
    impact: [
      { value: "2.5M+", label: "Trees Planted" },
      { value: "150+", label: "Renewable Projects" },
      { value: "200+", label: "Waste Solutions" },
      { value: "120,000+", label: "People Sensitized" },
    ],
    stories: ["Restoring Green Cover", "Clean Energy for Communities", "Waste to Worth"],
    help: {
      heading: "Turn climate concern into local action.",
      text: "Support initiatives that conserve water, restore ecosystems, reduce waste and help communities become more resilient to a changing climate. Partner with PES. Support an environmental initiative. Help build a more climate-conscious community",
    },
  },
  "sustainable-development": {
    title: "Creating livelihoods, strengthening communities and building systems that last.",
    shortTitle: "Sustainable Development",
    eyebrow: "Our Focus Areas",
    description:
      "PES works with communities to create sustainable pathways for economic and social development — strengthening skills, enterprises, producer groups and local systems while connecting them to markets, resources and opportunities",
    cta: "Support Sustainable Development",
    color: "#1f6f9d",
    soft: "#edf6fb",
    heroImage:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=80",
    approachIntro: undefined as string | undefined,
    approach: [
      {
        label: "Skills & Capability",
        description:
          "Building the knowledge, skills and capabilities needed for people and communities to participate meaningfully in economic development.",
        icon: Target,
      },
      {
        label: "Livelihoods & Enterprise",
        description:
          "Creating opportunities for sustainable livelihoods through entrepreneurship, enterprise development and income-generating activities.",
        icon: BriefcaseBusiness,
      },
      {
        label: "Clusters, SHGs & FPOs",
        description:
          "Mobilising individuals and producers into collective platforms that strengthen their ability to access resources, markets and better economic opportunities.",
        icon: Users,
      },
      {
        label: "Value Chains & Market Linkages",
        description:
          "Connecting producers and enterprises with production, processing, marketing and business systems that can improve value and returns.",
        icon: Building2,
      },
      {
        label: "Scalable & Replicable Models",
        description:
          "Developing practical models that can be strengthened, scaled and adapted to create sustainable impact across communities",
        icon: Sprout,
      },
    ],
    impact: [
      { value: "180+", label: "Development Projects" },
      { value: "110+", label: "Villages Developed" },
      { value: "35,000+", label: "Families Benefited" },
      { value: "70+", label: "Strategic Partners" },
    ],
    stories: ["Transforming Villages", "Sustainable Livelihoods", "Stronger Communities"],
    help: {
      heading: "Help communities build sustainable futures.",
      text: "Partner with PES to strengthen livelihoods, support local enterprises, develop producer communities and build systems that create lasting economic and social value",
    },
  },
};

export const documents = [
  { name: "Trust Deed", type: "Registration", meta: "PDF · 1.3 MB · 15 Jan 2004", icon: FileText },
  { name: "12A Certificate", type: "Certification", meta: "PDF · 1.1 MB · 10 Jan 2004", icon: FileBadge },
  { name: "80G Certificate", type: "Certification", meta: "PDF · 1.3 MB · 10 Jan 2004", icon: FileBadge },
  { name: "FCRA Certificate", type: "Registration", meta: "PDF · 1.4 MB · 20 Nov 2004", icon: FileText },
  { name: "Annual Report 2022-23", type: "Report", meta: "PDF · 5.4 MB · 15 Sep 2023", icon: FileText },
  { name: "Child Protection Policy", type: "Policy", meta: "PDF · 1.1 MB · 05 Jan 2004", icon: ShieldCheck },
];
