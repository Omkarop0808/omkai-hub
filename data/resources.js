// =============================================================================
// omkai.dev — Reels Resource Hub Data
// Edit this file whenever you drop a new Reel (or use the "Add Resource"
// button in the footer of the site to preview & export an updated copy).
//
// Card types:
//   "gumroad"  -> Paid playbook / digital kit linking to Gumroad
//   "link"     -> External repo, official doc, Notion or Spacefast guide
//   "prompt"   -> Expandable card with a copy-paste prompt / command block
//   "playbook" -> Expandable card with a swipeable slide preview deck
//
// Set `featured: true` to render the card in signature Signal Red.
// Every `id` also works as a deep link: yoursite.com/#<id>
// =============================================================================

window.OMKAI_CONFIG = {
  handle: "@omkai.dev",
  brandTop: "OMKAI",
  brandBottom: "Vault",
  taglineBadge: "Claude + AI tools",
  subtitle: "every free tool, prompt, and paid playbook from my reels",
  gumroadStoreUrl: "https://omkaidev.gumroad.com",
  instagramUrl: "https://www.instagram.com/omkai.dev/",
  threadsUrl: "https://www.threads.com/@omkai.dev",
  youtubeUrl: "https://www.youtube.com/@omkaidev",
  avatar: "assets/omkai-avatar.jpg",
};

// Paid Digital Products & Gumroad Guides (shown in the top Storefront section)
window.OMKAI_PRODUCTS = [
  {
    id: "zero-credit-3d-reels",
    keyword: "3DREELS",
    title: "The Zero-Credit 3D Reels Playbook + Starter Kit",
    description:
      "Build a 1080×1920 coded 3D Reels channel locally with $0/clip in video and voice API fees. Includes the 10-page illustrated guide, 3 master prompts, drop-in rules file, and 4 starter scripts.",
    price: "$5",
    oldPrice: "$15",
    priceNote: "Launch price · India PPP enabled",
    badge: "Best seller",
    meta: "10-page PDF + starter kit",
    cover: "assets/cover-zero-credit-3d.jpg",
    coverAlt: "The Zero-Credit 3D Reels Playbook cover showing a 3D animated studio scene",
    url: "https://omkaidev.gumroad.com/l/zero-credit-3d-reels",
    ctaLabel: "Get on Gumroad",
    featured: true,
    highlights: [
      "5-stage local autopilot workflow from trend scan to scheduling",
      "15-minute Windows & macOS setup without broken dependencies",
      "Local neural voice, word-locked captions & -14 LUFS audio master",
    ],
  },
  {
    id: "coded-3d-shorts",
    keyword: "CEL3D",
    title: "Coded Cel-Shaded 3D Shorts Playbook",
    description:
      "Make story-driven cel-shaded 3D vertical Shorts in pure code—zero AI video generators and zero monthly credits. Covers the 6-beat format, camera moves, and 9 real bug fixes.",
    price: "$1",
    oldPrice: "$5",
    priceNote: "80% off launch · instant PDF",
    badge: "New drop",
    meta: "7-page PDF · 8 prompts",
    cover: "assets/cover-coded-3d-shorts.jpg",
    coverAlt: "Coded Cel-Shaded 3D Shorts Playbook cover with 6-beat storyboard preview",
    // Replace with your direct /l/<slug> URL once published on Gumroad
    url: "https://omkaidev.gumroad.com",
    ctaLabel: "Get on Gumroad",
    featured: false,
    highlights: [
      "Measured 6-beat viral Short structure and pacing table",
      "8 copy-paste prompts plus a 1-prompt quick version",
      "9 tested rendering, timing, and layout fixes",
    ],
  },
];

