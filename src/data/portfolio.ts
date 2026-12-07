/**
 * Central portfolio data for Sulav Ghimire.
 * Facts come from his resume (Sulav-Ghimire.resume) and his public LinkedIn profile.
 * Nothing here is invented: no awards, certifications, grades, or client metrics
 * that those two sources do not state.
 *
 * LinkedIn is newer than the resume, so current role (Texas Signs, Sep 2024–present),
 * University of North Texas (2025–2027), and the completed Dallas College AAS (through 2024)
 * come from LinkedIn. Dated studio work comes from the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Sulav Ghimire',
  displayName: 'Sulav Ghimire',
  firstName: 'SULAV',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A GHIMIRE ORIGINAL',
  role: 'Graphic Designer & Illustrator',
  badge: 'DESIGN',
  tagline: ['Graphic Designer', 'Illustrator', 'Branding'],
  intro:
    'A graphic designer and illustrator based in Irving, Texas. Since 2017 I have designed for studios, brands, a university, and freelance clients — mobile game art, event campaigns, social series, and identity. Branding is the through-line.',
  location: 'Irving, Texas',
  email: 'gsulav2041@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/sulav-ghimire-80a90b1a7/',
  },
  resumePdf: '/assets/Sulav_Ghimire_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Sulav Ghimire',
  },
  interests: ['Branding & identity', 'Illustration', 'Game art', 'Bauhaus geometry'],
  /** Floating chips on the hero. */
  highlights: [
    { text: '70+', sub: 'Mobile game designs' },
    { text: 'Texas Signs', sub: 'Designer · Dallas' },
    { text: 'Since 2017', sub: 'Studios, brands, freelance' },
  ],
  facts: [
    { k: 'Now', v: 'Designer, Texas Signs', s: 'Dallas · since September 2024' },
    { k: 'Studying', v: 'Learning Technologies', s: 'University of North Texas · Aug 2025–Dec 2027' },
    { k: 'Craft', v: 'Graphic design', s: 'Illustration, branding, layout' },
    { k: 'Based in', v: 'Irving, Texas', s: 'United States' },
  ],
};

export const education = [
  {
    school: 'University of North Texas',
    place: 'Denton, TX',
    degree: 'Learning Technologies — Information Technology',
    period: 'August 2025 – December 2027',
    image: '/assets/places/unt-campus.png',
    logo: '/assets/places/unt-seal.png',
  },
  {
    school: 'Dallas College (North Lake College)',
    place: 'Irving, TX',
    degree: 'Associate of Applied Science — Graphic Design',
    period: 'January 2021 – May 2024',
    image: '/assets/places/dallas-college-north-lake.jpg',
  },
  {
    school: 'Lone Star College',
    place: 'Montgomery, TX',
    degree: 'Graphic Design studies',
    period: 'January 2022 – May 2022',
    image: '/assets/places/lone-star-logo.svg',
  },
  {
    school: 'Winona State University',
    place: 'Winona, MN',
    degree: 'Graphic Design studies',
    period: 'August 2021 – November 2024',
    image: '/assets/places/winona-state.jpg',
  },
  {
    school: 'Liverpool International College',
    place: 'Kathmandu',
    degree: 'High school diploma',
    period: 'September 2014 – August 2016',
    image: '/assets/places/liverpool-international-college.jpg',
  },
];

