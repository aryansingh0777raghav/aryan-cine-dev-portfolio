import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ExternalLink, 
  Sparkles, 
  Info, 
  CheckCircle2, 
  Globe, 
  ArrowUpRight, 
  X, 
  Play, 
  Linkedin,
  Github,
  Layers,
  Cpu,
  Film,
  Newspaper,
  BookOpen,
  Award,
  Search,
  ChevronDown,
  ChevronUp,
  Archive,
  FolderGit2,
  Activity
} from 'lucide-react';
import { soundFX } from '../utils/audio';

interface Project {
  title: string;
  isMajor?: boolean;
  category?: string;
  tech: string;
  image: string;
  desc: string;
  link?: string;
  github?: string;
  linkedin?: string;
  role?: string;
  year?: string;
  tagline?: string;
  coreVision?: string;
  roles?: string[];
  techStack?: { name: string; desc: string }[];
  features?: { title: string; desc: string }[];
  modalHighlights?: { title: string; desc: string }[];
  metrics?: { label: string; desc: string }[];
  links?: { label: string; url: string; icon?: any }[];
  highlights?: string[];
  imdb?: string;
  tmdb?: string;
  letterboxd?: string;
  filmfreeway?: string;
  youtube?: string;
}

interface ProjectsProps {
  viewMode: 'tech' | 'filmmaking' | 'both' | null;
}

interface ProjectCardProps {
  item: Project;
  idx: number;
  onSelect: (item: Project) => void;
}

