/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, ChevronLeft, ChevronRight, Github, Linkedin, Youtube, Instagram, FileText, X, ExternalLink, Volume2, VolumeX } from 'lucide-react';

const ParticleBackground = () => {
  const [particles, setParticles] = useState<
    { id: number; left: string; size: number; duration: string; delay: string; opacity: number }[]
  >([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 5 + 2,
      duration: `${Math.random() * 20 + 10}s`,
      delay: `${Math.random() * 5}s`,
      opacity: Math.random() * 0.3,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: p.duration,
            animationDelay: p.delay,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
};

interface ChannelData {
  id: string;
  title: string;
  description: string;
  gradientStyle: string;
  emoji: string;
  videoSrc?: string;
  pdfSrc?: string;
  images?: string[];
  demoUrl?: string;
  demoLabel?: string;
  demoDisabledLabel?: string;
  repoUrl?: string;
  tags?: string[];
}

type TechImageDetail = {
  title: string;
  description: string;
  tags: string[];
};

const TECH_IMAGE_DETAILS: Record<string, TechImageDetail> = {
  '/screenshots/tech-javascript.svg': {
    title: 'JavaScript',
    description: 'Used across CalQuiz, Unlimited Chrome Shortcuts, Trustless Payroll, and general portfolio work to power interactivity, browser logic, UI behavior, and application-side scripting.',
    tags: ['CalQuiz', 'Chrome Extension', 'Trustless Payroll'],
  },
  '/screenshots/tech-firebase.svg': {
    title: 'Firebase',
    description: 'Used in StudentStack and DeliveryStats for backend-style services like hosting, project data, and realtime or structured app functionality without managing a traditional server stack.',
    tags: ['StudentStack', 'DeliveryStats', 'Hosting', 'App Data'],
  },
  '/screenshots/tech-react.svg': {
    title: 'React',
    description: 'Used in DeliveryStats and this portfolio build to create dynamic interfaces, reusable components, and more maintainable interactive frontends.',
    tags: ['DeliveryStats', 'Portfolio', 'UI Components'],
  },
  '/screenshots/tech-python.svg': {
    title: 'Python',
    description: 'Used in StudentStack workflows, BeaconAI, and scraping or automation tasks for data handling, scripting, and backend-oriented problem solving.',
    tags: ['StudentStack', 'BeaconAI', 'Automation', 'Scripting'],
  },
  '/screenshots/tech-tailwind-css.svg': {
    title: 'Tailwind CSS',
    description: 'Used heavily in StudentStack, DeliveryStats, BeaconAI, CalQuiz, and this portfolio for fast UI building, consistent spacing, and rapid styling iteration.',
    tags: ['StudentStack', 'DeliveryStats', 'BeaconAI', 'CalQuiz', 'Portfolio'],
  },
  '/screenshots/tech-web-scraping-v2.svg': {
    title: 'Web Scraping',
    description: 'Used in student-focused tooling and automation workflows to gather useful external information, support opportunity discovery, and reduce manual data collection work.',
    tags: ['StudentStack', 'Python', 'Automation', 'Data Gathering'],
  },
  '/screenshots/tech-cloud-services-v2.svg': {
    title: 'Cloud Services',
    description: 'Used through platforms like Firebase and static hosting deployments to publish projects, support backend features, and keep portfolio apps accessible online.',
    tags: ['StudentStack', 'DeliveryStats', 'Firebase', 'Hosting'],
  },
  '/screenshots/tech-typescript.svg': {
    title: 'TypeScript',
    description: 'Used in CalQuiz and other structured app work to improve code safety, maintainability, and developer tooling compared with plain JavaScript.',
    tags: ['CalQuiz', 'Typed Frontend', 'Maintainability'],
  },
  '/screenshots/tech-html.svg': {
    title: 'HTML',
    description: 'Used in all projects as the structural layer for pages, layouts, and browser-rendered interfaces.',
    tags: ['All Projects', 'Structure', 'Frontend'],
  },
  '/screenshots/tech-java.svg': {
    title: 'Java',
    description: 'Used mainly through broader CS coursework and problem-solving practice, contributing to core programming foundations that feed into later software projects.',
    tags: ['Coursework', 'Programming Fundamentals'],
  },
  '/screenshots/tech-nodejs.svg': {
    title: 'Node.js',
    description: 'Used in backend development module learning and applied in Trustless Payroll for server-side runtime, API logic, and tooling workflows.',
    tags: ['Backend Development Module', 'Trustless Payroll', 'Runtime'],
  },
  '/screenshots/tech-mysql.svg': {
    title: 'MySQL',
    description: 'Learned in the backend development module for relational databases, schema design, and SQL querying fundamentals.',
    tags: ['Backend Development Module', 'SQL', 'Relational Data'],
  },
  '/screenshots/tech-php.svg': {
    title: 'PHP',
    description: 'Used and learned in the backend development module, including Laravel-based workflows and backend implementation ideas used in Trustless Payroll.',
    tags: ['Backend Development Module', 'Laravel', 'Trustless Payroll'],
  },
  '/screenshots/tech-git.svg': {
    title: 'Git',
    description: 'Used across every project in the portfolio for version control, collaboration, rollback safety, and keeping work organized during iteration and deployment.',
    tags: ['All Projects', 'Version Control', 'Collaboration'],
  },
  '/screenshots/tech-docker.svg': {
    title: 'Docker',
    description: 'Used for environment consistency and smoother setup when working on app stacks that benefit from reproducible local tooling and isolated services.',
    tags: ['Dev Environment', 'Tooling', 'Consistency'],
  },
  '/screenshots/tech-postman.svg': {
    title: 'Postman',
    description: 'Used while testing APIs, debugging request flows, and validating backend-connected features during work on apps like BeaconAI and DeliveryStats.',
    tags: ['BeaconAI', 'DeliveryStats', 'API Testing'],
  },
  '/screenshots/tech-css.svg': {
    title: 'CSS',
    description: 'Used in all projects for layout, responsiveness, visual design, and overall UI polish.',
    tags: ['All Projects', 'Styling', 'Responsive UI'],
  },
};

const FULL_STACK_IMAGE_ORDER = [
  '/screenshots/tech-javascript.svg',
  '/screenshots/tech-typescript.svg',
  '/screenshots/tech-html.svg',
  '/screenshots/tech-css.svg',
  '/screenshots/tech-react.svg',
  '/screenshots/tech-tailwind-css.svg',
  '/screenshots/tech-nodejs.svg',
  '/screenshots/tech-php.svg',
  '/screenshots/tech-mysql.svg',
  '/screenshots/tech-python.svg',
  '/screenshots/tech-firebase.svg',
  '/screenshots/tech-cloud-services-v2.svg',
  '/screenshots/tech-web-scraping-v2.svg',
  '/screenshots/tech-docker.svg',
  '/screenshots/tech-postman.svg',
  '/screenshots/tech-git.svg',
  '/screenshots/tech-java.svg',
] as const;

type SocialLink = {
  label: string;
  url: string;
  note?: string;
};

const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/Mhmiah8' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/mohammedmiah0/' },
  { label: 'YouTube', url: 'https://www.youtube.com/@Remus786' },
  { label: 'Instagram', url: 'https://www.instagram.com/commit254/' },
  { label: 'Email', url: 'mailto:mmiahhilal1@gmail.com' },
  { label: 'CV', url: '/screenshots/Portfolio%20CV.pdf' },
  { label: 'TikTok', url: '', note: 'Add link here later' },
];