export const experience = [
  {
    company: 'Texas Signs Inc.',
    role: 'Designer',
    place: 'Dallas, TX',
    period: 'September 2024 – Present',
    image: '/assets/places/texas-signs-signage.jpg',
    logo: '/assets/places/texas-signs-logo.png',
    points: [
      'Full-time, on-site designer at Texas Signs Inc. in Dallas, from September 2024 to the present.',
      'LinkedIn lists online graphics, image design, and computer-aided design on this role.',
    ],
  },
  {
    company: 'Winona State University',
    role: 'Social Media Post Designer',
    place: 'Winona, MN',
    period: 'September 2021 – December 2021',
    points: [
      'Designed for the university’s social media, including daily and weekly posts for WSU Health.',
      'Worked in Adobe InDesign.',
    ],
  },
  {
    company: 'Redtail Fox Pvt. Ltd. / Redtail Studio',
    role: 'Graphic Designer',
    place: 'Kathmandu',
    period: 'August 2018 – January 2020',
    points: [
      'Designed social posts, event flyers, brochures, and proposal presentations.',
      'Organized game events and designed the theme and marketing for them.',
      'Led four designers to develop 70+ mobile game designs in about five to six months.',
      'Worked in Adobe XD, Figma, and Adobe Premiere Pro.',
    ],
  },
  {
    company: 'Sroth Code Pvt. Ltd.',
    role: 'Graphic Designer',
    place: 'Kathmandu',
    period: 'August 2018 – October 2019',
    points: [
      'Designed social posts, event flyers, brochures, and game-event posters.',
      'Built characters and environments for a small mobile game.',
      'Worked on COTH, described on the resume as the first role-playing game project in Nepal.',
    ],
  },
  {
    company: 'Sroth Code Pvt. Ltd.',
    role: 'Visual Artist',
    place: 'Kathmandu',
    period: 'October 2017 – August 2018',
    points: [
      'Sketched and drew characters and environments.',
      'Learned Adobe Photoshop and Adobe Illustrator, and handled clients.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when there is no public repository. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants' | 'mark' | 'poster' | 'type';
  poster: string;
  posterAlt: string;
};

export const projects: Project[] = [
  {
    id: 'mobile-game-designs',
    title: 'Mobile Game Designs',
    year: '2018 – 2020',
    genre: 'Game Art • Art Direction',
    logline: 'A design sprint at Redtail Fox in Kathmandu: four designers, 70+ mobile game designs, in about five to six months.',
    stack: ['Art direction', 'Adobe XD', 'Figma', 'Illustrator'],
    build: [
      'Led four designers to develop more than 70 mobile game designs in about five to six months.',
      'Alongside the game work: social designs, event flyers, brochures, proposal presentations, and the theme and marketing for game events.',
    ],
    features: [
      'Led a team of four designers',
      '70+ mobile game designs',
      'Event themes and marketing',
      'Social, flyers, brochures, and proposals',
    ],
    metrics: [
      { value: '70+', label: 'mobile game designs' },
      { value: '4', label: 'designers led' },
      { value: '5–6 mo', label: 'for that body of work' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'poster',
    poster: '/assets/posters/mobile-game-designs.jpg',
    posterAlt: 'A neon isometric collage of mobile game worlds and characters',
  },
  {
    id: 'coth',
    title: 'COTH',
    year: '2018 – 2019',
    genre: 'Game Art • Character • Environment',
    logline: 'Character and environment art at Sroth Code for COTH, the resume’s “first role-playing game project in Nepal.”',
    stack: ['Illustration', 'Photoshop', 'Character', 'Environment'],
    build: [
      'Drew characters and environments, including for a small mobile game.',
      'Contributed to COTH while also designing social posts, event flyers, brochures, and game-event posters.',
    ],
    features: [
      'Character design',
      'Environment design',
      'Mobile game art',
      'Event posters and flyers',
    ],
    metrics: [
      { value: 'RPG', label: 'role-playing game' },
      { value: 'Nepal', label: 'called the first RPG project there' },
      { value: '2017', label: 'studio work began at Sroth Code' },
    ],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'type',
    poster: '/assets/posters/coth.jpg',
    posterAlt: 'A lone figure looking over a mountain valley at dusk',
  },
  {
    id: 'wsu-health',
    title: 'WSU Health',
    year: '2021',
    genre: 'Social • Editorial',
    logline: 'Daily and weekly social posts for WSU Health, made while designing for Winona State University.',
    stack: ['InDesign', 'Social', 'Layout'],
    build: [
      'Social media post designer for Winona State University from September through December 2021.',
      'Handled the daily and weekly posts that went out for WSU Health, and worked in Adobe InDesign.',
    ],
    features: [
      'Daily posts',
      'Weekly posts',
      'WSU Health',
      'Adobe InDesign',
    ],
    metrics: [
      { value: 'Daily', label: 'posting cadence' },
      { value: 'Weekly', label: 'series as well' },
      { value: '1 term', label: 'fall 2021 at Winona State' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
    poster: '/assets/posters/wsu-health.jpg',
    posterAlt: 'Purple social cards with wellness and health symbols',
  },
  {
    id: 'bauhaus-dhaka',
    title: 'Bauhaus × Dhaka',
    year: '2020',
    genre: 'Identity • Pattern',
    logline: 'A personal study: Bauhaus geometry and color, crossed with Nepal’s Dhaka textile pattern.',
    stack: ['Branding', 'Pattern', 'Illustration'],
    build: [
      'A personal study shared on LinkedIn, not a client job.',
      'Started from Bauhaus geometry, line, and modern-classical color, then mixed in the Dhaka textile pattern as a Nepali texture.',
    ],
    features: [
      'Geometric structure',
      'Patched color',
      'Dhaka textile pattern',
      'Personal identity study',
    ],
    metrics: [
      { value: '2020', label: 'shared on LinkedIn' },
      { value: 'Bauhaus', label: 'geometry and color' },
      { value: 'Dhaka', label: 'Nepali textile pattern' },
    ],
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'mark',
    poster: '/assets/posters/bauhaus-dhaka.jpg',
    posterAlt: 'Red, blue, and gold geometric forms filled with Dhaka textile patterns',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
  image: string;
};

/** Career highlights from the resume and LinkedIn. These are not awards. */
export const achievements: Achievement[] = [
  {
    id: 'redtail-lead',
    title: 'Led Four Designers',
    org: 'Redtail Fox · Kathmandu',
    detail: 'Directed a team of four through 70+ mobile game designs in about five to six months.',
    laurel: 'Studio lead',
    image: '/assets/journey/s01-e03-redtail-lead.jpg',
  },
  {
    id: 'coth',
    title: 'COTH',
    org: 'Sroth Code · Kathmandu',
    detail: 'Character and environment work on a project the resume calls the first role-playing game in Nepal.',
    laurel: 'Game art',
    image: '/assets/places/coth-official-banner.jpg',
  },
  {
    id: 'wsu',
    title: 'WSU Health',
    org: 'Winona State University',
    detail: 'Daily and weekly social posts for WSU Health during fall 2021.',
    laurel: 'Social series',
    image: '/assets/posters/wsu-health.jpg',
  },
  {
    id: 'texas-signs',
    title: 'Texas Signs',
    org: 'Dallas, Texas',
    detail: 'Designer at Texas Signs Inc. since September 2024.',
    laurel: 'Current role',
    image: '/assets/places/texas-signs-signage.jpg',
  },
];

export type Certification = { issuer: string; name: string; link: string };

/** The resume and LinkedIn list no certifications. Leave this empty rather than invent any. */
export const certifications: Certification[] = [];

export type Skill = { name: string; mono: string; note?: string; icon: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'adobe',
    title: 'Adobe',
    subtitle: 'The daily tools',
    skills: [
      { name: 'Photoshop', mono: 'Ps', note: 'Core', icon: '/assets/icons/photoshop.png' },
      { name: 'Illustrator', mono: 'Ai', note: 'Core', icon: '/assets/icons/illustrator.png' },
      { name: 'InDesign', mono: 'Id', icon: '/assets/icons/indesign.png' },
      { name: 'Premiere Pro', mono: 'Pr', icon: '/assets/icons/premiere-pro.png' },
      { name: 'Lightroom', mono: 'Lr', icon: '/assets/icons/lightroom.png' },
      { name: 'Adobe XD', mono: 'Xd', icon: '/assets/icons/adobe-xd.png' },
    ],
  },
  {
    id: 'craft',
    title: 'Craft',
    subtitle: 'How the work is built',
    skills: [
      { name: 'Graphic Design', mono: 'Gd', note: 'Primary', icon: '/assets/icons/graphic-design.svg' },
      { name: 'Illustration', mono: 'Il', icon: '/assets/icons/illustration.svg' },
      { name: 'Branding', mono: 'Br', icon: '/assets/icons/branding.svg' },
      { name: 'Typography', mono: 'Ty', icon: '/assets/icons/typography.svg' },
      { name: 'Layout', mono: 'Ly', icon: '/assets/icons/layout.svg' },
    ],
  },
  {
    id: 'digital',
    title: 'Digital',
    subtitle: 'Screens, motion, and feeds',
    skills: [
      { name: 'Figma', mono: 'Fg', icon: '/assets/icons/figma.png' },
      { name: 'Video Editing', mono: 'Ve', icon: '/assets/icons/video-editing.svg' },
      { name: 'Social Media', mono: 'Sm', icon: '/assets/icons/social-media.svg' },
      { name: 'Online Graphics', mono: 'Og', icon: '/assets/icons/online-graphics.svg' },
      { name: 'Image Design', mono: 'Im', icon: '/assets/icons/image-design.svg' },
      { name: 'Logo Design', mono: 'Lg', icon: '/assets/icons/logo-design.svg' },
      { name: 'CAD', mono: 'Cd', icon: '/assets/icons/autocad.svg' },
    ],
  },
];

/** Where each skill shows up in the work above. */
export const skillEvidence: Record<string, string[]> = {
  Photoshop: ['Sroth Code — characters and environments', 'Redtail Fox — game designs'],
  Illustrator: ['Sroth Code — visual art', 'Redtail Fox — game designs'],
  InDesign: ['WSU Health — daily and weekly posts'],
  'Premiere Pro': ['Redtail Fox'],
  Lightroom: ['Listed on the resume'],
  'Adobe XD': ['Redtail Fox — learned on the job'],
  'Graphic Design': ['Texas Signs', 'Redtail Fox', 'Sroth Code', 'Dallas College AAS'],
  Illustration: ['COTH', 'Mobile game designs', 'Sroth Code visual art'],
  Branding: ['Resume focus', 'Bauhaus × Dhaka study'],
  Typography: ['Listed on the resume'],
  Layout: ['Brochures, flyers, and social series'],
  Figma: ['Redtail Fox — learned on the job'],
  'Video Editing': ['Adobe Premiere Pro at Redtail Fox'],
  'Social Media': ['WSU Health', 'Redtail Fox', 'Sroth Code'],
  'Online Graphics': ['Texas Signs Inc.'],
  'Image Design': ['Texas Signs'],
  'Logo Design': ['Winona State University', 'Dallas College'],
  CAD: ['Texas Signs Inc.'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
  image: string;
  badge?: string;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Kathmandu',
    period: '2017 – 2020',
    synopsis: 'Visual art and graphic design at Sroth Code and Redtail Fox — characters, games, events, and print.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Visual Artist',
        description: 'Sroth Code, Kathmandu. Character and environment sketches, Photoshop, Illustrator, and client work.',
        tags: ['Photoshop', 'Illustrator', 'Character'],
        runtime: 'Oct 2017 – Aug 2018',
        palette: amber,
        image: '/assets/journey/s01-e01-visual-artist.jpg',
      },
      {
        code: 'S01 E02',
        title: 'COTH',
        description: 'Graphic designer at Sroth Code. Posters, flyers, a small mobile game, and COTH — called the first RPG project in Nepal.',
        tags: ['Game art', 'COTH', 'Posters'],
        runtime: 'Aug 2018 – Oct 2019',
        palette: violet,
        image: '/assets/places/coth-official-banner.jpg',
      },
      {
        code: 'S01 E03',
        title: 'The Lead',
        description: 'Redtail Fox. Led four designers through 70+ mobile game designs, plus events, social, brochures, Figma, XD, and Premiere.',
        tags: ['70+ designs', 'Figma', 'Art direction'],
        runtime: 'Aug 2018 – Jan 2020',
        palette: crimson,
        image: '/assets/journey/s01-e03-redtail-lead.jpg',
      },
    ],
  },
  {
    number: 2,
    title: 'The Move',
    period: '2021 – 2024',
    synopsis: 'Graphic design studies in Minnesota and Texas, and a social series for a university health office.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Winona',
        description: 'Graphic design studies at Winona State, and social media post designer for WSU Health — daily and weekly posts, InDesign.',
        tags: ['WSU Health', 'InDesign', 'Social'],
        runtime: 'Aug 2021 – Nov 2024',
        palette: ocean,
        image: '/assets/places/winona-state.jpg',
      },
      {
        code: 'S02 E02',
        title: 'Lone Star',
        description: 'Graphic design studies at Lone Star College in Montgomery, Texas.',
        tags: ['Graphic Design', 'Texas'],
        runtime: 'Jan 2022 – May 2022',
        palette: jade,
        image: '/assets/journey/s02-e02-the-move.jpg',
        badge: '/assets/places/lone-star-logo.svg',
      },
      {
        code: 'S02 E03',
        title: 'Dallas College',
        description: 'Associate of Applied Science in Graphic Design at Dallas College, North Lake College, in Irving.',
        tags: ['AAS', 'Graphic Design', 'Irving'],
        runtime: 'Jan 2021 – May 2024',
        palette: amber,
        image: '/assets/places/dallas-college-north-lake.jpg',
      },
    ],
  },
  {
    number: 3,
    title: 'Dallas',
    period: '2024 – Now',
    synopsis: 'A design job in Dallas, and a new program at the University of North Texas.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Texas Signs',
        description: 'Designer at Texas Signs Inc. in Dallas, starting September 2024. The role is current.',
        tags: ['Designer', 'Dallas', 'Current'],
        runtime: 'Sep 2024 – Present',
        palette: crimson,
        image: '/assets/places/texas-signs-signage.jpg',
        badge: '/assets/places/texas-signs-logo.png',
      },
      {
        code: 'S03 E02',
        title: 'North Texas',
        description: 'Learning Technologies and Information Technology at the University of North Texas in Denton.',
        tags: ['UNT', 'Learning Technologies'],
        runtime: 'Aug 2025 – Dec 2027',
        palette: ocean,
        image: '/assets/places/unt-campus.png',
        badge: '/assets/places/unt-seal.png',
      },
      {
        code: 'S03 E03',
        title: 'The Point of View',
        description: 'A personal study from 2020 that still describes the taste: Bauhaus geometry and color, mixed with Nepal’s Dhaka textile.',
        tags: ['Bauhaus', 'Dhaka', 'Identity'],
        runtime: '2020',
        palette: violet,
        image: '/assets/journey/s03-e03-point-of-view.jpg',
      },
    ],
  },
  {
    number: 4,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'The resume names the next arc directly: branding and identity, alongside illustration.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Identity',
        description: 'Graphic design stays the core. Branding and identity are the work he keeps moving toward.',
        tags: ['Branding', 'Identity', 'Illustration'],
        runtime: 'In production',
        palette: amber,
        image: '/assets/journey/s04-e01-identity-next.jpg',
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette; image: string };

export const topPicks: TopPick[] = [
  { label: 'Current role', title: 'Texas Signs', detail: 'Designer in Dallas · since Sep 2024', palette: crimson, image: '/assets/places/texas-signs-signage.jpg' },
  { label: 'The big production', title: '70+ game designs', detail: 'Led four designers at Redtail Fox', palette: amber, image: '/assets/posters/mobile-game-designs.jpg' },
  { label: 'Game art', title: 'COTH', detail: 'Character and environment · Sroth Code', palette: violet, image: '/assets/posters/coth.jpg' },
  { label: 'Daily tools', title: 'Photoshop & Illustrator', detail: 'With InDesign, Premiere, Lightroom, XD', palette: ocean, image: '/assets/picks/pick-adobe-suite.jpg' },
  { label: 'The focus', title: 'Branding', detail: 'Identity, alongside graphic design', palette: jade, image: '/assets/picks/pick-branding.jpg' },
  { label: 'Campus series', title: 'WSU Health', detail: 'Daily and weekly social posts · fall 2021', palette: ocean, image: '/assets/posters/wsu-health.jpg' },
  { label: 'The degree', title: 'AAS Graphic Design', detail: 'Dallas College · Jan 2021 – May 2024', palette: amber, image: '/assets/places/dallas-college-north-lake.jpg' },
  { label: 'Now studying', title: 'North Texas', detail: 'Learning Technologies · Aug 2025–Dec 2027', palette: violet, image: '/assets/places/unt-campus.png' },
  { label: 'Interface tools', title: 'Figma & XD', detail: 'Learned on the job at Redtail Fox', palette: jade, image: '/assets/picks/pick-ui-ux.jpg' },
  { label: 'Personal study', title: 'Bauhaus × Dhaka', detail: 'Geometry meets a Nepali textile', palette: crimson, image: '/assets/posters/bauhaus-dhaka.jpg' },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Now',
    title: 'Designer, Dallas',
    lines: ['Texas Signs Inc.', 'September 2024 – Present', 'Based in Irving, Texas'],
    chips: ['Current'],
  },
  {
    kicker: 'Craft',
    title: 'Design first.',
    lines: ['Photoshop, Illustrator, InDesign, Premiere, Lightroom', 'Figma and Adobe XD · typography, layout, branding'],
    chips: ['Photoshop', 'Illustrator', 'InDesign', 'Figma', 'Branding'],
  },
  {
    kicker: 'Studio years',
    title: 'Kathmandu',
    lines: ['Visual artist, then graphic designer, at Sroth Code', 'Graphic designer at Redtail Fox · Aug 2018 – Jan 2020', 'Led four designers · 70+ mobile game designs'],
  },
  {
    kicker: 'Originals',
    title: 'Four titles',
    lines: [
      'Mobile Game Designs — 70+ titles, four designers',
      'COTH — character and environment for an RPG',
      'WSU Health — daily and weekly social posts',
      'Bauhaus × Dhaka — a personal identity study',
    ],
  },
  {
    kicker: 'School',
    title: 'The coursework',
    lines: [
      'AAS Graphic Design — Dallas College, North Lake, Irving',
      'Learning Technologies — University of North Texas, Aug 2025 – Dec 2027',
      'Winona State and Lone Star before that',
    ],
  },
  {
    kicker: 'Next',
    title: 'Branding & identity',
    lines: ['Graphic design stays the core.', 'Identity is the direction the resume names.'],
  },
];

