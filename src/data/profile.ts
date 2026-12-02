export type ProjectCategory = 'Mobile & Desktop' | 'Web' | 'Dev Tools';

export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'globe' | 'smartphone' | 'shield' | 'terminal';
}

export interface SkillBarItem {
  name: string;
  level: number;
}

export interface TechTileItem {
  id:
    | 'cisco'
    | 'wireshark'
    | 'crypto'
    | 'linux'
    | 'nextjs'
    | 'react'
    | 'typescript'
    | 'tailwind'
    | 'flutter'
    | 'dart'
    | 'sqlite'
    | 'nodejs'
    | 'csharp'
    | 'python'
    | 'git';
  label: string;
}

export interface ProjectItem {
  id: 'awaken' | 'codepet' | 'furina' | 'taskbar';
  title: string;
  category: ProjectCategory;
  summary: string;
  highlights: string[];
  tags: string[];
  repoUrl: string;
}

export interface HighlightItem {
  id: string;
  quote: string;
  title: string;
  subtitle: string;
  badge: string;
}

export const NERIUM_PROFILE = {
  brand: 'NERIUM',
  name: 'Nerium',
  role: 'Network, Cybersecurity & Full-Stack Builder',
  bio: 'I engineer offline-first mobile & desktop apps, encrypted peer-to-peer protocols, Cisco-based network topologies, and modern Next.js interfaces with a strong focus on defensive reliability.',
  aboutHeading: 'Building Resilient Software From Interface to Protocol',
  aboutSummary:
    'An Informatics student and hands-on builder focused on Cybersecurity and Network Engineering (Cisco switching/routing, VLANs, TCP/IP, Packet Tracer). I ship practical tools across Flutter (Android/HyperOS & Windows), Next.js/TypeScript, VS Code Extensions, and native Windows utilities—verifying real-world edge cases from AES-256-GCM LAN sync to Android R8 release builds.',
  email: 'm.attariqulhuda26@gmail.com',
  githubUrl: 'https://github.com/Attariqul',
  githubHandle: '@Attariqul',
  linkedinUrl: 'https://www.linkedin.com/in/m-attariqul-huda-77b500384/',
  linkedinHandle: 'linkedin.com/in/m-attariqul-huda-77b500384',
  instagramUrl: 'https://www.instagram.com/kecoapullup3434/?hl=en',
  instagramHandle: '@kecoapullup3434',
  location: 'Indonesia (WIB / UTC+7)',
  availability: 'Available for Freelance & Collaboration',
  responseTime: 'Within 24 hours',
  avatarSrc: '/nerium-avatar.jpg',
  stats: [
    { value: '4+', label: 'Shipped Cross-Stack Apps' },
    { value: '35+', label: 'Automated Crypto & App Tests' },
    { value: '2', label: 'Primary Platforms (Android & Win)' },
    { value: '100%', label: 'Offline-First Focus' }
  ] satisfies StatItem[],
  services: [
    {
      id: 'web',
      title: 'Web Development',
      description:
        'Modern Next.js & React applications built with TypeScript, accessible semantic design tokens, and responsive Tailwind CSS layouts.',
      icon: 'globe'
    },
    {
      id: 'mobile',
      title: 'Cross-Platform Apps',
      description:
        'Offline-first Flutter & Dart apps for Android (HyperOS-ready exact alarms, SQLite WAL) and Windows Desktop from a single codebase.',
      icon: 'smartphone'
    },
    {
      id: 'security',
      title: 'Network Engineering & Security',
      description:
        'Cisco switching/routing labs, VLANs, TCP/IP & Packet Tracer topologies, alongside X25519 + AES-256-GCM + HMAC-SHA256 encrypted LAN sync.',
      icon: 'shield'
    },
    {
      id: 'tools',
      title: 'Developer & Desktop Tools',
      description:
        'VS Code extensions and lightweight native C#/.NET WinForms utilities designed to boost daily engineering workflows.',
      icon: 'terminal'
    }
  ] satisfies ServiceItem[],
  skillBars: [
    { name: 'Applied Cryptography & Network Security', level: 50 },
    { name: 'Network Engineering (Cisco, TCP/IP, Packet Tracer)', level: 46 },
    { name: 'Flutter / Dart (Android & Windows)', level: 44 },
    { name: 'TypeScript / Next.js / Tailwind CSS', level: 42 },
    { name: 'SQLite / Local-First Architecture', level: 40 },
    { name: 'C# (.NET) / Linux & Git Workflows', level: 38 }
  ] satisfies SkillBarItem[],
  techStack: [
    { id: 'crypto', label: 'AES / Crypto' },
    { id: 'cisco', label: 'Cisco' },
    { id: 'wireshark', label: 'Wireshark' },
    { id: 'linux', label: 'Linux / VM' },
    { id: 'flutter', label: 'Flutter' },
    { id: 'dart', label: 'Dart' },
    { id: 'nextjs', label: 'Next.js' },
    { id: 'react', label: 'React' },
    { id: 'typescript', label: 'TypeScript' },
    { id: 'tailwind', label: 'Tailwind CSS' },
    { id: 'sqlite', label: 'SQLite' },
    { id: 'nodejs', label: 'Node.js' },
    { id: 'csharp', label: 'C# / .NET' },
    { id: 'python', label: 'Python' },
    { id: 'git', label: 'Git' }
  ] satisfies TechTileItem[],
  projects: [
    {
      id: 'awaken',
      title: 'AWAKEN — Offline Productivity & Encrypted LAN Sync',
      category: 'Mobile & Desktop',
      summary:
        'Cross-platform Flutter suite combining deterministic personal finance, habit streak tracking, Excel/CSV schedule import, HyperOS-safe exact alarms, and encrypted LAN peer sync.',
      highlights: [
        'X25519 + AES-256-GCM + HMAC-SHA256 sync',
        '35 automated unit & split-brain LAN tests'
      ],
      tags: ['Flutter', 'Dart', 'SQLite WAL', 'AES-256-GCM'],
      repoUrl: 'https://github.com/Attariqul/AWAKEN'
    },
    {
      id: 'codepet',
      title: 'CodePet AI — VS Code Companion',
      category: 'Dev Tools',
      summary:
        'Visual Studio Code extension featuring a real-time coding companion virtual pet inside a custom Webview sidebar with progression stats, level system, and activity tracking.',
      highlights: [
        'VS Code Webview & Extension Host API',
        'Bundled with TypeScript & esbuild'
      ],
      tags: ['TypeScript', 'VS Code API', 'esbuild', 'Webview'],
      repoUrl: 'https://github.com/Attariqul/codepet-ai'
    },
    {
      id: 'furina',
      title: 'Galerie de Furina — Interactive Showcase',
      category: 'Web',
      summary:
        'Next.js 14 interactive character showcase featuring 3D perspective tilt cards, Ousia/Pneuma split slider, custom cinema lightbox with zoom/pan, and Web Audio particle canvas.',
      highlights: [
        'Smooth 60fps Framer Motion transitions',
        'Custom Web Audio API & Canvas effects'
      ],
      tags: ['Next.js 14', 'React', 'Framer Motion', 'Lucide'],
      repoUrl: 'https://github.com/Attariqul/Hall_of_Furina'
    },
    {
      id: 'taskbar',
      title: 'Taskbar AI Monitor — Desktop Telemetry HUD',
      category: 'Dev Tools',
      summary:
        'Lightweight single-file C# WinForms taskbar monitor tracking AI quota usage, session metrics, and workflow mode state directly inside the Windows desktop tray/bar.',
      highlights: [
        'Zero-bloat native Win32/WinForms UI',
        'Real-time local JSON/CSV telemetry watcher'
      ],
      tags: ['C#', '.NET', 'WinForms', 'Windows CLI'],
      repoUrl: 'https://github.com/Attariqul/Taskbar_Ai_monitor'
    }
  ] satisfies ProjectItem[],
  credentials: [
    {
      id: 'security-arch',
      quote:
        'Every cross-device sync frame in AWAKEN is authenticated with constant-time HMAC-SHA256, guarded against replay attacks via nonce & ±60s clock-skew checks, and verified end-to-end.',
      title: 'Security-First Architecture',
      subtitle: 'X25519 • HKDF • AES-256-GCM',
      badge: 'Verified in Integration Tests'
    },
    {
      id: 'academic-focus',
      quote:
        'Combining active undergraduate Informatics coursework (21 SKS) with Cisco networking labs (Packet Tracer, VLANs, routing), Linux hardening, Wireshark packet analysis, and defensive coding.',
      title: 'Informatics & CyberSec Track',
      subtitle: 'Cisco Networking & System Hardening',
      badge: 'Roadmap 2026'
    },
    {
      id: 'release-rigor',
      quote:
        'Built and audited real mobile release pipelines—resolving R8 TypeToken stripping, Android 14 full-screen alarm channels, and automated parser edge cases before shipping.',
      title: 'Production Release Rigor',
      subtitle: 'Android R8 • Next.js SSR • Automated Suites',
      badge: 'Shipped & Audited'
    }
  ] satisfies HighlightItem[]
} as const;