const CHANNEL_DATA: ChannelData[] = [
  {
    id: 'studentstack',
    title: 'StudentStack',
    description: 'Dashboard for tech students that pulls internships, graduate schemes, placements, spring weeks, hackathons and funding into one place. Python scrapers refresh it every morning through GitHub Actions. 50+ users.',
    gradientStyle: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    emoji: '🎓',
    videoSrc: '/videos/studentstack-demo.mp4',
    tags: ['Firebase', 'Tailwind', 'Python', 'GitHub Actions'],
    images: ['/screenshots/studentstack-1.svg', '/screenshots/studentstack-2.svg'],
    demoUrl: 'https://mhmiah8.github.io/StudentStack/code.html',
    demoLabel: 'Live Site',
    repoUrl: 'https://github.com/Mhmiah8/StudentStack',
  },
  {
    id: 'calquiz',
    title: 'CalQuiz',
    description: 'Mobile app available on the Play Store which trains you to estimate macronutrients of foods.',
    gradientStyle: 'linear-gradient(135deg, #0891b2 0%, #0e7490 100%)',
    emoji: '📝',
    videoSrc: '/videos/calquiz-demo.mp4',
    tags: ['React Native', 'TypeScript', 'Expo'],
    demoUrl: 'https://play.google.com/store/apps/details?id=com.mhmiah8.calquiz&utm_source=emea_Med',
    demoLabel: 'App Link',
  },
  {
    id: 'chrome-ext',
    title: 'Unlimited Chrome Shortcuts',
    description: 'Productivity Chrome extension with 2,000+ active users. Enhances browsing focus and efficiency.',
    gradientStyle: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
    emoji: '🔧',
    videoSrc: '/videos/unlimitedshortcut-extension.mp4',
    tags: ['JavaScript', 'Chrome API', 'HTML', 'CSS'],
    demoUrl: 'https://chromewebstore.google.com/detail/unlimited-chrome-shortcut/cnjlcgimlbkpfcbdgdofemdkoiabmgkf?hl=en',
    demoLabel: 'Extension Link',
    repoUrl: 'https://github.com/Mhmiah8/Unlimited-Shortcuts-Chrome-Extension',
  },
  {
    id: 'slot4', title: 'Full Tech Stack', description: 'Combined view of the full technology stack used across projects.',
    gradientStyle: 'linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)', emoji: '🚀',
    tags: ['JavaScript', 'Firebase', 'React', 'Python', 'Tailwind CSS', 'Web Scraping', 'Cloud Services'],
    images: [
      '/screenshots/tech-javascript.svg',
      '/screenshots/tech-firebase.svg',
      '/screenshots/tech-react.svg',
      '/screenshots/tech-python.svg',
      '/screenshots/tech-tailwind-css.svg',
      '/screenshots/tech-web-scraping-v2.svg',
      '/screenshots/tech-cloud-services-v2.svg',
    ],
  },
  {
    id: 'rescuerail',
    title: 'RescueRail API',
    description: 'Cloud-native REST API for reduced-price food data. Java Spring Boot with PostgreSQL and Docker. JUnit and Mockito tests run on every push with GitHub Actions CI. In development.',
    gradientStyle: 'linear-gradient(135deg, #166534 0%, #14532d 100%)',
    emoji: '🥫',
    videoSrc: '/videos/rescuerail-demo.mp4',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'JUnit', 'GitHub Actions'],
    repoUrl: 'https://github.com/Mhmiah8/rescue-rail-api',
  },
  {
    id: 'beaconai',
    title: 'BeaconAI',
    description: 'For HackLondon 2026 hosted by King\'s we built an AI-powered student OS that combines Socratic tutoring, career preparation, and intelligent task management — helping students manage academic pressure and graduate scheme deadlines.',
    gradientStyle: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
    emoji: '🧠',
    videoSrc: '/videos/beaconai-demo.mp4',
    tags: ['FastAPI', 'Python', 'HTML', 'Tailwind CSS', 'Google Gemini 1.5 Pro', 'Voice ElevenLabs', 'MongoDB Atlas'],
    demoUrl: 'https://mhmiah8.github.io/beaconaidemo/code.html',
    demoLabel: 'Live Demo',
    repoUrl: 'https://github.com/Mehedi-dev-2404/HackLDN_Beacon',
  },
  {
    id: 'atlas',
    title: 'Atlas — Market Data Handler',
    description: 'Low-latency C++20 market data handler. Parses raw tick data, keeps a coherent order book and outputs real-time VWAP, rolling averages and spread. Processes 1M trades in about 0.1s (around 9 million trades/sec) using zero-allocation parsing.',
    gradientStyle: 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)',
    emoji: '📈',
    videoSrc: '/videos/atlas-demo.mp4',
    tags: ['C++20', 'CMake', 'STL', 'GitHub Actions'],
    repoUrl: 'https://github.com/Mhmiah8/Atlas-market-data-handler',
  },
  {
    id: 'slot8', title: 'All Socials', description: 'Quick directory of all current social/contact links connected to this portfolio.',
    gradientStyle: 'linear-gradient(135deg, #0f766e 0%, #0d9488 100%)', emoji: '🌐',
    tags: ['GitHub', 'LinkedIn', 'YouTube', 'Instagram', 'TikTok', 'Email', 'CV'],
    images: [
      '/screenshots/social-github.svg',
      '/screenshots/social-linkedin.svg',
      '/screenshots/social-youtube.svg',
      '/screenshots/social-instagram.svg',
      '/screenshots/social-tiktok.svg',
      '/screenshots/social-email.svg',
    ],
  },
  {
    id: 'experience',
    title: 'Experience',
    description: 'Backend Developer at OONT (Apr – Jul 2026): worked on payment systems serving 10+ merchants with NestJS, Firebase and the Stripe API, including idempotent transaction handling, reconciliation logic and refund fee handling. Hackathons: HackLondon 2026 at King\'s, where our team built BeaconAI (an AI-powered student OS), and an Algorand hackathon, where I built Trustless Payroll (smart-contract freelance payments).',
    gradientStyle: 'linear-gradient(135deg, #0f766e 0%, #134e4a 100%)',
    emoji: '💼',
    tags: ['OONT', 'NestJS', 'Stripe API', 'Firebase', 'HackLondon 2026', 'Algorand Hackathon'],
    demoUrl: 'https://www.linkedin.com/in/mohammedmiah0/',
    demoLabel: 'LinkedIn',
  },
  {
    id: 'slot10',
    title: 'Podcast',
    description: 'Weekly growth and productivity journal — called a podcast because I have guests occasionally and honestly I just think it\'s funny to call it that.',
    gradientStyle: 'linear-gradient(135deg, #9333ea 0%, #7e22ce 100%)',
    emoji: '🎙️',
    tags: ['YouTube', 'Remus786'],
    videoSrc: '/videos/podcast.mp4',
    demoUrl: 'https://www.youtube.com/@Remus786',
    demoLabel: 'YouTube Channel',
  },
  {
    id: 'sitewatch',
    title: 'SiteWatch',
    description: 'Chrome side panel that finds alternatives to the site you are on, searching about 5,000 entries from FMHY\'s community lists, and measures how much of the page popups cover. A Python agent runs the same detector in a daily GitHub Actions scan.',
    gradientStyle: 'linear-gradient(135deg, #0b6b5b 0%, #134e4a 100%)',
    emoji: '🔎',
    videoSrc: '/videos/sitewatch-demo.mp4',
    demoDisabledLabel: 'Not On Web Store',
    tags: ['Chrome Extension', 'JavaScript', 'Python', 'Playwright', 'FastAPI', 'GitHub Actions'],
    repoUrl: 'https://github.com/Mhmiah8/sitewatch-agent',
  },
  {
    id: 'slot11', title: 'CV', description: 'My portfolio CV in PDF format. Click to open it in a new tab.',
    gradientStyle: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)', emoji: '📄', tags: ['CV', 'PDF', 'Resume'],
    pdfSrc: '/screenshots/Portfolio%20CV.pdf',
  },
];