function ProjectCard({ item, idx, onSelect }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25) }}
      className="rounded-2xl border border-neutral-800/90 bg-[#0A0A0A] p-6 hover:border-neutral-700 ambient-depth-card-dark transition-all flex flex-col justify-between group text-white"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-neutral-300">
            {item.category}
          </span>
          <div className="flex items-center gap-1.5">
            {item.link && (
              <a 
                href={item.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:bg-emerald-500 hover:text-white transition-all"
                title="Live Demo"
              >
                <Globe size={13} />
              </a>
            )}
            {item.github && (
              <a 
                href={item.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:bg-white hover:text-neutral-950 transition-all"
                title="GitHub Repository"
              >
                <Github size={13} />
              </a>
            )}
          </div>
        </div>

        <div 
          onClick={() => {
            soundFX.playModalOpen();
            onSelect(item);
          }}
          className="aspect-video rounded-xl overflow-hidden border border-neutral-800 mb-5 bg-neutral-900 ambient-depth-frame cursor-pointer"
        >
          <img 
            src={item.image} 
            alt={item.title} 
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/profile.png';
            }}
          />
        </div>

        <h4 className="text-lg font-bold text-white mb-1 tracking-tight">
          {item.title}
        </h4>

        <p className="text-[11px] font-mono text-neutral-400 mb-3">
          {item.tech}
        </p>

        <p className="text-xs text-neutral-400 leading-relaxed font-normal mb-6">
          {item.desc}
        </p>
      </div>

      <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between">
        <button
          onClick={() => {
            soundFX.playModalOpen();
            onSelect(item);
          }}
          className="text-xs font-mono font-medium text-neutral-300 hover:text-white flex items-center gap-1 cursor-pointer"
        >
          <Info size={12} /> Specs
        </button>
        <div className="flex items-center gap-3">
          {item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-emerald-400 hover:underline flex items-center gap-1"
            >
              Live <ArrowUpRight size={12} />
            </a>
          )}
          {item.github && (
            <a
              href={item.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-white hover:underline flex items-center gap-1"
            >
              Code <ArrowUpRight size={12} />
            </a>
          )}
          {!item.link && !item.github && (
            <span className="text-[11px] font-mono text-neutral-500">Archived</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects({ viewMode }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'ai' | 'web' | 'film'>('all');
  const [isArchiveExpanded, setIsArchiveExpanded] = useState(false);

  // Lock background Lenis & body scroll when modal is open to eliminate double-scroll collision lag
  useEffect(() => {
    const lenis = (window as any).lenis;
    if (selectedProject) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = '';
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const vnisharProject: Project = {
    title: "VnishAr",
    category: "Flagship Realtime Platform / Serverless Systems",
    tech: "React 19, Vite, Tailwind CSS, Pusher Presence Channels, Vercel Serverless Functions, Web Audio API, PWA",
    image: "/images/vnishar.png",
    desc: "VnishAr is a login-free, zero-trace ephemeral communication platform built on the philosophy that 'messages are moments, not records.' Built with React 19, Pusher WebSocket Presence Channels, and Vercel Serverless Functions, messages live for strictly 60.00 seconds before dissolving permanently from volatile client RAM. Featuring procedural Web Audio API sound synthesis, dual-theme glassmorphism (Apple Light Frost & Pure Obsidian AMOLED), and offline PWA capability with zero disk overhead.",
    link: "https://vnishar.vercel.app/",
    role: "Lead Architect & Full-Stack Developer (Solo Project)",
    tagline: "Send. See. Vanish. — Zero-Trace Ephemeral Realtime Communication",
    coreVision: "VnishAr enforces mathematical impermanence in digital communication: every message lives for strictly 60.00 seconds before dissolving permanently from memory. Built on an unauthenticated, zero-disk volatile RAM architecture, it leaves no traces, requires no sign-ups, and guarantees absolute privacy through code.",
    metrics: [
      { label: "< 80ms Global Delivery", desc: "Sub-100ms message propagation across edge nodes using Pusher WebSocket channels." },
      { label: "0 Bytes Disk Overhead", desc: "Zero-disk RAM-only architecture ensures absolute ephemeral privacy with zero server logs." },
      { label: "60.00s Strictly Enforced", desc: "Authoritative serverless countdown timer with automatic irreversible message purge." },
      { label: "92 kB Gzipped Bundle", desc: "Lightweight, zero-bloat reactive bundle built with vanilla Web Audio API sound synthesis." }
    ],
    techStack: [
      { name: "React 19 & Vite 6", desc: "Ultra-fast modern frontend runtime featuring concurrent rendering, instant HMR, and sub-100ms client hydration." },
      { name: "Pusher WebSocket Channels", desc: "Serverless pub/sub presence protocol powering real-time message broadcast and live room participant tracking." },
      { name: "Vercel Serverless Functions", desc: "Stateless edge execution layer handling message authorization and ephemeral event dispatches with zero disk storage." },
      { name: "Procedural Web Audio API", desc: "Custom audio synthesizer engine generating procedural mechanical keystrokes and dissolver tones without downloading MP3 assets." },
      { name: "Dual-Theme Obsidian/Frost UI", desc: "Engineered with Tailwind CSS featuring Apple Light Frost (#f2f2f5) and Obsidian AMOLED (#08090B) glassmorphism." },
      { name: "Installable PWA & Service Workers", desc: "Progressive Web App manifest with offline asset caching and native standalone mobile app experience." }
    ],
    features: [
      {
        title: "1. Zero-Disk Volatile Privacy Architecture",
        desc: "No databases, no logs, and no message history on any server. Messages exist strictly in volatile client memory and dissolve into nothingness upon room exit or expiry."
      },
      {
        title: "2. Authoritative 60-Second Dissolution Engine",
        desc: "Client and edge-synchronized 60.00s countdown timer with a 550ms optical dissolution physics animation that irreversibly unmounts expired message nodes."
      },
      {
        title: "3. Serverless Pusher Presence & Room Discovery",
        desc: "Instantaneous room creation and sharing via cryptographic room IDs with live multi-client presence indicators and real-time typing broadcasts."
      },
      {
        title: "4. Procedural Web Audio Synthesis (Zero MP3s)",
        desc: "Synthesized audio feedback utilizing Web Audio API oscillators, bandpass filters, and exponential gain ramps for typewriter clicks, message send, and vanish swooshes."
      },
      {
        title: "5. Obsidian AMOLED & Frost Glassmorphism",
        desc: "Adaptive dynamic UI with high-contrast Obsidian AMOLED (#08090B) and Apple Light Frost (#f2f2f5) aesthetics, custom SVG micro-interactions, and 120 FPS hardware acceleration."
      },
      {
        title: "6. Zero-Trace Ephemeral Media & Native PWA",
        desc: "Base64 volatile ephemeral image sharing that never touches cloud storage, paired with full PWA installation for native iOS and Android workflows."
      }
    ],
    links: [
      { label: "Live Platform", url: "https://vnishar.vercel.app/" }
    ]
  };

  const flagshipProject: Project = {
    title: "ArKTest Beta (Application Review Kit)",
    category: "Flagship Full-Stack Platform",
    tech: "FastAPI (Python 3.14), PostgreSQL / SQLAlchemy, SQLite, Vanilla JS, Bootstrap 5, JWT/PBKDF2/OTP, SMTP Pool, PWA, Vercel",
    image: "/images/arktest.png",
    desc: "ArKTest Beta is a full-stack crowd testing and QA marketplace designed to solve the $100/mo barrier of traditional QA testing for indie developers. Built with FastAPI, PostgreSQL/SQLAlchemy, and Vanilla JavaScript, it features an automated ArK Points escrow economy, real-time public telemetry, dispute arbitration, multi-tier reputation ranks, and individual CSV transaction exports.",
    link: "https://arktest-beta.vercel.app/",
    linkedin: "https://www.linkedin.com/company/arktest-beta/",
    role: "Founder & Lead Full-Stack Architect (Founded by Aryan Singh, Co-Founded by Vijay Laxmi Singh)",
    tagline: "A Full-Stack Crowd Testing & QA Innovation Platform Connecting Indie Developers with Verified QA Testers",
    coreVision: "ArKTest Beta eliminates high upfront QA barriers for independent creators. By automating tokenized escrow rewards, pessimistic database locking, and multi-account SMTP failover, it offers a secure, democratized review economy for indie apps.",
    metrics: [
      { label: "0% Race Condition Risk", desc: "Pessimistic database locking protects financial ledger operations from concurrent payout conflicts." },
      { label: "100% Automated Escrow Refunds", desc: "Unused campaign escrow points are automatically returned to creators." },
      { label: "PWA Native Ready", desc: "Native home-screen installable experience for supported iOS and Android workflows." },
      { label: "100% Pytest API Passing", desc: "Comprehensive automated endpoint test suite currently passing." }
    ],
    techStack: [
      { name: "FastAPI (Python 3.14)", desc: "High-performance backend API framework handling endpoints, routing, and live telemetry." },
      { name: "PostgreSQL & SQLite (SQLAlchemy ORM)", desc: "Enterprise database schema with pessimistic row-level locking (with_for_update()) for zero-race-condition ledger transactions." },
      { name: "Security & Auth (OWASP)", desc: "JWT Tokens, PBKDF2 SHA-256 hashing, rate-limited OTP dispatches (3 attempts / 5 mins), Pydantic URL sanitization, and CORS whitelist." },
      { name: "JavaScript ES6+ & Bootstrap 5", desc: "Native ES6+ frontend engine with custom glassmorphism design system, responsive layouts, and zero framework overhead." },
      { name: "Services & Testing", desc: "Multi-account Gmail SMTP pool with automatic fallback and 100% Pytest automated suite coverage." },
      { name: "PWA & Vercel Deployment", desc: "Native mobile installability, service worker caching, public aggregate telemetry, and Vercel cloud deployment." }
    ],
    features: [
      {
        title: "1. Automated Escrow-Backed Reward Economy",
        desc: "Engineered an atomic escrow lock system (Reward Points × Max Testers). Points are locked when a campaign launches and automatically refunded to creators when campaigns end or are cancelled."
      },
      {
        title: "2. Full-Stack OWASP Security Remediation",
        desc: "Implemented pessimistic row-level locking using with_for_update(), race-condition protection during point payouts, PBKDF2 SHA-256 password hashing, JWT authorization, rate-limited OTP dispatches, and production CORS whitelist."
      },
      {
        title: "3. Interactive Financial Ledgers & CSV Exports",
        desc: "Built transaction-management functionality allowing administrators to inspect complete point ledgers, track point movements, and generate instantaneous single-user CSV reports."
      },
      {
        title: "4. Multi-Tier Reputation & Badge Engine",
        desc: "Automatic reputation progression (Bronze → Silver → Gold → Platinum), paired with administrative Early Tester (first 25 onboarding users) and Verified Tester credentials."
      },
      {
        title: "5. Multi-Account SMTP Auto-Failover Engine",
        desc: "Developed a multi-account Gmail SMTP pool with automatic fallback for account verification OTPs, password reset OTPs, and reliable email delivery."
      },
      {
        title: "6. Progressive Web App & Public Telemetry",
        desc: "Includes PWA support, native mobile installation, service worker caching, responsive mobile experience, and an unauthenticated aggregate homepage statistics endpoint."
      }
    ],
    links: [
      { label: "Live Demo", url: "https://arktest-beta.vercel.app/" },
      { label: "LinkedIn Page", url: "https://www.linkedin.com/company/arktest-beta/" }
    ]
  };

  const flagshipProjects: Project[] = [flagshipProject, vnisharProject];

  const aiProjects: Project[] = [
{
      title: "VOLTAR",
      isMajor: true,
      category: "Native Android • Battery Diagnostics • Systems Engineering",
      tech: "Kotlin 2.0, Jetpack Compose, Material 3, Clean Architecture + MVVM, Room DB, WorkManager, Canvas Charts",
      image: "/images/voltar.png",
      desc: "Engineered a production-quality, local-first Android battery intelligence platform designed to eliminate fabricated battery health percentages common in commercial utility apps. VOLTAR computes genuine battery wear through repeated differential charge integrals (ΔQ / ΔSoC) with strict thermal bounding (10°C–45°C) and noise rejection. Features an Apple-inspired glassmorphic design system in Jetpack Compose, dynamic circular health gauges, real-time Charging Lab telemetry (V × I wattage), and multi-day progressive analysis (24h / 7d / 14d milestones).",
      link: "https://github.com/aryansingh0777raghav/VOLTAR/releases/latest",
      github: "https://github.com/aryansingh0777raghav/VOLTAR",
      role: "Platform Architect & Lead Engineer (Aryan Singh)",
      year: "2026",
      tagline: "Real Battery Intelligence. No Fake Numbers.",
      coreVision: "VOLTAR was engineered to restore scientific integrity to Android battery telemetry. Unlike commercial utilities that hallucinate battery health through arbitrary percentages and aggressive ad tracking, VOLTAR functions as an uncompromising, local-first systems laboratory. Operating entirely offline without root privileges, it records raw hardware coulomb charge counters, evaluates differential charge integrals (ΔQ / ΔSoC) strictly within stable 10°C–45°C thermal windows, and presents live laboratory telemetry through an Apple-grade glassmorphic interface.",
      metrics: [
        { label: "ΔQ / ΔSoC Integral", desc: "Mathematical wear estimation via Coulomb counter integration with strict 10°C–45°C thermal noise filtering." },
        { label: "Zero Root • 100% Offline", desc: "Private local Room SQLite database with zero analytics, telemetry tracking, or external network requests." },
        { label: "12.9 MB Production APK", desc: "ProGuard & R8 whole-program optimization achieving an ultra-lean footprint with zero bloat." },
        { label: "3 Persistent Themes", desc: "Apple-grade Light (#F5F6F8), Obsidian Dark (#080808), and dynamic system-synchronized theme engine." }
      ],
      techStack: [
        { name: "Kotlin 2.0 & Jetpack Compose", desc: "Declarative UI layer engineered with Apple-inspired glassmorphism, dynamic circular health gauges, and 120 FPS fluid transitions." },
        { name: "Clean Architecture + MVVM", desc: "Strict domain layer isolation, reactive StateFlow & Coroutines streams, and testable repository abstractions." },
        { name: "Charge Counter Integral (ΔQ / ΔSoC)", desc: "Physics-grounded capacity algorithm using hardware charge counters with noise rejection and thermal window bounding." },
        { name: "Local Room SQLite & DataStore", desc: "Zero-telemetry persistence storing individual charging sessions, voltage curves, and persistent user configuration." },
        { name: "Android WorkManager", desc: "Battery-efficient background scheduler sampling hardware telemetry and health progression without CPU wake-locks." },
        { name: "Charging Lab & Custom Canvas", desc: "Sub-second real-time wattage (V × I) rendering and dynamic charging curves drawn via low-overhead Compose Canvas." }
      ],
      features: [
        { title: "1. Authentic Mathematical Wear Estimation (ΔQ / ΔSoC)", desc: "Eliminates fabricated percentages common in utility apps by integrating hardware Coulomb counters (ΔQ) across precise state-of-charge intervals (ΔSoC) under strict 10°C–45°C thermal constraints." },
        { title: "2. Real-Time Charging Lab Telemetry", desc: "Live sub-second wattage (V × I) calculation, charging protocol identification (AC Fast / Standard / Wireless), temperature threshold alerts, and instant voltage stabilization metrics." },
        { title: "3. Progressive Multi-Day Health Confidence Analysis", desc: "Progresses through 24-hour, 7-day, 14-day, and 30-day confidence milestones to build mathematically verified health indices rather than guessing on initial launch." },
        { title: "4. Apple-Grade Light & Obsidian Dark Glassmorphism", desc: "Bespoke design system featuring Apple-grade Light theme (default #F5F6F8), Obsidian Dark (#080808), high-contrast accessibility, and fluid circular health gauges." },
        { title: "5. Zero Root Required & 100% Offline Sovereignty", desc: "Reads standard Android hardware APIs without requiring root exploits or intrusive permissions; zero cloud telemetry ensures 100% sovereign user data." },
        { title: "6. Production Engineering & 12.9 MB Footprint", desc: "Heavily optimized via ProGuard and R8 whole-program optimization, dead code elimination, and vector asset rasterization to deliver a lightweight 12.9 MB APK." }
      ],
      links: [
        { label: "View on GitHub", url: "https://github.com/aryansingh0777raghav/VOLTAR" },
        { label: "Download Production APK (v1.0.0)", url: "https://github.com/aryansingh0777raghav/VOLTAR/releases/latest" },
        { label: "Technical Whitepaper / Architecture", url: "https://github.com/aryansingh0777raghav/VOLTAR#readme" }
      ]
    },
{
      title: "ArCV",
      isMajor: true,
      category: "Local-First Systems & Sovereign NLP",
      tech: "Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Dexie.js (IndexedDB), BYOK Groq AI (Llama 3.3), PWA",
      image: "/images/arcv.png",
      desc: "An independent, 100% local-first career intelligence platform and sovereign document craftsmanship engine. Built with Next.js 15 and Dexie.js to dismantle predatory subscription paywalls and candidate telemetry trackers. Features 12 millimeter-accurate vector ATS templates, an in-browser deterministic NLP scoring pipeline (Google XYZ formula), BYOK Groq AI (Llama 3.3 70B/8B), and air-gapped offline PWA capability with $0 recurring cloud costs.",
      link: "https://ar-cv.vercel.app/",
      role: "Creator & Lead Platform Architect",
      year: "2026",
      tagline: "Local-First Career Architecture & Sovereign Document Intelligence",
      coreVision: "Born out of frustration with predatory SaaS resume builders that hold career credentials behind recurring paywalls and track candidates across third-party telemetry databases, ArCV re-architects career documentation from first principles: zero cloud database dependencies, 100% on-device privacy, millimeter-accurate A4 vector print fidelity, and deterministic client-side ATS scoring.",
      metrics: [
        { label: "0 KB Cloud Telemetry", desc: "100% on-device privacy; zero personal career data or resume logs transmitted to remote backends." },
        { label: "$0.00 / mo Server Cost", desc: "Pure client-side Dexie.js IndexedDB architecture with reactive hooks eliminating recurring database bills." },
        { label: "100% Air-Gapped Offline", desc: "Progressive Web App with complete offline writing guide and local natural language scoring." },
        { label: "12 Editorial ATS Layouts", desc: "Millimeter-accurate 210mm × 297mm vector print fidelity strictly calibrated with @media print CSS rules." }
      ],
      techStack: [
        { name: "Next.js 15 & React 19", desc: "Modern App Router architecture featuring static page pre-rendering, instantaneous routing, and zero runtime layout shifts." },
        { name: "Dexie.js (Client-Side IndexedDB)", desc: "Enterprise-grade reactive database layer managing multi-resume workspaces, version snapshots, job descriptions, and ATS audit reports on-device." },
        { name: "Client-Side NLP & ATS Tokenizer", desc: "In-browser natural language processing extracting n-grams, identifying missing domain competencies, and scoring bullet points via the Google XYZ formula." },
        { name: "BYOK Sovereign Groq AI", desc: "Optional zero-telemetry LLM copilot (Llama 3.3 70B & 8B) with local client-side key storage and offline writing guide fallback." },
        { name: "Vector Print Media Engine", desc: "Advanced @media print CSS rules enforcing millimeter-precise A4 pagination (210mm × 297mm) with break-inside: avoid typography protection." },
        { name: "Progressive Web App (PWA)", desc: "Service Worker offline caching, Day & Night monogram icon suites, phone-first bottom thumb action dock, and auto-scaling A4 preview containers." }
      ],
      features: [
        { title: "1. 100% Local-First IndexedDB Persistence ($0 Server Cost)", desc: "Built on Dexie.js and client-side IndexedDB with reactive hooks (dexie-react-hooks). Resumes, version snapshots, job descriptions, and ATS audit reports live entirely on the user's hardware. Enables .arcv structured JSON backups with instant disaster recovery." },
        { title: "2. 12 Vector-Calibrated Editorial ATS Templates", desc: "Engineered 12 typographical layouts blending Apple Newsroom, Financial Times, and NYT broadsheet standards with Swiss modernist grids. Calibrated with @media print CSS (210mm × 297mm) to guarantee zero awkward page splits and 100% vector-sharp PDFs." },
        { title: "3. Deterministic Client-Side ATS NLP Engine", desc: "Implemented an in-browser natural language processing pipeline that tokenizes job postings, extracts n-grams, evaluates critical missing competencies, and scores bullet points against the Google XYZ formula (Accomplished [X] as measured by [Y], by doing [Z])." },
        { title: "4. Bring-Your-Own-Key (BYOK) Sovereign AI Copilot", desc: "Equipped with optional Groq API integration (Llama 3.3 70B & 8B). API keys are stored exclusively in the browser's localStorage and communicated directly over HTTPS, supplemented by an exhaustive offline writing guide." },
        { title: "5. PWA & Mobile-First Responsive Ergonomics", desc: "Integrated Service Worker offline caching, Web App Manifest with Day & Night monogram icon suites, a phone-first bottom thumb action dock, swipeable section selectors, and auto-scaling A4 preview containers." },
        { title: "6. Zero-Data-Leak Privacy Architecture", desc: "Eliminates the cloud paywall trap and surveillance databases. High-leverage candidate data (salaries, phone numbers, patents, milestones) remains sovereign on your physical machine." }
      ],
      links: [
        { label: "Live Platform", url: "https://ar-cv.vercel.app/" }
      ]
    },
{
      title: "ArPose.",
      isMajor: true,
      category: "AI Computer Vision & Photography PWA",
      tech: "Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, WebRTC Camera, IndexedDB, BYOK Vision AI, PWA",
      image: "/images/arpose.jpg",
      desc: "AI-powered photography companion and monochrome pose discovery PWA engineered for smartphone creators. Features 51 curated editorial poses with step-by-step body geometry, a live WebRTC viewfinder with translucent pose ghost overlays and gyroscope horizon tilt, a client-side HTML5 Canvas computer vision pixel analyzer, IndexedDB Studio Roll capture storage, and optional BYOK multimodal Vision AI (Groq Llama 4 Vision, Gemini, GPT-4o) with 100% offline fallback.",
      github: "https://github.com/aryansingh0777raghav/ArPose",
      role: "Creator & Lead Platform Architect (Aryan Singh)",
      year: "2026",
      tagline: "Every Pose Has a Story. — AI-Powered Photography & Pose Discovery PWA",
      coreVision: "ArPose. was architected to eliminate smartphone photography awkwardness without paywalls, accounts, or cloud lock-in. Designed around a high-contrast monochrome editorial system, it unites 51 curated pose blueprints, a live WebRTC viewfinder with translucent reference ghost alignment, deterministic Canvas pixel computer vision, and optional Bring-Your-Own-Key (BYOK) multimodal AI direction—while running 100% offline via IndexedDB and Service Worker caching.",
      metrics: [
        { label: "51+ Curated Poses", desc: "Editorial monochrome library across 12+ categories with step-by-step posture, hand, and camera angle cues." },
        { label: "Live WebRTC Ghosting", desc: "Real-time translucent reference overlay with opacity, scale (0.6x–1.4x), mirror flip, and horizon tilt." },
        { label: "Dual Vision Pipeline", desc: "Optional BYOK Vision AI (Groq Llama 4 / Gemini / GPT-4o) paired with an offline Canvas pixel analyzer." },
        { label: "100% Local-First PWA", desc: "IndexedDB Studio Roll captures, custom collections, JSON backup portability, and zero telemetry." }
      ],
      techStack: [
        { name: "Next.js 14 & TypeScript", desc: "Strict-mode App Router architecture delivering instant navigation, responsive layouts, and API route orchestration (/api/analyze-pose)." },
        { name: "WebRTC Camera & Pose Ghosting", desc: "Direct navigator.mediaDevices.getUserMedia viewfinder with front/back camera switching, torch, EV trim (0.75x–1.30x), Rule of Thirds/Golden Ratio grids, and dual Color + B&W capture." },
        { name: "BYOK Multimodal Vision AI", desc: "Supports Groq (Llama 4 Scout/Maverick 17B Vision, Qwen 3.8 27B), OpenAI (GPT-4o), Google Gemini (3.8/2.5/2.0 Flash), and custom endpoints with localStorage-only keys." },
        { name: "Offline Canvas Pixel Vision", desc: "Client-side 128×128 Rec. 709 pixel analysis engine inspecting luminance, lighting direction, contrast std-dev, framing, and subject center-of-mass." },
        { name: "IndexedDB Studio Roll & Storage", desc: "Custom arpose_studio_db IndexedDB store bypassing the 5MB localStorage ceiling for high-resolution Color & B&W captures, plus JSON export/import." },
        { name: "Procedural Web Audio & PWA", desc: "Zero-asset Web Audio API shutter & countdown synthesis paired with Service Worker stale-while-revalidate caching and 4 PWA home shortcuts." }
      ],
      features: [
        { title: "1. 51-Pose Monochrome Discovery Library", desc: "Filterable editorial catalog spanning Men & Women categories (Casual, Streetwear, Formal, Traditional, Portrait, Mirror Selfie, Couple, etc.) with difficulty tiers, Pose of the Day spotlight, and Ctrl+K global command search." },
        { title: "2. Live WebRTC Viewfinder & Translucent Ghost Overlay", desc: "Align poses in real time using a translucent reference overlay with adjustable opacity, 0.6x–1.4x scaling, horizontal mirror flip, gyroscope horizon tilt indicator, countdown timers, and collapsible coaching cues." },
        { title: "3. Attach Custom Pose (+ AI Reverse-Engineering)", desc: "Upload any reference image from your device to reverse-engineer posture, hand placement, lens height, and lighting into step-by-step instructions via BYOK Vision AI or offline Canvas pixel analysis." },
        { title: "4. AI Photography Director & Photo Vision Critique", desc: "On-demand outfit/setting pose direction and post-shoot Studio Roll critique scoring body alignment, headroom framing, and lighting contrast—all 100% functional offline or enhanced with BYOK Vision LLMs." },
        { title: "5. IndexedDB Studio Roll & Collections Portability", desc: "Dual-save Color and high-contrast monochrome B&W captures into local IndexedDB Studio Roll with JPG export, Web Share, custom pose collections, and full .json library backup/restore." },
        { title: "6. Zero-Telemetry Privacy & Installable PWA", desc: "Zero mandatory accounts or tracking databases; BYOK API keys never leave localStorage except directly to the selected model endpoint, backed by Service Worker offline resilience." }
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/aryansingh0777raghav/ArPose" },
        { label: "Architecture & README", url: "https://github.com/aryansingh0777raghav/ArPose#readme" }
      ]
    },
{
      title: "ArBattery",
      isMajor: true,
      category: "Android Application / IoT & Hardware Integration",
      tech: "Kotlin 1.9+, Jetpack Compose, Material 3, Bluetooth GATT, Ktor Server, Room DB, Glance",
      image: "/images/arbattery.png",
      desc: "Universal device battery monitor and local telemetry hub for Android. Enables real-time battery and charging status monitoring across smartwatches, secondary tablets, and accessories from a single central smartphone dashboard. Engineered on strict local-first and privacy-first principles using Bluetooth Low Energy (BLE GATT) and encrypted local Wi-Fi with zero cloud dependencies.",
      github: "https://github.com/aryansingh0777raghav/ArBattery",
      tagline: "Universal Device Battery Monitor & Local Telemetry Hub",
      coreVision: "ArBattery is a native Android utility ecosystem created to solve multi-device battery fragmentation: monitoring the battery levels and charging states of nearby smartwatches, secondary tablets, and accessories from a single central smartphone dashboard. The application is engineered on strict local-first and privacy-first principles: no user accounts, registration, or logins required; zero cloud servers or telemetry collection; and all hardware communication occurring directly over Bluetooth Low Energy (BLE) or encrypted local Wi-Fi with genuine hardware telemetry.",
      metrics: [
        { label: "100% Local-First", desc: "Zero cloud servers or remote tracking; all telemetry stays on-device over BLE and encrypted local LAN." },
        { label: "14 Decoupled Modules", desc: "Clean modular Gradle architecture separating Hub (:app), Companion (:companion), Core drivers, and Feature layers." },
        { label: "0x180F GATT Standard", desc: "Direct Bluetooth SIG Battery Service discovery and live characteristic telemetry with built-in diagnostic tools." },
        { label: "3 Glance Widgets", desc: "Battery-conservative home screen widgets (2x1, 4x2, 4x3) powered by Jetpack Glance and WorkManager sync." }
      ],
      techStack: [
        { name: "Kotlin 1.9+ & Jetpack Compose", desc: "Powers the declarative UI with Material 3 styling and custom Samsung One UI inspired design components." },
        { name: "Bluetooth Low Energy & GATT", desc: "Native BluetoothLeScanner and BluetoothGatt callback pipelines auto-connecting to UUID 0x180F Battery Services and 0x2A19 level characteristics." },
        { name: "Embedded Ktor Server & Client", desc: "High-performance local HTTP server (port 8443) enabling authenticated QR code & 6-digit numeric PIN companion pairing." },
        { name: "Cellular CLAT / RFC 7335 Filter", desc: "Custom network interface filter in NetworkUtils isolating genuine local Wi-Fi subnets from mobile carrier 192.0.0.x interfaces." },
        { name: "Room Database & DataStore", desc: "Local-first persistence for device registrations, telemetry history logs, and configurable low-battery alert thresholds." },
        { name: "Jetpack Glance & WorkManager", desc: "Multi-size Android home screen widgets (2x1, 4x2, 4x3) updated via battery-efficient periodic background workers." }
      ],
      features: [
        { title: "1. 14-Module Decoupled Architecture", desc: "Modular architecture separating Hub (:app), Tablet Companion (:companion), Core infrastructure (:core:bluetooth, :core:network, :core:database, :core:common, :core:designsystem, :core:device), and Feature modules (:feature:dashboard, :feature:discovery, :feature:pairing, :feature:device_details, :feature:history, :feature:settings, :widget)." },
        { title: "2. BLE GATT Battery Service & Diagnostic Tool", desc: "Native BluetoothLeScanner and BluetoothGatt pipelines auto-reading standard SIG Battery Service (UUID 0x180F) and Level Characteristic (UUID 0x2A19), plus deep GATT diagnostics tested with wearables like Hammer Ace." },
        { title: "3. Local Wi-Fi Pairing with RFC 7335 Carrier Filtering", desc: "Embedded Ktor server (port 8443) on primary phone with QR/PIN pairing. Solved cellular interface routing bugs by engineering custom CLAT (RFC 7335 / rmnet) filtering to prioritize real Wi-Fi LAN subnets." },
        { title: "4. Multi-Form Factor Jetpack Glance Widgets", desc: "Native Android home screen widgets in Compact (2x1), Multi-device (4x2), and Detailed (4x3) layouts with WorkManager periodic sync to conserve device battery." },
        { title: "5. Local Historical Analytics & Threshold Alerts", desc: "Stores battery discharge curves and charging cycle timestamps in local Room DB with background notifications when any paired device drops below configurable thresholds." },
        { title: "6. Multi-Platform Hardware Compatibility", desc: "Tested and verified across Samsung Galaxy A36 5G (Hub), Samsung Galaxy Tab A 8.0 (Companion), Hammer Ace Smartwatch (BLE GATT), and Windows 11 desktop nodes." }
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/aryansingh0777raghav/ArBattery" },
        { label: "Hub & Companion Source", url: "https://github.com/aryansingh0777raghav/ArBattery" }
      ]
    },
{
      title: "ArType",
      isMajor: true,
      category: "AI Android Assistant",
      tech: "Kotlin, Jetpack Compose, Material 3, Groq API, Android Accessibility Service",
      image: "/images/artype.png",
      desc: "A lightweight AI-powered Android writing assistant that works alongside any existing keyboard instead of replacing it. Using Android Accessibility Services, a floating overlay, and Groq AI, ArType enables multilingual voice typing, AI text improvement, smart replies, and text rewriting.",
      github: "https://github.com/aryansingh0777raghav/ArType",
      tagline: "AI Writing Assistant for Every Keyboard",
      coreVision: "ArType is a privacy-first Android application built with Kotlin and Jetpack Compose. Instead of replacing the user's keyboard, it acts as an intelligent AI layer over existing keyboards such as Gboard, Samsung Keyboard, and SwiftKey. It combines Android Accessibility Services, multilingual speech recognition, and Groq AI to deliver fast, secure, and context-aware writing assistance across all apps.",
      techStack: [
        { name: "Kotlin 2.0 & Jetpack Compose", desc: "Powers the premium Material 3 user interface with responsive layouts and fluid animations." },
        { name: "Android Accessibility Service", desc: "Integrates deep system-level overlays and text detection to inject and rewrite text in active fields." },
        { name: "Groq Cloud API", desc: "Leverages fast LLM inference to provide instant voice typing transcription and context-aware rewriting." },
        { name: "SpeechRecognizer", desc: "Handles bilingual/multilingual voice input for English, Hindi, and Hinglish with automatic punctuation." },
        { name: "EncryptedSharedPreferences", desc: "Secures user-provided Groq API keys locally using Android Keystore hardware encryption." }
      ],
      features: [
        { title: "Floating AI Bubble Overlay", desc: "Displays an intuitive floating shortcut bubble when text input fields gain focus." },
        { title: "Multilingual Voice Typing", desc: "Dictate naturally in English, Hindi, or Hinglish with automatic punctuation formatting." },
        { title: "Smart Contextual Replies", desc: "Generates three relevant, situation-specific reply suggestions based on active text context." },
        { title: "Seven Versatile Rewrite Modes", desc: "Fix Grammar, Professional, Friendly, Formal, Casual, Shorter, and Longer rewrite modes." },
        { title: "Bring Your Own API Key (BYOK)", desc: "Direct client-to-API communication with Groq without intermediate servers, keeping data private." }
      ],
      links: [
        { label: "Source Code", url: "https://github.com/aryansingh0777raghav/ArType" },
        { label: "Download APK", url: "https://github.com/aryansingh0777raghav/ArType/releases" }
      ]
    },
{
      title: "SaveAlly.",
      isMajor: true,
      category: "Full-Stack / PWA / AI / Local-First",
      tech: "React, TypeScript, Vite, Tailwind CSS, IndexedDB, PWA / Service Workers, Node.js, Groq AI",
      image: "/images/saveally.png",
      desc: "SaveAlly. is an elegant, privacy-first personal memory for the internet that allows users to save articles, products, videos, recipes, and ideas without accounts or central tracking. Engineered as an installable PWA acting as an Android Web Share Target with client-side Service Worker request interception, local-first IndexedDB persistence, a custom serverless metadata extraction pipeline (zero third-party CORS proxies), and BYOK Groq AI natural language search with dynamic multi-model discovery.",
      link: "https://saveally.vercel.app",
      role: "Creator & Full-Stack Architect",
      tagline: "Privacy-first personal memory for the internet with Android Web Share Target PWA & Groq AI",
      coreVision: "SaveAlly. is designed as an uncompromising privacy-first personal knowledge vault. By uniting the Android Web Share Target API with client-side Service Worker request interception, local IndexedDB persistence, a serverless OpenGraph metadata extraction pipeline, and BYOK Groq AI semantic natural language search, SaveAlly. delivers an effortless capture experience with 100% data sovereignty.",
      metrics: [
        { label: "100% Local Privacy", desc: "Zero accounts or tracking; all bookmarks and collections persist on-device via IndexedDB." },
        { label: "Android Share Target", desc: "Saves links directly from any mobile app via the Android native share sheet." },
        { label: "Zero 3rd-Party Proxies", desc: "Custom serverless OpenGraph extraction pipeline with smart heuristic fallbacks." },
        { label: "BYOK Groq AI", desc: "Semantic natural language search, dynamic model discovery, and smart auto-tagging." }
      ],
      techStack: [
        { name: "React, TypeScript & Vite", desc: "High-performance reactive frontend with strictly typed contracts and instantaneous state hydration." },
        { name: "PWA & Service Worker Share Target", desc: "Android Web Share Target manifest with client-side Service Worker request interception for 1-tap saving from any app." },
        { name: "IndexedDB Local-First Persistence", desc: "Enterprise-grade client-side key-value database storing all items, custom collections, and search indexes on-device." },
        { name: "Node.js Serverless Metadata Pipeline", desc: "Custom serverless extraction pipeline capturing OpenGraph titles, descriptions, favicons, and hero images without third-party CORS proxies." },
        { name: "Groq Cloud AI (BYOK Multi-Model)", desc: "Natural language semantic querying, smart content auto-tagging, and dynamic multi-model catalog discovery." },
        { name: "Tailwind CSS Design System", desc: "Warm editorial aesthetic with warm paper palettes, fluid responsive grids, and clean visual cards." }
      ],
      features: [
        { title: "Android Web Share Target & Service Worker", desc: "Install as a PWA on Android to save links from any browser or social app directly through the native system share sheet." },
        { title: "100% Local-First Privacy & IndexedDB", desc: "All saves, collections, notes, and metadata reside exclusively on your physical device with zero central telemetry or tracking." },
        { title: "BYOK Groq AI Natural Language Search", desc: "Ask questions or query saves using everyday language (e.g. 'find design articles from last week') powered by ultra-fast Groq LLM inference." },
        { title: "Custom Serverless Metadata Extraction", desc: "Extracts rich OpenGraph previews, site icons, and summaries directly with zero third-party proxy privacy leaks." },
        { title: "1-Click JSON Portability & Duplicate Cleaner", desc: "Full JSON backup import/export capabilities paired with automated URL normalization and duplicate link detection." }
      ],
      links: [
        { label: "Live Platform", url: "https://saveally.vercel.app" }
      ]
    },
{
      title: "ArVerse OS",
      isMajor: true,
      category: "Web OS & Virtual Environment",
      tech: "React, Tailwind CSS, Vite, Framer Motion, Context API, AI",
      image: "/images/ArVerse.png",
      desc: "A next-generation virtual OS simulator running entirely in the browser. It features a complete window manager, customizable wallpapers, booting and lock screens, spotlight search, application switcher, and a custom AI assistant brain (ArKon Brain) for intelligent system-wide automation.",
      github: "https://github.com/aryansingh0777raghav/ArVerse-OS",
      tagline: "The AI-Powered Virtual Operating System.",
      coreVision: "ArVerse OS is a next-generation virtual OS simulator running entirely in the browser. It features a complete window manager, customizable wallpapers, booting and lock screens, spotlight search, application switcher, and a custom AI assistant brain (ArKon Brain) for intelligent system-wide automation and focus mode management.",
      techStack: [
        { name: "React & Context API", desc: "Handles overall state machine, workspace environments, and theme configurations." },
        { name: "Tailwind CSS & Framer Motion", desc: "Powers the premium glassmorphism layouts, workspace transitions, and window animations." },
        { name: "Virtual OS Shell", desc: "Booting sequence, lock screens, and custom desktop control center configurations." },
        { name: "ArKon Brain", desc: "AI assistant core integration designed for task tracking and voice spotlight automation queries." }
      ],
      features: [
        { title: "Virtual OS Desktop Shell", desc: "Complete desktop environment with BootScreen, LockScreen, top MenuBar, application Dock, and Control Center." },
        { title: "Window Management System", desc: "Supports running multiple apps simultaneously in draggable, resizable, and minimizable windows with AppSwitcher." },
        { title: "ArKon Brain Integration", desc: "Integrated AI logic that processes user requests and assists with focus mode controls and system settings." },
        { title: "Spotlight Search Overlay", desc: "Quick launcher triggerable via shortcut (Ctrl+K) to search apps, execute shell queries, or ask AI." }
      ],
      links: [
        { label: "Source Code", url: "https://github.com/aryansingh0777raghav/ArVerse-OS" },
        { label: "Walkthrough", url: "https://github.com/aryansingh0777raghav/ArVerse-OS#readme" }
      ]
    },
{
      title: "ArLip (AI Shorts Generator)",
      isMajor: true,
      category: "AI Media Automation",
      tech: "React, FastAPI, Groq API, FFmpeg, yt-dlp, Python, Whisper AI, SQLite",
      image: "/images/ArLip.png",
      desc: "A production-ready, full-stack web application that downloads landscape YouTube videos and automatically transcribes, analyzes, trims, and center-crops them into multiple 9:16 viral vertical Shorts with burned-in subtitles.",
      github: "https://github.com/aryansingh0777raghav/ArLip",
      tagline: "Automated Shorts. Viral Reach.",
      coreVision: "ArLip is a production-ready, full-stack web application designed for content creators. It automates the entire pipeline of turning long-form landscape YouTube videos into engaging, TikTok-style vertical shorts with styled subtitles and viral metadata.",
      techStack: [
        { name: "React (Vite)", desc: "Interactive frontend dashboard and vertical video player UI." },
        { name: "FastAPI (Python)", desc: "High-performance backend API and background processing worker." },
        { name: "Groq Cloud API", desc: "Whisper-v3 for ultra-fast transcription and Llama-3.3-70b for viral moment analysis." },
        { name: "FFmpeg & OpenCV", desc: "Subprocess engine for video trimming, center-cropping, and burning custom animated subtitles." }
      ],
      features: [
        { title: "Automated Download & Stream Extraction", desc: "Extracts combined video and audio streams directly from any landscape YouTube URL via yt-dlp." },
        { title: "Ultra-Fast Transcription", desc: "Converts audio files using the high-performance Groq Whisper API with word-level timestamps." },
        { title: "AI Moment & Virality Analysis", desc: "Uses Groq Llama-3.3-70b in JSON mode to isolate the most engaging hooks and takeaways." },
        { title: "TikTok-Style Burned-in Subtitles", desc: "Automatically creates word-grouped subtitles and burns them onto the video with viral creator styling." }
      ],
      links: [
        { label: "Source Code", url: "https://github.com/aryansingh0777raghav/ArLip" },
        { label: "Walkthrough", url: "https://github.com/aryansingh0777raghav/ArLip#readme" }
      ]
    },
{
      title: "ArFt (Frontend Sandbox)",
      isMajor: true,
      category: "AI Code Editor & Sandbox",
      tech: "React, Vite, Groq API, Monaco Editor, JSZip, IndexedDB, Native Filesystem API",
      image: "/images/ArFt.png",
      desc: "A browser-based AI frontend development IDE and playground featuring a virtual file system (VFS), Monaco editor, multi-device live preview, local IndexedDB persistence, file directory importing via Native Filesystem APIs, and an integrated AI website builder.",
      github: "https://github.com/aryansingh0777raghav/ArFt",
      tagline: "The AI-Powered Frontend Sandbox.",
      coreVision: "ArFt is a browser-based AI frontend development IDE and playground featuring a virtual file system (VFS), Monaco code editor integration, responsive multi-device preview, local IndexedDB persistence, file directory importing via Native Filesystem APIs, and an integrated AI agent (powered by Groq Llama models).",
      techStack: [
        { name: "React (Vite)", desc: "Interactive frontend sandbox dashboard and device preview control." },
        { name: "Monaco Code Editor", desc: "Tabbed programming workspace with live syntax highlighting and auto-formatting." },
        { name: "Groq Cloud API", desc: "Uses Llama-3.3-70b-versatile for code generation, explanation modes, and real-time refactoring." },
        { name: "Native Filesystem API", desc: "Allows importing entire local folder hierarchies via window.showDirectoryPicker()." }
      ],
      features: [
        { title: "AI Website Builder", desc: "Instantly generates complete frontend landing pages from natural language prompts using Groq Llama-3.3-70b." },
        { title: "Interactive Live Preview", desc: "Sandbox that renders changes in real time with desktop, tablet, and mobile viewport controls." },
        { title: "Directory Import", desc: "Bypasses browser sandboxing to open, load, and edit entire local folder hierarchies." },
        { title: "IndexedDB Workspace", desc: "Automatically saves and loads projects locally to allow offline work across browser sessions." }
      ],
      links: [
        { label: "Source Code", url: "https://github.com/aryansingh0777raghav/ArFt" },
        { label: "Walkthrough", url: "https://github.com/aryansingh0777raghav/ArFt#readme" }
      ]
    },
{
      title: "ArCh (Aryan Search Engine)",
      isMajor: true,
      category: "Perplexity-Style AI Engine",
      tech: "Electron.js, FastAPI, Groq API, Vosk STT, Piper TTS, Python, AI, Desktop",
      image: "/images/arch.png",
      desc: "A premium, Perplexity-style AI-powered desktop search engine that searches the web in real-time, extracts main article contexts, and compiles cited AI summaries—100% free of paid search API dependencies.",
      github: "https://github.com/aryansingh0777raghav/ArCh",
      tagline: "Search Smarter. Think Faster.",
      coreVision: "A premium, Perplexity-style AI-powered desktop search engine that compiles cited AI summaries in real-time. It completely bypasses paid search API dependencies by utilizing custom concurrent scraping.",
      techStack: [
        { name: "Electron.js", desc: "Desktop app shell and glassmorphism interface." },
        { name: "FastAPI (Python)", desc: "High-performance backend API service." },
        { name: "Groq API (Llama-3.3-70b)", desc: "Ultra-fast LLM inference for cited summaries." },
        { name: "BeautifulSoup4 & aiohttp", desc: "Custom concurrent async web scraper." },
        { name: "Vosk STT & Piper TTS", desc: "Offline, local Speech-to-Text translation and Text-to-Speech narration." }
      ],
      features: [
        { title: "Custom Web Crawler", desc: "Bypasses paid search APIs by scraping DuckDuckGo, fetching top target pages concurrently, and cleaning ads to build rich context." },
        { title: "Offline Speech-to-Text (STT)", desc: "Local microphone recording with Vosk models for high voice transcription accuracy." },
        { title: "Offline Text-to-Speech (TTS)", desc: "Narrates search summaries using local Piper ONNX voices (US English & Hindi)." },
        { title: "Bilingual & Hands-Free", desc: "Supports voice inputs in both English and Hindi with automatic spoken narration." }
      ],
      links: [
        { label: "Source Code", url: "https://github.com/aryansingh0777raghav/ArCh" },
        { label: "Walkthrough", url: "https://github.com/aryansingh0777raghav/ArCh#readme" }
      ]
    },
{
      title: "Solexplain AI",
      isMajor: false,
      category: "Web3 Transaction Parser",
      tech: "TypeScript, Solana Web3.js, OpenAI API, React, Tailwind CSS",
      image: "/images/solexplain.png",
      desc: "An AI-powered Web3 tool that decodes complex, low-level Solana blockchain transactions into simple, plain human-readable summaries, protecting users from malicious drains and phishing.",
      github: "https://github.com/aryansingh0777raghav/solexplain-ai",
      tagline: "Understand Your Transactions. Simplify Web3.",
      coreVision: "Solexplain AI decodes complex, low-level Solana blockchain transactions into simple, plain English summaries, protecting users from malicious drains and phishing.",
      techStack: [
        { name: "TypeScript", desc: "Strongly-typed frontend client logic." },
        { name: "Solana Web3.js", desc: "Ledger integration and transaction fetching." },
        { name: "OpenAI API", desc: "Generative transaction parsing and analysis." }
      ],
      features: [
        { title: "Transaction Decryption", desc: "Converts complex transaction instructions and logs into readable objects." },
        { title: "AI Risk Analysis", desc: "Scans transactions for known drainer patterns and security risks." },
        { title: "Human-Readable Summaries", desc: "Generates clear explanations of which tokens are moving in/out of the wallet." }
      ],
      links: [
        { label: "Source Code", url: "https://github.com/aryansingh0777raghav/solexplain-ai" }
      ]
    },
{
      title: "Personal AI Voice Assistant",
      isMajor: false,
      category: "Desktop Automation & Voice AI",
      tech: "Python, SpeechRecognition, Pyttsx3, OS / Subprocess",
      image: "/images/Voiceassistant.png",
      desc: "A voice-activated automation assistant built in Python that executes system commands, launches applications, monitors hardware health, and handles offline tasks using voice triggers.",
      tagline: "Automate Your Desktop. Control with Voice.",
      coreVision: "A voice-activated automation assistant built in Python that executes system commands, launches applications, and handles offline tasks using voice triggers.",
      techStack: [
        { name: "Python", desc: "Core logic and system automation scripts." },
        { name: "SpeechRecognition", desc: "Audio capture and speech interpretation." },
        { name: "Pyttsx3", desc: "Offline text-to-speech voice narration." }
      ],
      features: [
        { title: "Desktop Automation", desc: "Launch programs, open web links, take screenshots, and lock/shutdown PC." },
        { title: "System Monitoring", desc: "Queries system stats like battery life, CPU temperature, and active processes." },
        { title: "Extensible Commands", desc: "Add new commands easily by defining Python functions." }
      ]
    }
  ];

  const webProjects: Project[] = [
    {
      title: "CarHari",
      isMajor: true,
      category: "Automotive E-Commerce & Showroom CMS",
      tech: "Next.js 14 (App Router), TypeScript, Tailwind CSS, GitHub REST API, PWA, Sharp / WebP, Vercel",
      image: "/images/carhari.png",
      desc: "Modern automotive digital showroom and mobile inventory management platform engineered for Hari Govind Singh. Eliminates used-car broker friction through radical transparency, 150-point inspection badges, and 1-tap WhatsApp leads. Built with Next.js 14, an automated GitHub REST API serverless headless CMS with zero database hosting fees, dual bilingual Hindi/English PWA, and client-side WebP image compression.",
      link: "https://carhari.vercel.app",
      role: "Full-Stack Platform Architect & Developer (Built for Hari Govind Singh)",
      tagline: "Car Ki Chinta, Ab Hari. — Modern Automotive E-Commerce & Showroom Management",
      coreVision: "Conceived and engineered for my father, Hari Govind Singh, a respected automotive entrepreneur. The Indian pre-owned vehicle ecosystem is plagued by aggressive middlemen, opaque pricing, and paper-heavy workflows. CarHari provides a modern, high-trust digital storefront reflecting a 100% transparent approach, paired with an effortless bilingual mobile PWA portal allowing inventory management directly from any smartphone with zero ongoing database costs.",
      metrics: [
        { label: "₹0 / mo Database Cost", desc: "Serverless headless CMS utilizing GitHub REST API as a persistent version-controlled database with zero recurring fees." },
        { label: "< 150 kB WebP Assets", desc: "Automated on-device HTML5 Canvas and Sharp image compression pipeline preserving bandwidth on mobile networks." },
        { label: "100% Dual Bilingual", desc: "Seamless instant Hindi ↔ English toggle (हिंदी / English) custom-tailored for non-tech-savvy showroom operations." },
        { label: "1-Tap Lead Conversion", desc: "Pre-filled WhatsApp consultation direct-to-owner integration accelerating buyer trust and inquiry velocity." }
      ],
      techStack: [
        { name: "Next.js 14 (App Router & SSR)", desc: "Server Components, dynamic server-side rendering, and instant edge routing for optimal SEO and sub-second page loads." },
        { name: "TypeScript & Strict Schemas", desc: "End-to-end type-safe contracts for vehicle catalogs, pricing tiers, specifications, and API payloads." },
        { name: "GitHub REST API Headless CMS", desc: "Serverless JSON database architecture where inventory additions, edits, and deletions are committed directly to repository storage." },
        { name: "Bilingual Mobile PWA Portal", desc: "Progressive Web App with separate manifests for public buyers and the showroom manager with real-time Hindi/English localization." },
        { name: "Sharp & WebP Media Pipeline", desc: "Client-side image processing and serverless optimization keeping vehicle photo uploads lightweight on 4G/5G networks." },
        { name: "Tailwind CSS Luxury UI", desc: "Monochrome automotive aesthetic with high-contrast typography, 150-point inspection badges, and fluid responsive layouts." }
      ],
      features: [
        { title: "1. Serverless Headless CMS via GitHub API", desc: "Engineered an automated commit-based data pipeline where inventory updates, additions, and deletions are version-controlled directly in a repository—eliminating recurring database hosting costs while ensuring 100% auditability." },
        { title: "2. Tailored Bilingual PWA Manager Experience", desc: "Mobile-first admin interface specifically built for non-tech-savvy workflows with a real-time Hindi ↔ English toggle (हिंदी / English) and 1-tap camera upload pipeline." },
        { title: "3. High-Trust Buyer Storefront & 150-Point Check", desc: "Modern consumer storefront highlighting certified vehicle histories, non-accidental guarantees, transparent pricing, and instant vehicle search and filtering." },
        { title: "4. Direct 1-Tap WhatsApp Lead Generation", desc: "Integrated instant WhatsApp consultation buttons pre-filled with specific car models, specs, and stock IDs for immediate, broker-free negotiations." },
        { title: "5. On-Device WebP Image Compression Pipeline", desc: "Client-side Canvas & Sharp compression reducing multi-megabyte smartphone camera photos to under 150KB before committing to the repository." },
        { title: "6. Zero-Layout-Shift 100% Responsive Design", desc: "Meticulously optimized across ultra-compact 320px mobile screens up to 4K widescreen desktop monitors with strict layout stability." }
      ],
      links: [
        { label: "Live Showroom", url: "https://carhari.vercel.app" }
      ]
    },
    { 
      title: "Certilink (Credential & Verification Engine)", 
      isMajor: true,
      category: "Digital Credential & Verification",
      tech: "HTML5, Modern CSS, JavaScript ES6, LocalStorage API, Hash Verification",
      desc: "A specialized digital verification engine and credential repository designed for hosting, indexing, and validating verified academic and industry certifications with instant verification links and interactive preview modals.", 
      image: "/images/Certilink.png",
      link: "https://aryansingh0777raghav.github.io/certilink/",
      github: "https://github.com/aryansingh0777raghav/certilink",
      tagline: "Cryptographic Credential Indexing & Verification Engine",
      coreVision: "Certilink provides a decentralized, clean digital showcase for academic and professional certifications, guaranteeing quick credential discovery and instant high-res audit validation.",
      modalHighlights: [
        { title: "Instant Verification Engine", desc: "Allows direct verification lookups for certificates, IDs, and achievement credentials." },
        { title: "High-Resolution Modal Previews", desc: "Interactive image viewer for training diplomas, grade cards, and academic honours." }
      ]
    },
    { 
      title: "3D Concept Portfolio", 
      isMajor: false,
      category: "Interactive 3D Frontend",
      tech: "React, Three.js, Canvas, Tailwind CSS",
      desc: "A 3D Concept Portfolio project showcasing creative interactive web capabilities and spatial canvas rendering.", 
      image: "/images/3D-Portfolio.png",
      link: "https://aryansingh0777raghav.github.io/3D-Concept-Portfolio-project/",
      github: "https://github.com/aryansingh0777raghav/3D-Concept-Portfolio-project" 
    },
    { 
      title: "Scrollytelling Portfolio", 
      isMajor: false,
      category: "Cinematic Web Experience",
      tech: "React, Framer Motion, Tailwind CSS, Lenis Scroll",
      desc: "Premium cinematic scrollytelling portfolio with smooth hardware-accelerated scrolling and high-end animations.", 
      image: "/images/Scrollytelling.png",
      github: "https://github.com/aryansingh0777raghav/Scrollytelling-Portfolio-of-Aryan-Singh" 
    },
    { 
      title: "Chess Web Game", 
      isMajor: false,
      category: "Interactive Browser Game",
      tech: "JavaScript, HTML5 Canvas, MiniMax AI",
      desc: "A fully functional chess game built for the web with legal move validation, check detection, and local AI logic.", 
      image: "/images/Chess.png",
      link: "https://aryansingh0777raghav.github.io/Chess-Game/",
      github: "https://github.com/aryansingh0777raghav/Chess-Game" 
    },
    { 
      title: "Cine-Dev Showcase Portal", 
      isMajor: false,
      category: "Interactive Web Architecture",
      tech: "HTML5, CSS3, JavaScript ES6",
      desc: "A sleek dual-theme split interface engineered with vanilla JavaScript ES6 and semantic CSS for multimedia showcases.", 
      image: "/images/CinePortfolio.png",
      link: "https://aryansingh0777raghav.github.io/Aryan-Singh-Cine-Portfolio/",
      github: "https://github.com/aryansingh0777raghav/Aryan-Singh-Cine-Portfolio" 
    },
    { 
      title: "Portfolio Terminal", 
      isMajor: false,
      category: "Interactive CLI Portfolio",
      tech: "JavaScript, Bash Emulator, CSS3",
      desc: "Interactive command-line terminal portfolio supporting authentic shell commands and interactive Easter eggs.", 
      image: "/images/Portfolio-Terminal.png",
      link: "https://aryansingh0777raghav.github.io/Aryan-Interactive-portfolio/",
      github: "https://github.com/aryansingh0777raghav/Aryan-Interactive-portfolio" 
    },
    { 
      title: "Personal Portfolio Minimal V3", 
      isMajor: false,
      category: "Ultra-Minimalist UI",
      tech: "Vanilla JavaScript, CSS3, HTML5",
      desc: "A clean, minimal, and ultra-fast personal portfolio website with a sharp focus on simplicity and typography performance.", 
      image: "/images/MinimalV3.png",
      link: "https://aryansingh0777raghav.github.io/Personal-Portfolio-MinimalV3/",
      github: "https://github.com/aryansingh0777raghav/Personal-Portfolio-MinimalV3" 
    },
    { 
      title: "Personal Portfolio NetUI", 
      isMajor: false,
      category: "Glassmorphism Concept",
      tech: "React, Tailwind CSS, Glassmorphic UI",
      desc: "A clean personal portfolio built with NetUI showcasing translucent layered cards and dynamic lighting.", 
      image: "/images/NetUI.png",
      link: "https://aryansingh0777raghav.github.io/Personal-Portfolio-NetUI/",
      github: "https://github.com/aryansingh0777raghav/Personal-Portfolio-NetUI" 
    },
    { 
      title: "ArTools YouTube Extension", 
      isMajor: false,
      category: "Chrome Extension & Productivity",
      tech: "JavaScript, Chrome Extension API, DOM Parser",
      desc: "A productivity browser extension allowing instant downloads of YouTube videos, audio streams, and HD thumbnails.", 
      image: "/images/ArTool.png",
      github: "https://github.com/aryansingh0777raghav/ArTools-Chrome-Youtube-Extension",
      link: "https://github.com/aryansingh0777raghav/ArTools-Chrome-Youtube-Extension" 
    },
    { 
      title: "MySites Portal", 
      isMajor: false,
      category: "Web Deployment Saver & Search",
      tech: "JavaScript ES6, LocalStorage API, CSS3",
      desc: "A developer website saver that organizes your deployments, stores metadata, and offers fast instantaneous search.", 
      image: "/images/MySites.png",
      link: "https://aryansingh0777raghav.github.io/MySites/",
      github: "https://github.com/aryansingh0777raghav/MySites" 
    }
  ];

  const filmProjects: Project[] = [
    {
      title: "The Night of Life: Before You Think About It",
      isMajor: true,
      year: "2026",
      category: "Cinematic Film Production",
      tech: "",
      image: "/images/The%20Night%20of%20Life.png",
      desc: "An intense psychological drama short film exploring a fractured father-son dynamic, generational clash, severe depression, and unfulfilled dreams trapped during an isolated midnight highway breakdown. Written, directed, scored, edited, and starring Aryan Singh as Aarav under CineOn Studio 7.",
      roles: ["Writer", "Director", "Actor", "Musician", "Editor"],
      imdb: "https://www.imdb.com/title/tt39846631",
      tmdb: "https://www.themoviedb.org/movie/1638463-the-night-of-life-before-you-think-about-it",
      letterboxd: "https://boxd.it/116UE",
      filmfreeway: "https://filmfreeway.com/iamaryannnn07",
      youtube: "https://youtu.be/tEvYeAHmCHg",
      links: [
        { label: "Full Movie", url: "https://youtu.be/tEvYeAHmCHg", icon: <Play size={13} /> },
        { label: "Trailer", url: "https://youtu.be/R_THbZWmIGs", icon: <Film size={13} /> },
        { label: "Press Feature", url: "https://indianblog.co.in/aryan-singh-filmmaker/", icon: <Newspaper size={13} /> },
        { label: "IMDb", url: "https://www.imdb.com/title/tt39846631", icon: <ExternalLink size={13} /> },
        { label: "TMDB", url: "https://www.themoviedb.org/movie/1638463-the-night-of-life-before-you-think-about-it", icon: <ExternalLink size={13} /> },
        { label: "Letterboxd", url: "https://boxd.it/116UE", icon: <ExternalLink size={13} /> },
        { label: "FilmFreeway", url: "https://filmfreeway.com/iamaryannnn07", icon: <ExternalLink size={13} /> }
      ]
    }
  ];

  const matchesSearch = (p: Project) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(query) ||
      p.tech.toLowerCase().includes(query) ||
      (p.category && p.category.toLowerCase().includes(query)) ||
      p.desc.toLowerCase().includes(query)
    );
  };

  const filteredMajorAI = aiProjects.filter(p => p.isMajor && matchesSearch(p));
  const filteredArchiveAI = aiProjects.filter(p => !p.isMajor && matchesSearch(p));

  const filteredMajorWeb = webProjects.filter(p => p.isMajor && matchesSearch(p));
  const filteredArchiveWeb = webProjects.filter(p => !p.isMajor && matchesSearch(p));

  const filteredFilm = filmProjects.filter(matchesSearch);

  const matchesFlagshipCategory = (project: Project) => {
    if (searchQuery.trim() !== '') return true;
    if (activeCategory === 'all') return true;
    if (activeCategory === 'web' && project === vnisharProject) return true;
    if (activeCategory === 'ai' && project === flagshipProject) return true;
    return false;
  };

  const visibleFlagships = flagshipProjects.filter(
    (p) => matchesFlagshipCategory(p) && matchesSearch(p)
  );

  const totalCount = visibleFlagships.length +
    ((activeCategory === 'all' || activeCategory === 'ai') ? (filteredMajorAI.length + filteredArchiveAI.length) : 0) +
    ((activeCategory === 'all' || activeCategory === 'web') ? (filteredMajorWeb.length + filteredArchiveWeb.length) : 0) +
    ((activeCategory === 'all' || activeCategory === 'film') ? filteredFilm.length : 0);

  const archivedProjects = [
    ...((activeCategory === 'all' || activeCategory === 'ai') ? filteredArchiveAI : []),
    ...((activeCategory === 'all' || activeCategory === 'web') ? filteredArchiveWeb : [])
  ];

  const isExpanded = isArchiveExpanded || searchQuery.trim() !== '';

  const getCategoryPills = () => {
    if (viewMode === 'tech') {
      return [
        { id: 'all' as const, label: `All Tech (${aiProjects.length + webProjects.length + flagshipProjects.length})` },
        { id: 'ai' as const, label: `Mobile & Systems (${aiProjects.length + 1})` },
        { id: 'web' as const, label: `Web Apps (${webProjects.length + 1})` }
      ];
    }
    if (viewMode === 'filmmaking') {
      return [
        { id: 'all' as const, label: `All Cinema (${filmProjects.length})` },
        { id: 'film' as const, label: `Directorial Works (${filmProjects.length})` }
      ];
    }
    return [
      { id: 'all' as const, label: `All (${aiProjects.length + webProjects.length + filmProjects.length + flagshipProjects.length})` },
      { id: 'ai' as const, label: `Mobile & Systems (${aiProjects.length + 1})` },
      { id: 'web' as const, label: `Web Apps (${webProjects.length + 1})` },
      { id: 'film' as const, label: `Cinema (${filmProjects.length})` }
    ];
  };

  return (
    <section id="projects" className="py-24 md:py-36 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Monospaced Section Indexer */}
        <div className="flex items-center gap-3 mb-12">
          <span className="section-index">005 // Projects & Labs</span>
          <div className="h-px bg-neutral-200 flex-1" />
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-950 mb-3">
              {viewMode === 'filmmaking' ? 'Cinematic Archive.' : viewMode === 'tech' ? 'Engineered Systems.' : 'Selected Works.'}<br />
              <span className="text-neutral-500 font-semibold">
                {viewMode === 'filmmaking' ? 'Narrative short films & screenplays.' : viewMode === 'tech' ? 'Flagship platforms & software tools.' : 'Flagship systems & creative labs.'}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 font-normal">
              {viewMode === 'tech'
                ? 'A curated showcase of flagship software platforms, AI systems, and specialized developer tools.'
                : viewMode === 'filmmaking'
                ? 'Cinematic short film productions, screenwriting archives, and directorial projects under CineOn Studio 7.'
                : 'A curated showcase of flagship software platforms, AI systems, web architecture, and narrative filmmaking.'}
            </p>
          </div>
        </div>

        {/* Instant Search & Quick Category Filters */}
        <div className="mb-14 p-4 rounded-2xl bg-[#FAFAFB] border border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword, tech (e.g. React, Python)..."
              className="w-full pl-9 pr-8 py-2 text-xs rounded-xl bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-950 font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-950 p-1 text-xs cursor-pointer"
              >
                <X size={12} />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {getCategoryPills().map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  soundFX.playClick();
                  setActiveCategory(cat.id);
                }}
                className={`text-[11px] font-mono px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-neutral-950 text-white font-bold shadow-xs'
                    : 'bg-white border border-neutral-200 text-neutral-600 hover:text-neutral-950 hover:border-neutral-400'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Empty Search State */}
        {totalCount === 0 && (
          <div className="py-16 text-center rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 mb-16">
            <Search size={32} className="text-neutral-400 mx-auto mb-3" />
            <h4 className="text-base font-bold text-neutral-950 mb-1">No matching projects found</h4>
            <p className="text-xs text-neutral-500 mb-4">No results matched "{searchQuery}". Try searching for another keyword or clear search.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 rounded-full bg-neutral-950 text-white text-xs font-semibold cursor-pointer"
            >
              Clear Search Filter
            </button>
          </div>
        )}

        {/* 🌟 Flagship Spotlight: Featured Platforms */}
        {visibleFlagships.length > 0 && (viewMode === 'tech' || viewMode === 'both' || viewMode === null) && (
          <div className="mb-24 space-y-16">
            {visibleFlagships.map((flagship) => (
              <div key={flagship.title}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="swiss-pill-tag-active flex items-center gap-1.5">
                    <Sparkles size={11} className="text-amber-400" /> {flagship === flagshipProject ? 'Primary Flagship Platform' : 'Flagship Platform'}
                  </span>
                  <span className="swiss-pill-tag">
                    {flagship === vnisharProject ? 'Zero-Trace Ephemeral Realtime' : 'Crowd Testing & Escrow'}
                  </span>
                </div>

                <div className="rounded-3xl border border-neutral-800 bg-[#0A0A0A] p-6 sm:p-10 md:p-12 text-white ambient-depth-card-dark hover:border-neutral-700 transition-all">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
                    {/* Left: Interactive Preview & Metrics */}
                    <div className="lg:col-span-6 space-y-4">
                      <div 
                        onClick={() => setSelectedProject(flagship)}
                        className="relative aspect-video rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900 ambient-depth-frame cursor-pointer group"
                      >
                        <img 
                          src={flagship.image} 
                          alt={flagship.title} 
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                        <div className="absolute bottom-3 right-3">
                          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-neutral-950 text-xs font-semibold shadow-xs">
                            <Info size={13} /> View Architecture
                          </span>
                        </div>
                      </div>

                      {/* 4 Metrics Pills */}
                      <div className="grid grid-cols-2 gap-2.5">
                        {flagship.metrics?.map((metric, i) => (
                          <div key={i} className="p-3 rounded-xl bg-neutral-900/90 border border-neutral-800">
                            <p className="text-[11px] font-mono font-bold text-white leading-tight mb-0.5">
                              {metric.label}
                            </p>
                            <p className="text-[10px] text-neutral-400 leading-tight font-normal">
                              {metric.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right: Project Details & Action Buttons */}
                    <div className="lg:col-span-6 flex flex-col justify-between">
                      <div>
                        <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight mb-2">
                          {flagship.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-semibold text-neutral-300 mb-2">
                          {flagship.tagline}
                        </p>
                        <p className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-4">
                          {flagship.role}
                        </p>

                        <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-normal mb-6">
                          {flagship.desc}
                        </p>

                        {/* Feature Highlights Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                          {flagship.features?.slice(0, 4).map((feat, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                              <span className="text-xs text-neutral-300 font-medium leading-snug">
                                {feat.title}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="pt-6 border-t border-neutral-800 flex flex-wrap items-center gap-3">
                        {flagship.link && (
                          <a
                            href={flagship.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-neutral-950 text-xs font-semibold tracking-wide hover:bg-neutral-200 transition-all shadow-xs"
                          >
                            <Globe size={13} />
                            <span>Live Platform</span>
                            <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </a>
                        )}

                        {flagship.linkedin && (
                          <a
                            href={flagship.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 border border-neutral-700 text-white text-xs font-semibold tracking-wide hover:bg-neutral-800 transition-colors"
                          >
                            <Linkedin size={13} className="text-blue-400" />
                            <span>Company LinkedIn</span>
                          </a>
                        )}

                        {flagship.github && (
                          <a
                            href={flagship.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 border border-neutral-700 text-white text-xs font-semibold tracking-wide hover:bg-neutral-800 transition-colors"
                          >
                            <Github size={13} />
                            <span>Source Code</span>
                          </a>
                        )}

                        <button
                          onClick={() => setSelectedProject(flagship)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-neutral-200 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          <Info size={13} /> Full Specs
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 💻 Cluster 1: Mobile & Systems Engineering • AI Tooling */}
        {(viewMode === 'tech' || viewMode === 'both' || viewMode === null) && 
         (activeCategory === 'all' || activeCategory === 'ai') && 
         filteredMajorAI.length > 0 && (
          <div className="mb-24">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                Cluster 01 // Mobile & Systems Engineering ({filteredMajorAI.length})
              </span>
              <div className="h-px bg-neutral-200 flex-1" />
            </div>

            <h3 className="text-xl sm:text-3xl font-black text-neutral-950 mb-8 tracking-tight">
              Mobile & Systems Engineering • Core AI
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMajorAI.map((item, idx) => (
                <ProjectCard
                  key={item.title}
                  item={item}
                  idx={idx}
                  onSelect={(proj) => setSelectedProject(proj)}
                />
              ))}
            </div>
          </div>
        )}

        {/* 🌐 Cluster 2: Web Applications & Interfaces */}
        {(viewMode === 'tech' || viewMode === 'both' || viewMode === null) && 
         (activeCategory === 'all' || activeCategory === 'web') && 
         filteredMajorWeb.length > 0 && (
          <div className="mb-24">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                Cluster 02 // Web Architecture ({filteredMajorWeb.length})
              </span>
              <div className="h-px bg-neutral-200 flex-1" />
            </div>

            <h3 className="text-xl sm:text-3xl font-black text-neutral-950 mb-8 tracking-tight">
              Production Web Applications & Platforms
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMajorWeb.map((item, idx) => (
                <ProjectCard
                  key={item.title}
                  item={item}
                  idx={idx}
                  onSelect={(proj) => setSelectedProject(proj)}
                />
              ))}
            </div>
          </div>
        )}

        {/* 🎬 Cluster 3: Filmmaking & Cinema Showcase */}
        {(viewMode === 'filmmaking' || viewMode === 'both' || viewMode === null) && 
         (activeCategory === 'all' || activeCategory === 'film') && 
         filteredFilm.length > 0 && (
          <div className="mb-24">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                Cluster 03 // Cinema ({filteredFilm.length})
              </span>
              <div className="h-px bg-neutral-200 flex-1" />
            </div>

            <h3 className="text-xl sm:text-3xl font-black text-neutral-950 mb-8 tracking-tight">
              Cinematic & Narrative Productions
            </h3>

            <div className="space-y-8">
              {filteredFilm.map((film, idx) => (
                <div key={idx} className="rounded-3xl border border-neutral-800 bg-[#0A0A0A] p-6 sm:p-10 md:p-12 text-white ambient-depth-card-dark">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-6">
                      <div className="aspect-video rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900 relative ambient-depth-frame">
                        <img 
                          src={film.image} 
                          alt={film.title} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-neutral-300">{film.category}</span>
                        <span className="px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-neutral-400">// {film.year}</span>
                      </div>
                      
                      <h4 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-2">
                        {film.title}
                      </h4>
                      {film.tech ? (
                        <p className="text-xs font-mono text-neutral-400 mb-3">{film.tech}</p>
                      ) : null}
                      
                      {/* Roles */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {film.roles?.map((r, i) => (
                          <span key={i} className="px-2.5 py-0.5 rounded-md bg-neutral-900 border border-neutral-800 text-[10px] font-mono font-semibold text-neutral-300">
                            {r}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mb-6 font-normal">
                        {film.desc}
                      </p>

                      <div className="flex flex-wrap gap-2.5 pt-4 border-t border-neutral-800">
                        {film.links?.map((lnk, i) => (
                          <a 
                            key={i} 
                            href={lnk.url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-200 hover:bg-white hover:text-neutral-950 text-xs font-semibold transition-all flex items-center gap-1.5"
                          >
                            {lnk.icon}
                            <span>{lnk.label}</span>
                            <ArrowUpRight size={11} className="opacity-60" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 📁 Cluster 04: Project Archive & Creative Labs (Expandable) */}
        {(viewMode === 'tech' || viewMode === 'both' || viewMode === null) && 
         archivedProjects.length > 0 && (
          <div id="archive-section" className="scroll-mt-24">
            {!isExpanded ? (
              /* Collapsed State: Interactive Teaser Banner */
              <div className="rounded-3xl border border-neutral-200 bg-[#FAFAFB] p-8 sm:p-12 text-center relative overflow-hidden">
                <div className="max-w-2xl mx-auto space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200 text-xs font-mono text-neutral-700 shadow-2xs">
                    <Archive size={13} className="text-neutral-500" />
                    <span>Project Archive & Creative Labs</span>
                  </div>
                  
                  <h3 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight">
                    Explore Secondary Tools, Browser Labs & Prototypes
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal max-w-lg mx-auto">
                    {activeCategory === 'ai' 
                      ? `Discover ${filteredArchiveAI.length} additional AI voice automation scripts and blockchain parser tools.`
                      : activeCategory === 'web'
                      ? `Discover ${filteredArchiveWeb.length} additional interactive web experiments, browser games, extensions, and past UI concepts.`
                      : `Discover ${archivedProjects.length} additional experimental prototypes, interactive canvas games, Chrome extensions, and creative laboratory projects.`}
                  </p>
                  
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        soundFX.playToggle();
                        setIsArchiveExpanded(true);
                      }}
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-neutral-950 text-white text-xs font-bold tracking-wide hover:bg-neutral-800 transition-all shadow-sm cursor-pointer group"
                    >
                      <FolderGit2 size={15} className="text-neutral-300 group-hover:scale-110 transition-transform" />
                      <span>
                        View Archive & Creative Labs ({archivedProjects.length} More Projects)
                      </span>
                      <ChevronDown size={15} className="group-hover:translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Expanded State: Full Archive Grid with Dual Collapse Controls */
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                    Archive & Labs // {archivedProjects.length} Projects
                  </span>
                  <div className="h-px bg-neutral-200 flex-1" />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-[10px] font-mono font-semibold text-neutral-700 flex items-center gap-1.5">
                        <Archive size={11} className="text-neutral-500" /> Creative Labs & Archive
                      </span>
                      <span className="text-xs font-mono text-neutral-400">
                        {searchQuery.trim() ? `Search results in archive (${archivedProjects.length})` : `Showing all ${archivedProjects.length} archived & experimental works`}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight">
                      Creative Labs & Project Archive
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-1 font-normal max-w-2xl">
                      A curated archive of experimental tools, browser extensions, interactive canvas games, and creative frontend concepts.
                    </p>
                  </div>

                  {!searchQuery.trim() && (
                    <button
                      onClick={() => {
                        soundFX.playToggle();
                        setIsArchiveExpanded(false);
                        document.getElementById('archive-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-neutral-300 hover:border-neutral-900 text-neutral-800 text-xs font-semibold transition-all cursor-pointer shadow-2xs shrink-0 self-start sm:self-auto"
                    >
                      <ChevronUp size={13} />
                      <span>Hide Archive</span>
                    </button>
                  )}
                </div>

                {/* Responsive Archive Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {archivedProjects.map((item, idx) => (
                    <ProjectCard 
                      key={item.title} 
                      item={item} 
                      idx={idx} 
                      onSelect={(proj) => setSelectedProject(proj)} 
                    />
                  ))}
                </div>

                {!searchQuery.trim() && (
                  <div className="mt-12 text-center">
                    <button
                      onClick={() => {
                        soundFX.playToggle();
                        setIsArchiveExpanded(false);
                        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-neutral-900 text-xs font-bold transition-all cursor-pointer shadow-2xs"
                    >
                      <ChevronUp size={14} />
                      <span>Collapse Archive & Creative Labs</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 🔍 Interactive Technical Details Modal (Full Specs & Tech Architecture) */}
      <AnimatePresence>
        {selectedProject && (
          <div 
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/80 overflow-y-auto overscroll-contain transform-gpu"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                contain: 'paint',
                transform: 'translate3d(0,0,0)',
                WebkitTransform: 'translate3d(0,0,0)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
              className="w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white border border-neutral-200 p-6 sm:p-10 shadow-2xl relative overscroll-contain"
            >
              {/* Close Button - Sticky Floating for effortless mobile/desktop dismissal */}
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close details modal"
                className="sticky top-0 float-right z-30 -mr-2 -mt-2 sm:mr-0 sm:mt-0 w-9 h-9 rounded-full bg-neutral-100/95 hover:bg-neutral-200 backdrop-blur-md flex items-center justify-center text-neutral-800 shadow-xs cursor-pointer transition-colors"
              >
                <X size={18} />
              </button>

              <div className="mb-6">
                <span className="swiss-pill-tag mb-2">{selectedProject.category || "Architecture Breakdown"}</span>
                <h3 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight mb-2">
                  {selectedProject.title}
                </h3>
                {selectedProject.tagline && (
                  <p className="text-xs sm:text-sm font-semibold text-neutral-700 mb-2">
                    {selectedProject.tagline}
                  </p>
                )}
                <p className="text-xs font-mono text-neutral-500">
                  {selectedProject.tech}
                </p>
              </div>

              <div className="space-y-6">
                {/* Core Vision */}
                {selectedProject.coreVision ? (
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2 flex items-center gap-1.5">
                      <Sparkles size={13} /> Core Vision
                    </h4>
                    <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                      {selectedProject.coreVision}
                    </p>
                  </div>
                ) : selectedProject.desc ? (
                  <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                    {selectedProject.desc}
                  </p>
                ) : null}

                {/* Key Metrics */}
                {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                  <div className="pt-4 border-t border-neutral-100">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3 flex items-center gap-1.5">
                      <Activity size={13} /> Performance & Engineering Metrics
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {selectedProject.metrics.map((metric, i) => (
                        <div key={i} className="p-3 rounded-xl bg-neutral-50 border border-neutral-200/80">
                          <p className="text-xs font-mono font-bold text-neutral-950 mb-0.5">{metric.label}</p>
                          <p className="text-[11px] text-neutral-500 font-normal leading-relaxed">{metric.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech Stack Breakdown */}
                {selectedProject.techStack && (
                  <div className="pt-4 border-t border-neutral-100">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3 flex items-center gap-1.5">
                      <Cpu size={13} /> Tech Architecture
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedProject.techStack.map((techItem, idx) => (
                        <div key={idx} className="p-3 rounded-xl bg-neutral-50 border border-neutral-200/80">
                          <p className="text-xs font-bold text-neutral-900 mb-0.5">{techItem.name}</p>
                          <p className="text-[11px] text-neutral-500 font-normal leading-relaxed">{techItem.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Features & Highlights List */}
                {selectedProject.features && (
                  <div className="space-y-3 pt-4 border-t border-neutral-100">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                      <Layers size={13} /> Key Highlights & Modules
                    </h4>
                    <div className="space-y-2.5">
                      {selectedProject.features.map((feat, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/80">
                          <h5 className="text-xs font-bold text-neutral-950 mb-1">{feat.title}</h5>
                          <p className="text-xs text-neutral-600 leading-relaxed font-normal">{feat.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Direct Action Links */}
                <div className="pt-6 border-t border-neutral-100 flex flex-wrap gap-3">
                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="swiss-btn text-xs"
                    >
                      <Globe size={13} /> Visit Live Demo ↗
                    </a>
                  )}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="swiss-btn-outline text-xs"
                    >
                      <Github size={13} /> Source Code ↗
                    </a>
                  )}
                  {selectedProject.linkedin && (
                    <a
                      href={selectedProject.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="swiss-btn-outline text-xs"
                    >
                      <Linkedin size={13} className="text-blue-600" /> LinkedIn Page ↗
                    </a>
                  )}
                  {selectedProject.links?.map((lnk, idx) => {
                    if (lnk.url === selectedProject.link || lnk.url === selectedProject.github) return null;
                    return (
                      <a
                        key={idx}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="swiss-btn-outline text-xs"
                      >
                        <BookOpen size={13} /> {lnk.label} ↗
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