export type ProfileId = 'sulav' | 'recruiter' | 'studio' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  avatar: string;
  order: SectionId[];
}[] = [
  {
    id: 'sulav',
    name: 'Sulav',
    blurb: 'The full series, in order',
    color: '#e5132b',
    avatar: '/assets/portrait-720.webp',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, highlights, and skills first',
    color: '#4cc9ff',
    avatar: '/assets/avatars/recruiter.jpg',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'studio',
    name: 'Studio',
    blurb: 'The work and the tools first',
    color: '#46e3a8',
    avatar: '/assets/avatars/studio.jpg',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc and highlights first',
    color: '#ffb547',
    avatar: '/assets/avatars/creative.jpg',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette; image: string }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & work', palette: violet, image: '/assets/sections/continue-about.jpg' },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber, image: '/assets/sections/continue-journey.jpg' },
  originals: { nav: 'Originals', card: 'My Work', meta: `${projects.length} Originals`, palette: crimson, image: '/assets/sections/continue-originals.jpg' },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the record', palette: jade, image: '/assets/sections/continue-picks.jpg' },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean, image: '/assets/sections/continue-skills.jpg' },
  moments: {
    nav: 'Moments',
    card: 'Highlights',
    meta: certifications.length
      ? `${achievements.length} Moments • ${certifications.length} Certifications`
      : `${achievements.length} Highlights`,
    palette: crimson,
    image: '/assets/sections/continue-moments.jpg',
  },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet, image: '/assets/sections/continue-resume.jpg' },
};