const EXTRA_CHANNEL_DATA: ChannelData[] = [
  {
    id: 'deliverystats',
    title: 'DeliveryStats',
    description: 'Crowdsourced courier reporting platform ranking delivery apps via crowdsourced reports & dynamic fallback data.',
    gradientStyle: 'linear-gradient(135deg, #be185d 0%, #9d174d 100%)',
    emoji: '📦',
    videoSrc: '/videos/deliverystats-demo.mp4',
    tags: ['React', 'Tailwind', 'Firebase'],
    demoUrl: 'https://deliverystats.netlify.app/',
    demoLabel: 'Live Site',
  },
  {
    id: 'markdown-engine',
    title: 'Markdown Engine',
    description: 'Real-time C++20 matching engine that pairs supermarket markdown events with nearby subscribers using a geo-grid index. About 0.85 µs per event at 100k subscriptions, with 18 Google Test cases and Google Benchmark.',
    gradientStyle: 'linear-gradient(135deg, #a16207 0%, #713f12 100%)',
    emoji: '🏷️',
    videoSrc: '/videos/markdown-engine-demo.mp4',
    tags: ['C++20', 'CMake', 'Google Test', 'Google Benchmark'],
    repoUrl: 'https://github.com/Mhmiah8/markdown-engine',
  },
  {
    id: 'trustless-payroll',
    title: 'Trustless Payroll',
    description: 'Algorand Hackathon Submission. Instant, secure freelance payments powered by Algorand smart contracts. Live demo unavailable — contracts have expired.',
    gradientStyle: 'linear-gradient(135deg, #4338ca 0%, #3730a3 100%)',
    emoji: '💸',
    videoSrc: '/videos/trustlesspayroll-demo.mp4',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Node.js', 'Express.js', 'algosdk', 'Algorand TestNet', 'PyTeal', 'Pera Wallet'],
    demoDisabledLabel: 'Contract Expired',
    repoUrl: 'https://github.com/Mhmiah8/easyaalgoranddemo',
  },
  {
    id: 'life-under-the-sea',
    title: 'Life Under the Sea',
    description: 'Web Dev group coursework completed in Year 1 Semester 2 of uni. Links unavailable outside university VPN.',
    gradientStyle: 'linear-gradient(135deg, #b45309 0%, #92400e 100%)',
    emoji: '🌊',
    videoSrc: '/videos/lifeunderthesea.mp4',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demoDisabledLabel: 'Uni VPN Required',
  },
];

