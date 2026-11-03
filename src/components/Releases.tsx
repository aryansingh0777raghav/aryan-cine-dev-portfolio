import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Smartphone, 
  Globe, 
  Download, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Cpu, 
  ShieldCheck, 
  ArrowUpRight,
  Filter,
  Zap,
  HardDrive
} from 'lucide-react';
import { soundFX } from '../utils/audio';

interface ReleasesProps {
  viewMode: 'tech' | 'filmmaking' | 'both' | null;
}

interface ReleaseItem {
  id: string;
  type: 'apk' | 'web';
  title: string;
  tagline: string;
  version?: string;
  size?: string;
  status: string;
  category: string;
  tech: string[];
  description: string;
  primaryAction: {
    label: string;
    url: string;
    icon: 'download' | 'external';
  };
  secondaryAction?: {
    label: string;
    url: string;
    icon: 'github' | 'external';
  };
  image: string;
  highlights: string[];
}

export default function Releases({ viewMode }: ReleasesProps) {
  const [filter, setFilter] = useState<'all' | 'apk' | 'web'>('all');

  const releaseItems: ReleaseItem[] = [
    // 📱 Native Android APK Releases
    {
      id: 'voltar',
      type: 'apk',
      title: 'VOLTAR',
      tagline: 'Android Battery Intelligence & Diagnostics Platform',
      version: 'v1.0.0 Public Release',
      size: '12.9 MB APK',
      status: 'Production Ready',
      category: 'Native Android • Systems Engineering',
      tech: ['Kotlin 2.0', 'Jetpack Compose', 'Room DB', 'WorkManager', 'ProGuard R8'],
      description: 'Production-quality local-first battery health analytics computing genuine wear via differential charge integrals (ΔQ / ΔSoC) under strict 10°C–45°C thermal bounding. Zero root, 100% offline.',
      primaryAction: {
        label: 'Download APK (v1.0.0)',
        url: 'https://github.com/aryansingh0777raghav/VOLTAR/releases/latest',
        icon: 'download'
      },
      secondaryAction: {
        label: 'Source & Architecture',
        url: 'https://github.com/aryansingh0777raghav/VOLTAR',
        icon: 'github'
      },
      image: '/images/voltar.png',
      highlights: ['Differential ΔQ / ΔSoC wear model', 'Zero root & 100% offline persistence', 'Apple Light & Obsidian Dark themes']
    },
    {
      id: 'artype',
      type: 'apk',
      title: 'ArType',
      tagline: 'AI Writing Assistant for Every Keyboard',
      version: 'v1.0.0 Stable',
      size: '8.4 MB APK',
      status: 'Production APK',
      category: 'Native Android • AI Systems',
      tech: ['Kotlin 2.0', 'Jetpack Compose', 'Accessibility Service', 'Groq API'],
      description: 'System-wide floating AI writing assistant that overlays active keyboards (Gboard, Samsung, SwiftKey) with multilingual voice dictation, smart contextual replies, and 7 rewrite modes.',
      primaryAction: {
        label: 'Download APK',
        url: 'https://github.com/aryansingh0777raghav/ArType/releases',
        icon: 'download'
      },
      secondaryAction: {
        label: 'GitHub Repository',
        url: 'https://github.com/aryansingh0777raghav/ArType',
        icon: 'github'
      },
      image: '/images/artype.png',
      highlights: ['Floating system overlay bubble', 'Multilingual Hindi / Hinglish / English STT', 'Encrypted local BYOK key vault']
    },
    {
      id: 'arbattery',
      type: 'apk',
      title: 'ArBattery',
      tagline: 'Universal Device Battery Monitor & Local Telemetry Hub',
      version: 'Open Source Ecosystem',
      size: '14 Decoupled Modules',
      status: 'Completed / Open Source',
      category: 'Android • IoT & Hardware Integration',
      tech: ['Kotlin 1.9+', 'Bluetooth GATT', 'Ktor Server (8443)', 'Jetpack Glance'],
      description: 'Decoupled 14-module Android telemetry hub monitoring phones, tablets, and smartwatches over BLE GATT (UUID 0x180F) and encrypted LAN Ktor server with RFC 7335 cellular CLAT filtering.',
      primaryAction: {
        label: 'Hub & Companion Code',
        url: 'https://github.com/aryansingh0777raghav/ArBattery',
        icon: 'github'
      },
      secondaryAction: {
        label: 'Companion APK Specs',
        url: 'https://github.com/aryansingh0777raghav/ArBattery#readme',
        icon: 'external'
      },
      image: '/images/arbattery.png',
      highlights: ['Standard 0x180F SIG Battery Service', 'Cellular CLAT / RFC 7335 filtering', 'Jetpack Glance home-screen widgets']
    },

    // 🌐 Live Production Web Applications
    {
      id: 'arktest',
      type: 'web',
      title: 'ArKTest Beta',
      tagline: 'Crowdsourced Beta Testing & App QA Marketplace',
      version: 'Flagship Platform',
      status: 'Live Production',
      category: 'Full-Stack • Developer Platform',
      tech: ['Next.js 14', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Razorpay'],
      description: 'Production crowdsourced software testing marketplace uniting indie developers and verified beta testers for pre-launch bug diagnostics, bug bounties, and structured feedback.',
      primaryAction: {
        label: 'Launch Platform ↗',
        url: 'https://arktest-beta.vercel.app/',
        icon: 'external'
      },
      secondaryAction: {
        label: 'LinkedIn Showcase',
        url: 'https://www.linkedin.com/company/arktest-beta/',
        icon: 'external'
      },
      image: '/images/arktest.png',
      highlights: ['Real-world crowdsourced tester network', 'Role-based tester & dev workflows', 'Automated QA feedback pipelines']
    },
    {
      id: 'arcv',
      type: 'web',
      title: 'ArCV',
      tagline: 'Local-First Career Architecture & Sovereign Document Intelligence',
      version: 'Production Release (2026)',
      status: 'Live Production',
      category: 'Local-First • Sovereign NLP Systems',
      tech: ['Next.js 15', 'React 19', 'Dexie.js IndexedDB', 'Groq Llama 3.3', 'PWA'],
      description: 'Independent, 100% on-device resume intelligence engine and document craftsmanship workspace. Features 12 vector-calibrated ATS templates, client-side NLP scoring, and $0 server cost.',
      primaryAction: {
        label: 'Launch ArCV Studio ↗',
        url: 'https://ar-cv.vercel.app/',
        icon: 'external'
      },
      secondaryAction: {
        label: 'Documentation',
        url: 'https://ar-cv.vercel.app/',
        icon: 'external'
      },
      image: '/images/arcv.png',
      highlights: ['0 KB Cloud Telemetry / Sovereign', 'Millimeter-accurate 210x297mm A4 CSS', 'Google XYZ formula ATS tokenizer']
    },
    {
      id: 'carhari',
      type: 'web',
      title: 'CarHari',
      tagline: 'Modern Automotive E-Commerce & Showroom CMS',
      version: 'Production v1.0',
      status: 'Live Production',
      category: 'Automotive E-Commerce • Headless CMS',
      tech: ['Next.js 14', 'TypeScript', 'GitHub REST API', 'Bilingual PWA', 'Sharp'],
      description: 'Modern pre-owned car digital showroom engineered for Hari Govind Singh. Eliminates broker friction with 150-point inspection badges, zero-database-cost GitHub headless CMS, and bilingual Hindi/English PWA.',
      primaryAction: {
        label: 'Open Showroom ↗',
        url: 'https://carhari.vercel.app',
        icon: 'external'
      },
      image: '/images/carhari.png',
      highlights: ['Serverless GitHub REST API CMS', 'Seamless Hindi / English toggle', 'Direct 1-tap WhatsApp consultation']
    },
    {
      id: 'vnishar',
      type: 'web',
      title: 'VnishAr',
      tagline: 'Zero-Trace Ephemeral Realtime Communication',
      version: 'Production v1.0',
      status: 'Live Production',
      category: 'Realtime Systems • Ephemeral Messaging',
      tech: ['React 19', 'Pusher WebSockets', 'Vercel Serverless', 'Web Audio API'],
      description: 'Zero-trace ephemeral messaging engine where messages exist strictly in volatile client RAM and dissolve permanently after 60.00 seconds. Procedural sound synthesis and zero disk overhead.',
      primaryAction: {
        label: 'Launch Ephemeral App ↗',
        url: 'https://vnishar.vercel.app/',
        icon: 'external'
      },
      image: '/images/vnishar.png',
      highlights: ['60.00s mathematical RAM dissolution', 'Procedural Web Audio synthesis', 'Obsidian AMOLED & Frost glassmorphism']
    },
    {
      id: 'saveally',
      type: 'web',
      title: 'SaveAlly.',
      tagline: 'Privacy-First Personal Memory for the Internet',
      version: 'Production PWA',
      status: 'Live Production',
      category: 'Full-Stack PWA • Local-First',
      tech: ['React', 'TypeScript', 'Service Workers', 'IndexedDB', 'Groq AI'],
      description: 'Installable personal web memory vault acting as an Android Web Share Target with client-side Service Worker interception, local-first IndexedDB persistence, and BYOK Groq AI semantic search.',
      primaryAction: {
        label: 'Open Web Vault ↗',
        url: 'https://saveally.vercel.app',
        icon: 'external'
      },
      image: '/images/saveally.png',
      highlights: ['Android Web Share Target manifest', 'Serverless OpenGraph metadata extractor', 'Natural language semantic search']
    },
    {
      id: 'certilink',
      type: 'web',
      title: 'Certilink',
      tagline: 'Digital Credential & Verification Engine',
      version: 'Verified Production',
      status: 'Live Production',
      category: 'Credential Verification Engine',
      tech: ['JavaScript ES6', 'LocalStorage API', 'Hash Verification', 'CSS3'],
      description: 'Decentralized digital verification engine and credential repository for hosting, indexing, and validating verified academic and industry certifications with instant audit preview modals.',
      primaryAction: {
        label: 'Verify Credentials ↗',
        url: 'https://aryansingh0777raghav.github.io/certilink/',
        icon: 'external'
      },
      secondaryAction: {
        label: 'Source Code',
        url: 'https://github.com/aryansingh0777raghav/certilink',
        icon: 'github'
      },
      image: '/images/Certilink.png',
      highlights: ['Tamper-evident verification links', 'High-res certificate audit modals', 'Zero backend hosting overhead']
    },
    {
      id: 'arverse',
      type: 'web',
      title: 'ArVerse OS',
      tagline: 'AI-Powered Virtual Operating System Simulator',
      version: 'Interactive v1.2',
      status: 'Live Simulation',
      category: 'Web OS • Desktop Simulator',
      tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Context API', 'ArKon Brain AI'],
      description: 'Browser-based virtual operating system simulator featuring an authentic desktop shell, window manager, multitasking app switcher, spotlight search, and an integrated AI assistant brain.',
      primaryAction: {
        label: 'Explore OS Shell ↗',
        url: 'https://github.com/aryansingh0777raghav/ArVerse-OS',
        icon: 'external'
      },
      secondaryAction: {
        label: 'GitHub Repository',
        url: 'https://github.com/aryansingh0777raghav/ArVerse-OS',
        icon: 'github'
      },
      image: '/images/ArVerse.png',
      highlights: ['Draggable, resizable desktop windows', 'Spotlight search launcher (Ctrl+K)', 'ArKon Brain system automation']
    }
  ];

  const filteredItems = releaseItems.filter(item => {
    if (filter === 'all') return true;
    return item.type === filter;
  });

  const apkCount = releaseItems.filter(i => i.type === 'apk').length;
  const webCount = releaseItems.filter(i => i.type === 'web').length;

  return (
    <section id="releases" className="py-24 md:py-32 bg-[#FBFBFC] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Monospaced Section Indexer */}
        <div className="flex items-center gap-3 mb-10">
          <span className="section-index">004.5 // Direct Deployments & App Hub</span>
          <div className="h-px bg-neutral-200 flex-1" />
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-950 mb-3">
              Live Platforms & Mobile Releases.<br />
              <span className="text-neutral-500 font-semibold">
                Direct Android APK downloads & verified production web apps.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 font-normal leading-relaxed">
              A unified access terminal for testing production-ready software: download compiled native Android APKs directly to your device or launch live cloud platforms in 1-tap.
            </p>
          </div>

          {/* Quick Filter Capsule Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs shrink-0 self-start md:self-auto">
            <button
              onClick={() => {
                soundFX.playClick();
                setFilter('all');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                filter === 'all'
                  ? 'bg-neutral-950 text-white shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100'
              }`}
            >
              All Releases ({releaseItems.length})
            </button>
            <button
              onClick={() => {
                soundFX.playClick();
                setFilter('apk');
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                filter === 'apk'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-neutral-600 hover:text-emerald-700 hover:bg-emerald-50'
              }`}
            >
              <Smartphone size={13} />
              <span>Android APKs ({apkCount})</span>
            </button>
            <button
              onClick={() => {
                soundFX.playClick();
                setFilter('web');
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                filter === 'web'
                  ? 'bg-neutral-950 text-white shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100'
              }`}
            >
              <Globe size={13} />
              <span>Live Web Apps ({webCount})</span>
            </button>
          </div>
        </div>

        {/* Deployments & Releases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-2xs hover:shadow-md hover:border-neutral-300 transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar: Platform Badge & Live Status */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold ${
                      item.type === 'apk' 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                        : 'bg-neutral-100 text-neutral-800 border border-neutral-200'
                    }`}>
                      {item.type === 'apk' ? <Smartphone size={12} className="text-emerald-600" /> : <Globe size={12} className="text-blue-600" />}
                      <span>{item.type === 'apk' ? 'Android APK' : 'Web Platform'}</span>
                    </span>

                    <div className="flex items-center gap-2">
                      {item.size && (
                        <span className="px-2 py-0.5 rounded-md bg-neutral-100 text-[10px] font-mono text-neutral-600 font-medium">
                          {item.size}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 text-[10px] font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {item.status}
                      </span>
                    </div>
                  </div>

                  {/* Card Visual / Thumbnail */}
                  <div className="aspect-video rounded-xl overflow-hidden border border-neutral-200 mb-5 bg-neutral-900 relative">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/profile.png';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                      <span className="text-[11px] font-mono text-white/90 font-medium">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <div className="mb-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xl font-black text-neutral-950 tracking-tight">
                        {item.title}
                      </h3>
                      {item.version && (
                        <span className="text-[10px] font-mono font-medium text-neutral-500">
                          {item.version}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-neutral-600 mt-0.5 line-clamp-1">
                      {item.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-neutral-600 leading-relaxed font-normal mb-4 line-clamp-3">
                    {item.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-1.5 mb-5 p-3 rounded-xl bg-neutral-50 border border-neutral-100">
                    {item.highlights.map((hl, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-neutral-700">
                        <CheckCircle2 size={12} className="text-emerald-600 shrink-0" />
                        <span className="line-clamp-1">{hl}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {item.tech.slice(0, 4).map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-md bg-neutral-100 border border-neutral-200/60 text-[10px] font-mono text-neutral-600">
                        {t}
                      </span>
                    ))}
                    {item.tech.length > 4 && (
                      <span className="px-2 py-0.5 rounded-md bg-neutral-100 text-[10px] font-mono text-neutral-400">
                        +{item.tech.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Action CTAs */}
                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                  <a
                    href={item.primaryAction.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundFX.playClick()}
                    className={`inline-flex items-center justify-center gap-2 flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all shadow-2xs hover:shadow-xs cursor-pointer ${
                      item.type === 'apk'
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                        : 'bg-neutral-950 hover:bg-neutral-800 text-white'
                    }`}
                  >
                    {item.primaryAction.icon === 'download' ? (
                      <Download size={14} className="stroke-[2.5]" />
                    ) : (
                      <ExternalLink size={14} className="stroke-[2.5]" />
                    )}
                    <span>{item.primaryAction.label}</span>
                  </a>

                  {item.secondaryAction && (
                    <a
                      href={item.secondaryAction.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={item.secondaryAction.label}
                      onClick={() => soundFX.playClick()}
                      className="w-10 h-10 rounded-xl bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 flex items-center justify-center text-neutral-800 transition-colors shrink-0"
                    >
                      {item.secondaryAction.icon === 'github' ? (
                        <Github size={16} />
                      ) : (
                        <ArrowUpRight size={16} />
                      )}
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-neutral-950">
                100% Sovereign & Verified Builds
              </h4>
              <p className="text-[11px] sm:text-xs text-neutral-500">
                All Android APK binaries are signed and compiled directly via open GitHub Releases with zero trackers or proprietary malware.
              </p>
            </div>
          </div>

          <a
            href="https://github.com/aryansingh0777raghav"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-xs font-semibold text-neutral-800 transition-colors shrink-0"
          >
            <Github size={14} />
            <span>Explore All GitHub Repos</span>
          </a>
        </div>

      </div>
    </section>
  );
}