// Free Resources, Playbooks, Prompts, and Repos from Reels
window.OMKAI_RESOURCES = [
  {
    id: "autopilot",
    keyword: "AUTOPILOT",
    category: "guide",
    type: "playbook",
    icon: "sparkles",
    badge: "Free playbook",
    title: "Claude Code Reels Autopilot Stack",
    description:
      "The 5-stage workflow turning a topic or reference into a finished vertical reel. Tap to swipe through the overview.",
    meta: "4 slides · omkai.dev",
    url: "https://omkai-claude-autopilot.space.fast/",
    urlLabel: "Open full web guide",
    featured: false,
    slides: [
      {
        eyebrow: "FREE GUIDE · AUTOPILOT STACK",
        heading: "How one reel gets built locally",
        accent: "End to end in code",
        body: "Five open-source tools chained inside Claude Code handle research, scripting, local voice, 3D visuals, and export with zero video API credits.",
        chips: ["Windows & Mac", "1080×1920", "Copy-paste setup"],
        footer: "01 / 04",
      },
      {
        eyebrow: "STEP 01 · RESEARCH & SCRIPT",
        heading: "Start from proof, not guesswork",
        accent: "Hook + beat sheet",
        body: "Break down a reference frame by frame, verify fresh facts against official docs, and cut dead air before a single frame renders.",
        chips: ["Frame sheet", "Fresh facts", "190 wpm target"],
        footer: "02 / 04",
      },
      {
        eyebrow: "STEP 02 · VOICE & CAPTIONS",
        heading: "Voice timing drives every cut",
        accent: "Millisecond lock",
        body: "Generate local narration, align every spoken word, synthesize punchy SFX in code, and master the mix to -14 LUFS for Instagram.",
        chips: ["Local TTS", "Procedural SFX", "-14 LUFS"],
        footer: "03 / 04",
      },
      {
        eyebrow: "STEP 03 · 3D RENDER & QA",
        heading: "Audit snapshots before exporting",
        accent: "Zero wasted renders",
        body: "Check contrast, safe zones, and transitions on a contact sheet first, then render deterministic frames straight to MP4.",
        chips: ["Snapshot QA", "Safe zones", "H.264 / AAC"],
        footer: "04 / 04",
      },
    ],
  },
  {
    id: "ai-certs-2027",
    keyword: "CERTS",
    category: "guide",
    type: "link",
    icon: "award",
    badge: "Free guide",
    title: "2027 AI Certifications Guide",
    description:
      "All 5 official certification links, exact costs, realistic prep times, and free study paths in one clean page.",
    meta: "Spacefast guide · omkai.dev",
    url: "https://omkai-ai-certs-2027.space.fast/",
    featured: false,
  },
  {
    id: "open-ultron",
    keyword: "ULTRON",
    category: "prompt",
    type: "prompt",
    icon: "terminal",
    badge: "Copy prompt",
    title: "OpenUltron 1-Paste Setup Prompt",
    description:
      "Paste this into Claude Code or Antigravity to install OpenUltron with local Ollama fallback and voice ID.",
    meta: "Tap to see the prompt",
    prompt: `Set up OpenUltron (https://github.com/codeWithNitish01/OpenUltron) on this machine. First read docs/getting-started/voice-assistant.md inside the repo and follow every step cleanly without skipping checks:
1. Verify/install Python 3.11-3.13, uv, Node.js 22+, and Ollama.
2. Clone the repo, run uv sync --extra desktop --extra voice --extra ultron-desktop --extra browser (add --group desktop-native if Rust is installed), and install frontend/ npm dependencies.
3. Pull qwen3.5:2b in Ollama for local fallback + private screen vision and test that it replies.
4. Install omniroute (127.0.0.1:20128) and guide me to add my free NVIDIA Nemotron and optional OpenRouter keys into ~/.openjarvis/cloud-keys.env with ultron-free configured.
5. Keep everything bound to 127.0.0.1 only, start Ultron, and walk me through Local Voice ID so it responds to my voice. Tell me in one line per step as you go.`,
    url: "https://github.com/codeWithNitish01/OpenUltron",
    urlLabel: "OpenUltron on GitHub",
    featured: true,
  },
  {
    id: "unslop",
    keyword: "UNSLOP",
    category: "prompt",
    type: "prompt",
    icon: "wand",
    badge: "Reel skill",
    title: "/unslop Design Polish Skill",
    description:
      "Damir Sokolovsky's 9-pass redline skill that turns generic AI UIs into crisp, intentional interfaces.",
    meta: "Tap for 1-line install",
    prompt: `claude plugin install unslop --marketplace heydamir/unslop

# Older Claude Code versions:
claude plugin marketplace add heydamir/unslop
claude plugin install unslop@heydamir

# Then run inside any project:
/unslop <paste-your-url-or-local-app>`,
    url: "https://github.com/heydamir/unslop",
    urlLabel: "heydamir/unslop",
    featured: false,
  },
  {
    id: "markdown",
    keyword: "MARKDOWN",
    category: "prompt",
    type: "prompt",
    icon: "file-text",
    badge: "Prompt + CLI",
    title: "Microsoft MarkItDown Setup",
    description:
      "Convert PDFs, DOCX, XLSX, PPTX, and YouTube transcripts into clean Markdown before feeding them to Claude.",
    meta: "MIT · Python 3.10+",
    prompt: `pip install "markitdown[all]"

# Convert any document or YouTube URL
markitdown report.pdf -o report.md
markitdown "https://www.youtube.com/watch?v=VIDEO_ID" -o transcript.md

# Batch convert a folder (bash)
for f in *.pdf *.docx *.xlsx *.pptx; do markitdown "$f" -o "\${f%.*}.md"; done`,
    url: "https://github.com/microsoft/markitdown",
    urlLabel: "microsoft/markitdown",
    featured: false,
  },
  {
    id: "wan22",
    keyword: "WAN",
    category: "tool",
    type: "link",
    icon: "video",
    badge: "Open weights",
    title: "Wan 2.2 AI Video Model",
    description:
      "Alibaba's open-source text-to-video and image-to-video model (Apache 2.0) you can run locally.",
    meta: "Wan-Video · GitHub",
    url: "https://github.com/Wan-Video/Wan2.2",
    secondaryUrl: "https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B",
    secondaryLabel: "Hugging Face",
    featured: true,
  },
  {
    id: "studio",
    keyword: "STUDIO",
    category: "tool",
    type: "link",
    icon: "clapperboard",
    badge: "Open source",
    title: "Open Generative AI",
    description:
      "Open-source Higgsfield alternative with cinema studio workflows, multi-model routing, and desktop app.",
    meta: "Anil-matcha · GitHub",
    url: "https://github.com/Anil-matcha/Open-Generative-AI",
    secondaryUrl: "https://github.com/wide-trace/open-higgsfield",
    secondaryLabel: "Open Higgsfield",
    featured: false,
  },
  {
    id: "autoclip",
    keyword: "CLIP",
    category: "tool",
    type: "link",
    icon: "scissors",
    badge: "MCP ready",
    title: "AutoClip (AI Clipping Stack)",
    description:
      "Open-source OpusClip alternative with speaker tracking, 9:16 crop, subtitles, and an MCP server.",
    meta: "zhouxiaoka · GitHub",
    url: "https://github.com/zhouxiaoka/autoclip",
    secondaryUrl: "https://github.com/yt-dlp/yt-dlp",
    secondaryLabel: "yt-dlp",
    featured: false,
  },
  {
    id: "postiz",
    keyword: "POSTIZ",
    category: "tool",
    type: "link",
    icon: "calendar",
    badge: "Open source",
    title: "Postiz Social Scheduler",
    description:
      "Self-hosted scheduler from the AI clipping stack to pair with yt-dlp and AutoClip for hands-free posting.",
    meta: "gitroomhq · GitHub",
    url: "https://github.com/gitroomhq/postiz-app",
    featured: false,
  },
  {
    id: "claude-ultra",
    keyword: "CLAUDE",
    category: "credits",
    type: "link",
    icon: "gift",
    badge: "Official program",
    title: "Claude for Open Source (6 Months)",
    description:
      "Apply for Anthropic's official open-source maintainer program for 6 months of Claude Ultra if eligible.",
    meta: "claude.com · Official",
    url: "https://claude.com/open-source-max",
    featured: true,
  },
  {
    id: "zed-student",
    keyword: "ZEDFREE",
    category: "credits",
    type: "link",
    icon: "graduation-cap",
    badge: "Student perk",
    title: "Zed Pro Free for Students",
    description:
      "12 months of Zed Pro for enrolled students with a 30+ day old GitHub account and college email.",
    meta: "dashboard.zed.dev · Education",
    url: "https://dashboard.zed.dev/education/apply",
    featured: false,
  },
  {
    id: "free-claude-code",
    keyword: "PASS",
    category: "credits",
    type: "link",
    icon: "router",
    badge: "Router stack",
    title: "Free Claude Code + OmniRoute",
    description:
      "Proxy and smart router repos from the Hindi free-router reel to swap in alternative model endpoints.",
    meta: "Alishahryar1 · GitHub",
    url: "https://github.com/Alishahryar1/free-claude-code",
    secondaryUrl: "https://github.com/cheaper-inference/OmniRoute",
    secondaryLabel: "OmniRoute",
    featured: false,
  },
  {
    id: "legalfix",
    keyword: "LEGALFIX",
    category: "guide",
    type: "link",
    icon: "shield",
    badge: "Free prompt",
    title: "LEGALFIX: 6-Risk App Audit Prompt",
    description:
      "Audit your vibe-coded web app for common legal risks (COPPA, CAN-SPAM, DMCA, privacy). Not legal advice.",
    meta: "Notion page · omkai.dev",
    url: "https://omkai.notion.site/LEGALFIX-the-prompt-that-checks-your-app-for-6-legal-risks-428bb191f00c818ea5cbd485ba5147a4",
    featured: false,
  },
  {
    id: "claude-mods",
    keyword: "CLAUDEMODS",
    category: "guide",
    type: "link",
    icon: "sliders",
    badge: "Free guide",
    title: "Claude Code Mods: 3 to Build Today",
    description:
      "Step-by-step Notion walkthrough covering three practical mods to customize your Claude Code workflow.",
    meta: "Notion page · omkai.dev",
    url: "https://omkai.notion.site/Claude-Code-Mods-3-to-build-today-426bb191f00c81a8a131ddc918279b91",
    featured: false,
  },
  {
    id: "internbot",
    keyword: "INTERNBOT",
    category: "guide",
    type: "link",
    icon: "briefcase",
    badge: "Free guide",
    title: "AutoInternshipClaude Setup Guide",
    description:
      "Skills, Chrome extension, and setup prompts to streamline repetitive internship applications.",
    meta: "pqthangv · MIT · Notion + GitHub",
    url: "https://omkai.notion.site/Let-Claude-Fill-Out-Your-Internship-Applications-AutoInternshipClaude-42bbb191f00c801ea7dec832a1a52832",
    secondaryUrl: "https://github.com/pqthangv/AutoInternshipClaude",
    secondaryLabel: "GitHub",
    featured: false,
  },
  {
    id: "court-skill",
    keyword: "CLAUDECOURT",
    category: "tool",
    type: "link",
    icon: "scale",
    badge: "MIT skill",
    title: "/court Skill by Alex Chen",
    description:
      "Put your idea on trial with prosecutor, defense, rebuttals, 12 blind persona jurors, and a judge.",
    meta: "alexyc9381 · GitHub",
    url: "https://github.com/alexyc9381/court-skill",
    featured: false,
  },
  {
    id: "yt-agent",
    keyword: "YTAGENT",
    category: "tool",
    type: "link",
    icon: "play-square",
    badge: "11 skills",
    title: "YouTube Agent Skill",
    description:
      "11 Claude skills that help run a YouTube channel: hooks, scripts, titles, thumbnails, and audits.",
    meta: "Jakeschincariol · GitHub",
    url: "https://github.com/Jakeschincariol/youtube-agent-skill",
    secondaryUrl: "https://github.com/pedrambuilds/youtube-agent-skill",
    secondaryLabel: "12-skill pack",
    featured: false,
  },
  {
    id: "design-skills-stack",
    keyword: "DESIGN",
    category: "tool",
    type: "link",
    icon: "palette",
    badge: "4-skill stack",
    title: "UI UX Pro Max + Design Skills",
    description:
      "The 4-skill frontend stack from the redesign reel: UI UX Pro Max, Hallmark, Impeccable, and Unslop.",
    meta: "nextlevelbuilder · GitHub",
    url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
    secondaryUrl: "https://github.com/Nutlope/hallmark",
    secondaryLabel: "Hallmark",
    featured: false,
  },
  {
    id: "google-harness2",
    keyword: "HARNESS2",
    category: "tool",
    type: "link",
    icon: "cpu",
    badge: "Google Research",
    title: "Harness2 Agent Evaluation",
    description:
      "Open-source framework from Google Research with docs, benchmarks, and companion paper.",
    meta: "google-research · GitHub",
    url: "https://github.com/google-research/harness2",
    secondaryUrl: "https://harness2.github.io",
    secondaryLabel: "Docs",
    featured: false,
  },
  {
    id: "paper-orchestra",
    keyword: "PAPERKIT",
    category: "tool",
    type: "link",
    icon: "book-open",
    badge: "Apache 2.0",
    title: "PaperOrchestra",
    description:
      "AI research paper writer open-sourced by Google Research. Bring your Gemini or OpenAI key.",
    meta: "google-research · GitHub",
    url: "https://github.com/google-research/paper-orchestra",
    featured: false,
  },
  {
    id: "billion-context",
    keyword: "FOLDCHAT",
    category: "tool",
    type: "link",
    icon: "layers",
    badge: "Claude plugin",
    title: "billion-context",
    description:
      "Fold long coding sessions cleanly in Claude Code so context stays sharp across large refactors.",
    meta: "ranxianglei · GitHub",
    url: "https://github.com/ranxianglei/billion-context",
    featured: false,
  },
  {
    id: "strata-local",
    keyword: "STRATA",
    category: "tool",
    type: "link",
    icon: "hard-drive",
    badge: "Local model",
    title: "Strata + Qwen3.8-Flash-Next",
    description:
      "One-click desktop installer for Windows, macOS, and Linux paired with the open-weights MoE model.",
    meta: "Niko1221 · GitHub",
    url: "https://github.com/Niko1221/Strata",
    secondaryUrl: "https://huggingface.co/Qwen/Qwen3.8-Flash-Next",
    secondaryLabel: "Model weights",
    featured: false,
  },
];