interface ChannelTileProps {
  data: ChannelData;
  onExpand: (data: ChannelData) => void;
}

const ChannelTile: React.FC<ChannelTileProps> = ({ data, onExpand }) => {
  const [imgIdx, setImgIdx] = useState(0);

  const handleClick = () => {
    if (data.pdfSrc) {
      window.open(data.pdfSrc, '_blank', 'noopener,noreferrer');
      return;
    }

    if (data.id === 'slot4') {
      onExpand(data);
      return;
    }

    if (data.id === 'slot8') {
      onExpand(data);
      return;
    }

    const currentImage = data.images?.[imgIdx];
    const activeTechDetail = currentImage ? TECH_IMAGE_DETAILS[currentImage] : undefined;

    onExpand(
      activeTechDetail
        ? {
            ...data,
            title: activeTechDetail.title,
            description: activeTechDetail.description,
            tags: activeTechDetail.tags,
            images: currentImage ? [currentImage] : data.images,
          }
        : data
    );
  };

  useEffect(() => {
    if (!data.images || data.images.length <= 1) return;
    const t = setInterval(() => setImgIdx(i => (i + 1) % data.images!.length), 4200);
    return () => clearInterval(t);
  }, [data.images]);

  return (
    <motion.div
      layoutId={`tile-${data.id}`}
      onClick={handleClick}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      whileTap={{ scale: 0.95 }}
      className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border-2 border-white/10 group cursor-pointer shadow-lg"
      style={{ background: data.gradientStyle }}
    >
      {/* Video background */}
      {data.videoSrc && (
        <video
          src={data.videoSrc}
          autoPlay loop muted playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      {/* Image cycling background */}
      {!data.videoSrc && data.images && data.images.length > 0 && (
        <img
          src={data.images[imgIdx]}
          alt={data.title}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
        />
      )}
      {/* Emoji fallback */}
      {!data.videoSrc && (!data.images || data.images.length === 0) && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl group-hover:scale-110 transition-transform duration-200">{data.emoji}</span>
        </div>
      )}
      {/* Scanlines */}
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      {/* Bottom title bar */}
      {data.title.trim() && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-3 py-2">
          <p className="tile-title text-white text-[11px] font-semibold leading-tight">{data.title}</p>
        </div>
      )}
      {/* Hover glow border */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-wii-blue/70 transition-colors rounded-2xl" />
    </motion.div>
  );
};

const ChannelModal: React.FC<{ data: ChannelData; onClose: () => void }> = ({ data, onClose }) => {
  const isFullTechStack = data.id === 'slot4';
  const isAllSocials = data.id === 'slot8';
  const fullStackEntries = FULL_STACK_IMAGE_ORDER.flatMap((src) => {
    const detail = TECH_IMAGE_DETAILS[src];
    return detail ? [{ src, detail }] : [];
  });

  const toAnchorId = (title: string) =>
    `full-tech-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return ReactDOM.createPortal(
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[1000] flex items-center justify-center p-8"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

        <motion.div
          layoutId={`tile-${data.id}`}
          onClick={e => e.stopPropagation()}
          className="relative w-full max-w-2xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl border border-white/10 z-10 flex flex-col"
          style={{ background: data.gradientStyle }}
        >
          {/* Media area */}
          <div className="shrink-0">
            {data.videoSrc ? (
              <video src={data.videoSrc} autoPlay loop muted playsInline className="w-full h-72 object-cover" />
            ) : data.pdfSrc ? (
              <iframe src={data.pdfSrc} title={data.title} className="w-full h-72 bg-white" />
            ) : data.images && data.images.length > 0 ? (
              <img src={data.images[0]} alt={data.title} className="w-full h-72 object-cover" />
            ) : (
              <div className="w-full h-48 flex items-center justify-center text-8xl select-none">{data.emoji}</div>
            )}
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 flex items-center justify-center text-white transition-colors z-20"
          >
            <X size={18} />
          </button>

          {/* Content */}
          <div className="p-7 bg-gray-950/95 backdrop-blur-md overflow-y-auto">
            <h2 className="text-2xl font-bold text-white mb-2">{data.title}</h2>
            {isFullTechStack ? (
              <>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  Full summary of the technologies used across projects. Use the quick-jump buttons to move directly to a specific tech.
                </p>
                <div className="flex flex-wrap gap-2 mb-4 max-h-20 overflow-y-auto pr-1">
                  {fullStackEntries.map(({ detail }) => (
                    <button
                      key={detail.title}
                      type="button"
                      onClick={() => {
                        const el = document.getElementById(toAnchorId(detail.title));
                        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="px-3 py-1 text-xs font-medium bg-white/10 text-white/80 rounded-full border border-white/20 hover:bg-white/20 transition-colors"
                    >
                      {detail.title}
                    </button>
                  ))}
                </div>
                <div className="max-h-64 overflow-y-auto pr-2 space-y-3">
                  {fullStackEntries.map(({ detail }) => (
                    <p key={detail.title} id={toAnchorId(detail.title)} className="text-sm text-gray-300 leading-relaxed">
                      <strong className="text-white">{detail.title}:</strong> {detail.description}
                    </p>
                  ))}
                </div>
              </>
            ) : isAllSocials ? (
              <>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  All current socials and contact links connected to this portfolio. Open any link below.
                </p>
                <div className="space-y-2 max-h-72 overflow-y-auto pr-2">
                  {SOCIAL_LINKS.map((item) => (
                    <p key={item.label} className="text-sm text-gray-300 leading-relaxed">
                      <strong className="text-white">{item.label}:</strong>{' '}
                      {item.url ? (
                        <a
                          href={item.url}
                          target={item.url.startsWith('mailto:') ? undefined : '_blank'}
                          rel={item.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                          className="text-wii-blue hover:underline break-all"
                        >
                          {item.url}
                        </a>
                      ) : (
                        <span className="text-gray-400">{item.note ?? 'Not set'}</span>
                      )}
                    </p>
                  ))}
                </div>
              </>
            ) : (
              <>
                <p className="text-gray-300 text-sm mb-5 leading-relaxed">{data.description}</p>

                {data.tags && data.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {data.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium bg-white/10 text-white/70 rounded-full border border-white/15">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex gap-4">
                  {data.demoUrl ? (
                    <a
                      href={data.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-wii-blue hover:opacity-90 text-white text-center rounded-xl font-semibold transition-opacity"
                    >
                      <ExternalLink size={16} /> {data.demoLabel ?? 'Live Demo'}
                    </a>
                  ) : (
                    <span className="flex-1 py-3 bg-white/10 text-white/30 text-center rounded-xl font-semibold cursor-not-allowed">{data.demoDisabledLabel ?? 'Coming Soon'}</span>
                  )}
                  {data.repoUrl ? (
                    <a
                      href={data.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-black/50 border border-white/20 hover:bg-black/70 text-white text-center rounded-xl font-semibold transition-colors"
                    >
                      <Github size={16} /> Repo
                    </a>
                  ) : (
                    <span className="flex-1 py-3 bg-white/10 text-white/30 text-center rounded-xl font-semibold cursor-not-allowed">Private</span>
                  )}
                </div>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
};

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    const strMinutes = minutes < 10 ? '0' + minutes : minutes;
    return { time: `${hours}:${strMinutes}`, ampm };
  };

  const formatDate = (date: Date) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const day = days[date.getDay()];
    const month = date.getMonth() + 1;
    const d = date.getDate();
    return `${day} ${d}/${month}`;
  };

  const { time: timeStr, ampm } = formatTime(time);

  return (
    <div className="flex flex-col items-center justify-center text-gray-600">
      <div className="flex items-baseline gap-2">
        <span className="digital-clock text-5xl font-bold">{timeStr}</span>
        <span className="text-xl font-semibold">{ampm}</span>
      </div>
      <div className="text-2xl font-medium opacity-70">{formatDate(time)}</div>
    </div>
  );
};

const WiiCursor = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const pointRef = useRef<SVGSVGElement>(null);
  const grabRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const cursorEl = cursorRef.current;
    const pointSvg = pointRef.current;
    const grabSvg = grabRef.current;
    if (!root || !cursorEl || !pointSvg || !grabSvg) return;

    const trails = Array.from({ length: 6 }, (_, i) => document.getElementById('wii-trail-' + i) as HTMLElement);
    const HOTSPOT_X = 15, HOTSPOT_Y_POINT = 1, HOTSPOT_Y_GRAB = 5, TRAIL_GAP = 5;
    const mouse = { x: -400, y: -400 };
    const smooth = { x: -400, y: -400 };
    const history: { x: number; y: number }[] = [];
    let firstMove = false, isHovering = false, rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      if (!firstMove) { smooth.x = mouse.x; smooth.y = mouse.y; root.style.opacity = '1'; firstMove = true; }
    };
    const onMouseLeave = () => { root.style.opacity = '0'; };
    const onMouseEnter = () => { if (firstMove) root.style.opacity = '1'; };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    const handlers: Array<{ el: Element; enter: () => void; leave: () => void }> = [];
    document.querySelectorAll('a, button').forEach(el => {
      const enter = () => { isHovering = true; cursorEl.classList.add('hovering'); (pointSvg as HTMLElement).style.display = 'none'; (grabSvg as HTMLElement).style.display = 'block'; };
      const leave = () => { isHovering = false; cursorEl.classList.remove('hovering'); (pointSvg as HTMLElement).style.display = 'block'; (grabSvg as HTMLElement).style.display = 'none'; };
      el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave);
      handlers.push({ el, enter, leave });
    });

    const onMouseDown = () => { cursorEl.classList.remove('clicking'); void cursorEl.offsetWidth; cursorEl.classList.add('clicking'); };
    const onAnimEnd = (e: AnimationEvent) => { if (e.animationName === 'wii-cursor-press') cursorEl.classList.remove('clicking'); };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('animationend', onAnimEnd as EventListener);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    function tick() {
      smooth.x = lerp(smooth.x, mouse.x, 0.22); smooth.y = lerp(smooth.y, mouse.y, 0.22);
      history.unshift({ x: smooth.x, y: smooth.y });
      if (history.length > trails.length * TRAIL_GAP + 4) history.length = trails.length * TRAIL_GAP + 4;
      cursorEl.style.left = (smooth.x - HOTSPOT_X) + 'px';
      cursorEl.style.top = (smooth.y - (isHovering ? HOTSPOT_Y_GRAB : HOTSPOT_Y_POINT)) + 'px';
      trails.forEach((dot, i) => {
        if (!dot) return;
        const p = history[(i + 1) * TRAIL_GAP] || history[history.length - 1];
        if (!p) return;
        const t = 1 - i / trails.length;
        const size = Math.max(2, Math.round(7 * t));
        dot.style.left = (p.x - size / 2) + 'px'; dot.style.top = (p.y - size / 2) + 'px';
        dot.style.width = size + 'px'; dot.style.height = size + 'px';
        dot.style.opacity = (0.55 * t).toFixed(2);
      });
      rafId = requestAnimationFrame(tick);
    }
    root.style.opacity = '0'; root.style.transition = 'opacity 0.3s ease'; tick();

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('animationend', onAnimEnd as EventListener);
      handlers.forEach(({ el, enter, leave }) => { el.removeEventListener('mouseenter', enter); el.removeEventListener('mouseleave', leave); });
    };
  }, []);

  return ReactDOM.createPortal(
    <div ref={rootRef} style={{ position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9999 }}>
      {[5, 4, 3, 2, 1, 0].map(i => <div key={i} id={`wii-trail-${i}`} className="wii-trail-dot" />)}
      <div ref={cursorRef} id="wii-cursor" style={{ position: 'absolute', top: 0, left: 0, willChange: 'left, top' }}>
        {/* Pointing hand */}
        <svg ref={pointRef} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 54" width="44" height="54">
          <rect x="11" y="1" width="9" height="25" rx="4.5" fill="rgba(238,238,252,0.97)" stroke="#7dd3fc" strokeWidth="1.5"/>
          <rect x="21" y="9" width="8" height="17" rx="4" fill="rgba(238,238,252,0.97)" stroke="#7dd3fc" strokeWidth="1.5"/>
          <rect x="30" y="13" width="7" height="13" rx="3.5" fill="rgba(238,238,252,0.97)" stroke="#7dd3fc" strokeWidth="1.5"/>
          <rect x="38" y="16" width="5" height="10" rx="2.5" fill="rgba(238,238,252,0.97)" stroke="#7dd3fc" strokeWidth="1.5"/>
          <path d="M7 22 L43 22 Q44 22 44 26 L44 38 Q44 48 34 52 L16 52 Q7 48 7 38 L7 26 Q7 22 7 22 Z" fill="rgba(238,238,252,0.97)" stroke="#7dd3fc" strokeWidth="1.5"/>
          <path d="M1 30 Q1 22 6 22 L9 22 L9 39 L4 38 Q1 36 1 30 Z" fill="rgba(238,238,252,0.97)" stroke="#7dd3fc" strokeWidth="1.5"/>
          <line x1="21" y1="22" x2="21" y2="26" stroke="rgba(140,140,165,0.35)" strokeWidth="1"/>
          <line x1="30" y1="22" x2="30" y2="26" stroke="rgba(140,140,165,0.35)" strokeWidth="1"/>
          <line x1="38" y1="22" x2="38" y2="26" stroke="rgba(140,140,165,0.35)" strokeWidth="1"/>
          <rect x="12" y="2" width="7" height="5" rx="2" fill="rgba(200,200,220,0.4)"/>
          <text x="25" y="39" textAnchor="middle" dominantBaseline="middle" fill="#0ea5e9" fontSize="13" fontWeight="bold" fontFamily="sans-serif">1</text>
        </svg>
        {/* Grabbing hand */}
        <svg ref={grabRef} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 50" width="44" height="50" style={{ display: 'none' }}>
          <rect x="11" y="5" width="9" height="18" rx="4.5" fill="rgba(238,238,252,0.97)" stroke="#7dd3fc" strokeWidth="1.5"/>
          <rect x="21" y="3" width="8" height="20" rx="4" fill="rgba(238,238,252,0.97)" stroke="#7dd3fc" strokeWidth="1.5"/>
          <rect x="30" y="5" width="7" height="18" rx="3.5" fill="rgba(238,238,252,0.97)" stroke="#7dd3fc" strokeWidth="1.5"/>
          <rect x="38" y="8" width="5" height="15" rx="2.5" fill="rgba(238,238,252,0.97)" stroke="#7dd3fc" strokeWidth="1.5"/>
          <path d="M7 21 L43 21 Q44 21 44 25 L44 36 Q44 46 34 49 L16 49 Q7 46 7 36 L7 25 Q7 21 7 21 Z" fill="rgba(238,238,252,0.97)" stroke="#7dd3fc" strokeWidth="1.5"/>
          <path d="M1 28 Q1 21 6 21 L9 21 L9 36 L4 35 Q1 33 1 28 Z" fill="rgba(238,238,252,0.97)" stroke="#7dd3fc" strokeWidth="1.5"/>
          <line x1="21" y1="21" x2="21" y2="25" stroke="rgba(140,140,165,0.35)" strokeWidth="1"/>
          <line x1="30" y1="21" x2="30" y2="25" stroke="rgba(140,140,165,0.35)" strokeWidth="1"/>
          <line x1="38" y1="21" x2="38" y2="25" stroke="rgba(140,140,165,0.35)" strokeWidth="1"/>
          <text x="25" y="36" textAnchor="middle" dominantBaseline="middle" fill="#0ea5e9" fontSize="13" fontWeight="bold" fontFamily="sans-serif">1</text>
        </svg>
      </div>
    </div>,
    document.body
  );
};

const MOBILE_QUERY = '(max-width: 767px)';

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches
  );
  useEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    const onChange = () => setIsMobile(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return isMobile;
};

const PHRASES = [
  'Software Developer',
  'CS Student Bsc 27',
  'Fullstack, Mobile, Devops, AI, Blockchain',
  'StudentStack Creator',
  'CalQuiz Creator',
  'Hackathon Enthusiast',
  'Chrome Developer - 2000+ users',
];

const HeroText: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [displayed, setDisplayed] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = PHRASES[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < phrase.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), 100);
    } else if (!deleting && charIdx === phrase.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), 50);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setPhraseIdx(p => (p + 1) % PHRASES.length);
    }

    setDisplayed(phrase.substring(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, phraseIdx]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={compact
        ? 'flex flex-col px-5 pt-8 pb-4 w-full z-20'
        : 'flex flex-col justify-center pl-16 pr-8 pb-24 w-[40%] h-full z-20'}
    >
      {/* Name */}
      <h1 className={`${compact ? 'text-4xl mb-2' : 'text-5xl xl:text-6xl mb-4'} font-bold leading-tight text-white drop-shadow-lg`}>
        <span className="hero-glitch block">Mohammed</span>
        <span className="hero-glitch block text-wii-blue" style={{ animationDelay: '0.1s' }}>Miah</span>
      </h1>

      {/* Typewriter */}
      <div className={`${compact ? 'text-base mb-3' : 'text-lg xl:text-xl mb-5'} text-gray-300 h-7 flex items-center`}>
        <span className="hero-typewriter">{displayed}</span>
      </div>

      {/* Summary */}
      <p className={`${compact ? 'text-sm' : 'text-sm xl:text-base max-w-xs'} text-gray-400 leading-relaxed`}>
        Computer Science student building tools that make a difference.{' '}
        Creator of <span className="text-wii-blue font-semibold">StudentStack</span> — helping students find internships, grad schemes and funding.
      </p>
    </motion.div>
  );
};

export default function App() {
  const isMobile = useIsMobile();
  const [columnOffset, setColumnOffset] = useState(0);
  const [expandedData, setExpandedData] = useState<ChannelData | null>(null);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioStarted = useRef(false);

  useEffect(() => {
    const audio = new Audio('/audio/Wii%20Menu%20Music.mp3');
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;

    const startAudio = () => {
      if (audioStarted.current) return;
      audioStarted.current = true;
      audio.play().catch(() => {});
      document.removeEventListener('click', startAudio);
      document.removeEventListener('keydown', startAudio);
    };

    document.addEventListener('click', startAudio);
    document.addEventListener('keydown', startAudio);
    return () => {
      document.removeEventListener('click', startAudio);
      document.removeEventListener('keydown', startAudio);
      audio.pause();
    };
  }, []);

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(prev => !prev);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }

      if (e.key === 'm' || e.key === 'M') {
        const audio = audioRef.current;
        if (!audio) return;
        audio.muted = !audio.muted;
        setMuted(prev => !prev);
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setColumnOffset(v => v - 1);
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setColumnOffset(v => v + 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const ROWS = 3;
  const VISIBLE_COLS = 4;
  const EXTRA_COLS = 2;
  const TOTAL_COLS = VISIBLE_COLS + EXTRA_COLS;
  const normalizedOffset = ((columnOffset % TOTAL_COLS) + TOTAL_COLS) % TOTAL_COLS;

  // null marks an empty slot on the side pages, so every row has the same number of columns.
  const channelRows = Array.from({ length: ROWS }, (_, r) => [
    ...CHANNEL_DATA.slice(r * VISIBLE_COLS, r * VISIBLE_COLS + VISIBLE_COLS),
    ...Array.from({ length: EXTRA_COLS }, (_, c) => EXTRA_CHANNEL_DATA[r * EXTRA_COLS + c] ?? null),
  ]);

  const visibleChannels = channelRows.flatMap((row) =>
    Array.from({ length: VISIBLE_COLS }, (_, c) => row[(normalizedOffset + c) % TOTAL_COLS])
  );

  if (isMobile) {
    // "All Socials" is left out: the same links sit in the bar at the bottom.
    const allChannels = [...CHANNEL_DATA, ...EXTRA_CHANNEL_DATA].filter((d) => d.title.trim() && d.id !== 'slot8');
    const mobileLinks = [
      { label: 'GitHub', href: 'https://github.com/Mhmiah8', icon: Github, bg: 'linear-gradient(#000, #111827)' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohammedmiah0/', icon: Linkedin, bg: 'linear-gradient(#0A66C2, #004182)' },
      { label: 'Email', href: 'mailto:mmiahhilal1@gmail.com', icon: Mail, bg: 'linear-gradient(#EA4335, #D93025)' },
      { label: 'CV', href: '/screenshots/Portfolio%20CV.pdf', icon: FileText, bg: 'linear-gradient(#475569, #1e293b)' },
      { label: 'YouTube', href: 'https://www.youtube.com/@Remus786', icon: Youtube, bg: 'linear-gradient(#FF0000, #CC0000)' },
      { label: 'Instagram', href: 'https://www.instagram.com/commit254/', icon: Instagram, bg: 'linear-gradient(135deg, #F58529, #DD2A7B 45%, #8134AF 75%, #515BD4)' },
    ];

    return (
      <div className="mobile-layout relative w-full min-h-screen wii-gradient-bg flex flex-col">
        <HeroText compact />

        <div className="grid grid-cols-2 gap-3 px-4 pb-6 z-10">
          {allChannels.map((data) => (
            <ChannelTile key={data.id} data={data} onExpand={setExpandedData} />
          ))}
        </div>

        <div className="wii-bottom-bar w-full px-4 pt-5 pb-8 mt-auto z-10">
          <div className="grid grid-cols-3 gap-y-4 justify-items-center">
            {mobileLinks.map(({ label, href, icon: Icon, bg }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1"
                aria-label={label}
              >
                <span
                  className="w-14 h-14 rounded-full shadow-lg border-2 border-white/20 flex items-center justify-center"
                  style={{ background: bg }}
                >
                  <Icon size={22} className="text-white" strokeWidth={1.75} />
                </span>
                <span className="text-[11px] text-gray-600 font-semibold">{label}</span>
              </a>
            ))}
          </div>
        </div>

        {expandedData && (
          <ChannelModal data={expandedData} onClose={() => setExpandedData(null)} />
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen wii-gradient-bg flex flex-col overflow-hidden select-none">
      <WiiCursor />
      <ParticleBackground />

      {/* Main Area: hero text left + channel grid right */}
      <div className="flex-1 flex items-center pb-24">
        {/* Left: Hero Text */}
        <HeroText />

        {/* Right: Channel Grid */}
        <div className="w-[60%] h-full flex items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={normalizedOffset}
              initial={{ opacity: 0.9, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0.9, x: -28 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <div className="grid grid-cols-4 gap-4 w-full translate-x-12">
                {visibleChannels.map((data, i) => data ? (
                  <div key={data.id}>
                    <ChannelTile data={data} onExpand={setExpandedData} />
                  </div>
                ) : (
                  <div key={`empty-${i}`} aria-hidden="true" className="w-full aspect-[4/3] rounded-2xl border-2 border-white/10 bg-white/10" />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute top-1/2 -translate-y-1/2 left-[calc(40%-32px)] z-30">
        <motion.button 
          onClick={() => setColumnOffset((v) => v - 1)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
        >
          <ChevronLeft size={32} className="text-white" />
        </motion.button>
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 right-8 z-30">
        <motion.button 
          onClick={() => setColumnOffset((v) => v + 1)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
        >
          <ChevronRight size={32} className="text-white" />
        </motion.button>
      </div>

      {/* Bottom Bar Section */}
      <div className="absolute bottom-0 w-full h-32">
        {/* Wavy blue line glow - flatter */}
        <div className="absolute top-0 left-0 w-full h-1 bg-wii-blue/30 blur-sm z-10" 
           style={{ clipPath: 'path("M0,24 Q25,24 35,8 L65,8 Q75,24 100,24")' }} />
        
        <div className="wii-bottom-bar w-full h-full relative flex items-center justify-between px-24 pt-4" 
           style={{ clipPath: 'polygon(0 24%, 25% 24%, 35% 6%, 65% 6%, 75% 24%, 100% 24%, 100% 100%, 0 100%)' }}>
          
          {/* Left social circles */}
          <div className="flex items-center justify-center gap-3 w-[17rem]">
            <div className="flex flex-col items-center gap-0.5">
              <motion.a
                href="https://github.com/Mhmiah8"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(0, 210, 255, 0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 rounded-full bg-black shadow-lg border-2 border-gray-700 flex items-center justify-center group relative overflow-hidden"
                aria-label="GitHub"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black to-gray-900" />
                <div className="relative w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center group-hover:border-white transition-colors">
                  <Github size={22} className="text-white transition-colors" strokeWidth={1.75} />
                </div>
              </motion.a>
              <span className="text-[11px] text-gray-600 font-semibold">GitHub</span>
            </div>

            <div className="flex flex-col items-center gap-0.5">
              <motion.a
                href="https://www.linkedin.com/in/mohammedmiah0/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(0, 210, 255, 0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 rounded-full bg-[#0A66C2] shadow-lg border-2 border-[#0A66C2] flex items-center justify-center group relative overflow-hidden"
                aria-label="LinkedIn"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-[#0A66C2] to-[#004182]" />
                <div className="relative w-12 h-12 rounded-full border border-white/40 flex items-center justify-center group-hover:border-white transition-colors">
                  <Linkedin size={22} className="text-white transition-colors" strokeWidth={1.75} />
                </div>
              </motion.a>
              <span className="text-[11px] text-gray-600 font-semibold">LinkedIn</span>
            </div>

            <div className="flex flex-col items-center gap-0.5">
              <motion.a
                href="https://www.youtube.com/@Remus786"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(0, 210, 255, 0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 rounded-full bg-[#FF0000] shadow-lg border-2 border-[#CC0000] flex items-center justify-center group relative overflow-hidden"
                aria-label="YouTube"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-[#FF0000] to-[#CC0000]" />
                <div className="relative w-12 h-12 rounded-full border border-white/40 flex items-center justify-center group-hover:border-white transition-colors">
                  <Youtube size={22} className="text-white transition-colors" strokeWidth={1.75} />
                </div>
              </motion.a>
              <span className="text-[11px] text-gray-600 font-semibold">YouTube</span>
            </div>
          </div>

          {/* Clock Center - more compact */}
          <div className="relative z-10 -mt-4 scale-90">
            <Clock />
          </div>

          {/* Right action circles */}
          <div className="flex items-center justify-center gap-3 w-[17rem]">
            <div className="flex flex-col items-center gap-0.5">
              <motion.a
                href="mailto:mmiahhilal1@gmail.com"
                whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(0, 210, 255, 0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 rounded-full bg-[#EA4335] shadow-lg border-2 border-[#D93025] flex items-center justify-center group relative overflow-hidden"
                aria-label="Email"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-[#EA4335] to-[#D93025]" />
                <div className="relative w-12 h-12 rounded-full border border-white/40 flex items-center justify-center group-hover:border-white transition-colors">
                  <Mail size={22} className="text-white transition-colors" strokeWidth={1.75} />
                </div>
              </motion.a>
              <span className="text-[11px] text-gray-600 font-semibold">Email</span>
            </div>

            <div className="flex flex-col items-center gap-0.5">
              <motion.a
                href="https://www.instagram.com/commit254/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(0, 210, 255, 0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 rounded-full shadow-lg border-2 border-[#C13584] flex items-center justify-center group relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #F58529 0%, #DD2A7B 45%, #8134AF 75%, #515BD4 100%)' }}
                aria-label="Instagram"
              >
                <div className="relative w-12 h-12 rounded-full border border-white/40 flex items-center justify-center group-hover:border-white transition-colors">
                  <Instagram size={22} className="text-white transition-colors" strokeWidth={1.75} />
                </div>
              </motion.a>
              <span className="text-[11px] text-gray-600 font-semibold">Instagram</span>
            </div>

            <div className="flex flex-col items-center gap-0.5">
              <motion.a
                href="/screenshots/Portfolio%20CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(0, 210, 255, 0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 rounded-full bg-slate-700 shadow-lg border-2 border-slate-600 flex items-center justify-center group relative overflow-hidden"
                aria-label="Open CV"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-slate-600 to-slate-800" />
                <div className="relative w-12 h-12 rounded-full border border-white/40 flex items-center justify-center group-hover:border-white transition-colors">
                  <FileText size={20} className="text-white transition-colors" strokeWidth={1.75} />
                </div>
              </motion.a>
              <span className="text-[11px] text-gray-600 font-semibold">CV</span>
            </div>

            <div className="flex flex-col items-center gap-0.5">
              <motion.button
                type="button"
                onClick={toggleMute}
                whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(0, 210, 255, 0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 rounded-full bg-slate-700 shadow-lg border-2 border-slate-600 flex items-center justify-center group relative overflow-hidden"
                aria-label={muted ? 'Unmute music' : 'Mute music'}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-slate-600 to-slate-800" />
                <div className="relative w-12 h-12 rounded-full border border-white/40 flex items-center justify-center group-hover:border-white transition-colors">
                  {muted
                    ? <VolumeX size={20} className="text-white transition-colors" strokeWidth={1.75} />
                    : <Volume2 size={20} className="text-white transition-colors" strokeWidth={1.75} />}
                </div>
              </motion.button>
              <span className="text-[11px] text-gray-600 font-semibold">Sound</span>
            </div>
          </div>
        </div>
      </div>

      {/* Screen overlay for that CRT feel */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_100%),linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-50 opacity-20" />

      {/* Expanded channel modal */}
      {expandedData && (
        <ChannelModal data={expandedData} onClose={() => setExpandedData(null)} />
      )}
    </div>
  );
}
