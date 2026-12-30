// =============================================================================
// omkai.dev — Reels Resource Hub Data
// Complete, deduplicated vault of every free resource, prompt, guide, and
// paid Gumroad product from C:\dev\reel.
//
// Card types:
//   "gumroad"  -> Paid playbook / digital kit linking to Gumroad
//   "link"     -> External repo, official doc, Notion or Spacefast guide
//   "prompt"   -> Expandable card with a copy-paste prompt / command block
//   "playbook" -> Expandable card with a swipeable slide preview deck
//
// Set `featured: true` to render the card in signature Signal Red.
// Every `id` (and `keyword`) also works as a deep link: omkaidev.vercel.app/#<id>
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
  support: {
    upiId: "patilomkar0806@okaxis",
    upiName: "Omkar Patil",
    qrImage: "assets/gpay-qr.jpg",
    note: "omkai.dev vault tip",
  },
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
    priceNote: "Launch $5 · 2-Playbook Bundle $7 · India PPP",
    badge: "Best seller",
    meta: "10-page PDF + starter kit",
    cover: "assets/cover-zero-credit-3d.jpg",
    coverAlt: "The Zero-Credit 3D Reels Playbook cover showing a 3D animated studio scene",
    url: "https://omkaidev.gumroad.com/l/zero-credit-3d-reels?utm_source=omkai_hub&utm_medium=storefront&utm_campaign=sprint_dec26&utm_content=card1",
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
    price: "$3",
    oldPrice: "$5",
    priceNote: "40% off launch · or +$2 inside 3D Reels Bundle",
    badge: "New drop",
    meta: "7-page PDF · 8 prompts",
    cover: "assets/cover-coded-3d-shorts.jpg",
    coverAlt: "Coded Cel-Shaded 3D Shorts Playbook cover with 6-beat storyboard preview",
    url: "https://omkaidev.gumroad.com/l/coded-3d-shorts?utm_source=omkai_hub&utm_medium=storefront&utm_campaign=sprint_dec26&utm_content=card2",
    ctaLabel: "Get on Gumroad",
    featured: false,
    highlights: [
      "Measured 6-beat viral Short structure and pacing table",
      "8 copy-paste prompts plus a 1-prompt quick version",
      "9 tested rendering, timing, and layout fixes",
    ],
  },
];

// Free Resources, Playbooks, Prompts, and Repos from Reels (deduplicated)
window.OMKAI_RESOURCES = [
  {
    id: "decepticon-ai-hacker",
    keyword: "HACK",
    category: "tool",
    type: "link",
    icon: "terminal",
    badge: "New · Open Source",
    title: "Decepticon — Claude Code for Hacking (Bitter Security)",
    description:
      "Open-source multi-agent red-teaming framework (Apache-2.0) that scored 102/104 on XBOW using a planner-only boss agent, 16 isolated specialists with fresh memory per task, and a Kali Linux Docker sandbox. Use strictly on systems you own or have permission to test.",
    meta: "github.com/BitterSecurity/Decepticon · Apache-2.0",
    url: "https://github.com/BitterSecurity/Decepticon",
    ctaLabel: "Open GitHub Repo",
  },
  {
    id: "obscura-rust-browser",
    keyword: "OBSCURA",
    category: "tool",
    type: "link",
    icon: "terminal",
    badge: "New · Open Source",
    title: "Obscura — 10x Faster Rust Browser for AI Agents",
    description:
      "Open-source headless browser written in Rust (Apache-2.0) that strips Chrome bloat to load pages in ~51ms vs 500ms, supports Puppeteer & Playwright over CDP (ws://127.0.0.1:9222), and inspired Cloudflare's Kitesurf browser.",
    meta: "github.com/h4ckf0r0day/obscura · Apache-2.0",
    url: "https://github.com/h4ckf0r0day/obscura",
    ctaLabel: "Open Obscura GitHub",
    secondaryUrl: "https://blog.cloudflare.com/kitesurf",
    secondaryLabel: "Cloudflare Kitesurf Post",
  },
  {
    id: "claude-weekly-credit",
    keyword: "CLAUDE",
    category: "tool",
    type: "link",
    icon: "sparkles",
    badge: "New · Official Offer",
    title: "Claude ₹46,000 ($500) Weekly Free Credit",
    description:
      "Official Anthropic offer giving up to $3,500 in usage credits ($500/week through January 8) for Pro, Max, Ultra & Teams users trying Claude Duet.",
    meta: "x.com/claudeai · Claim before Jan 8",
    url: "https://x.com/claudeai/status/2131090980371575010?s=20",
    ctaLabel: "Here It Is — Open",
  },
  {
    id: "v0-free-ai-models",
    keyword: "UNLOCK",
    category: "tool",
    type: "link",
    icon: "sparkles",
    badge: "New · Free Tier",
    title: "v0 by Vercel — Build with GPT, Claude & Gemini",
    description:
      "Vercel's AI app builder. Describe what you want, pick a model (GPT, Claude or Gemini), and get a working app or UI. Free starter tier, paid credit plans for heavier use.",
    meta: "v0.app · Free starter tier",
    url: "https://v0.app/",
    ctaLabel: "Open v0 Free",
  },
  {
    id: "infinall-claude-fable",
    keyword: "FABLE",
    category: "tool",
    type: "link",
    icon: "sparkles",
    badge: "New · Free Promo Window",
    title: "Infinall AI — Free Claude Fable 5.2, Opus & Sonnet",
    description:
      "All-in-one AI workspace unlocking Claude Fable 5.2, Opus, and Sonnet on its limited-time free promo window — no credit card required.",
    meta: "infinall.ai · Limited free window",
    url: "https://infinall.ai/",
    ctaLabel: "Open Infinall Free",
  },
  {
    id: "brink-mac-trackpad",
    keyword: "BRINK",
    category: "tool",
    type: "link",
    icon: "sparkles",
    badge: "New · Free Mac App",
    title: "Brink — MacBook Trackpad Edge Sliders",
    description:
      "Free macOS menu bar app (no account needed) turning all 4 edges of your MacBook trackpad into tactile haptic sliders: right = volume, left = screen brightness, top = keyboard light, bottom = video scrub + tap to pause.",
    meta: "zerowing.in/brink · macOS 13+ · Free",
    url: "https://zerowing.in/brink/",
    ctaLabel: "Download Brink (Free)",
  },
  {
    id: "claude-iphone-widgets",
    keyword: "WIDGET",
    category: "prompt",
    type: "link",
    icon: "sparkles",
    badge: "New · 10 Prompts",
    title: "10 Best Claude iPhone Widget Prompts",
    description:
      "Copy-paste prompts to turn your iPhone home screen into a live dashboard with Claude custom widgets on iOS 26.4+ — morning brief, Google Sheets budget, habit heatmap, and one-tap Archive.",
    meta: "Interactive prompt page · Free",
    url: "https://omkaidev.vercel.app/widgets",
    ctaLabel: "Open 10 prompts",
  },
  {
    id: "codex-oss-free",
    keyword: "CODEX",
    category: "tool",
    type: "link",
    icon: "sparkles",
    badge: "New · 6 mo Pro Free",
    title: "OpenAI Codex for Open Source (6 Months ChatGPT Pro Free)",
    description:
      "Official OpenAI grant giving active open-source maintainers 6 months of ChatGPT Pro (worth ₹64,000) with Codex, API credits, and conditional Codex Security access.",
    meta: "openai.com/form/codex-for-oss · Official OpenAI",
    url: "https://openai.com/form/codex-for-oss/",
    urlLabel: "Open Official Application Form",
    featured: false,
  },
  {
    id: "wifi-claude-code",
    keyword: "WIFI",
    category: "guide",
    type: "link",
    icon: "terminal",
    badge: "New · Free guide",
    title: "Make Your Wi-Fi Faster With Claude Code",
    description:
      "Every copy-paste prompt from my Wi-Fi reel: router speed test, background bandwidth hogs, 5 GHz & DNS fixes, unknown device flagging, backup & instant undo.",
    meta: "omkaidev.vercel.app/wifi.html · 7 prompts",
    url: "https://omkaidev.vercel.app/wifi.html",
    urlLabel: "Open Wi-Fi Prompts Guide",
    featured: false,
  },
  {
    id: "anthropic-rattle",
    keyword: "RATTLE",
    category: "guide",
    type: "link",
    icon: "terminal",
    badge: "New · 30K+ ★",
    title: "Anthropic Rattle + AnTT Interactive Docs",
    description:
      "Anthropic's open-source Rust-like language built for AI agents that proves code won't crash at compile time. Interactive contract builder, Agent Skills & examples (research preview).",
    meta: "rattlelang.dev · Apache-2.0",
    url: "https://rattlelang.dev/",
    urlLabel: "Open Rattle Docs",
    secondaryUrl: "https://github.com/anthropics/rattle",
    secondaryLabel: "GitHub Repo",
    featured: false,
  },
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
    secondaryUrl: "https://omkaidev.gumroad.com/l/zero-credit-3d-reels?utm_source=omkai_hub&utm_medium=autopilot_bridge&utm_campaign=sprint_dec26&utm_content=free_card",
    secondaryLabel: "Get Starter Kit ($5)",
    featured: false,
    slides: [
      {
        eyebrow: "Free guide · Autopilot stack",
        heading: "How one reel gets built locally",
        accent: "End to end in code",
        body: "Five open-source tools chained inside Claude Code handle research, scripting, local voice, 3D visuals, and export with zero video API credits.",
        chips: ["Windows & Mac", "1080×1920", "Copy-paste setup"],
        footer: "01 / 04",
      },
      {
        eyebrow: "Step 01 · Research & script",
        heading: "Start from proof, not guesswork",
        accent: "Hook + beat sheet",
        body: "Break down a reference frame by frame, verify fresh facts against official docs, and cut dead air before a single frame renders.",
        chips: ["Frame sheet", "Fresh facts", "190 wpm target"],
        footer: "02 / 04",
      },
      {
        eyebrow: "Step 02 · Voice & captions",
        heading: "Voice timing drives every cut",
        accent: "Millisecond lock",
        body: "Generate local narration, align every spoken word, synthesize punchy SFX in code, and master the mix to -14 LUFS for Instagram.",
        chips: ["Local TTS", "Procedural SFX", "-14 LUFS"],
        footer: "03 / 04",
      },
      {
        eyebrow: "Step 03 · 3D render & QA",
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
      "Paste this into Claude Code or Antigravity to install OpenUltron (built on Stanford's OpenJarvis) with local Ollama fallback and voice ID.",
    meta: "Tap to see the prompt",
    prompt: `Set up OpenUltron (https://github.com/codeWithNitish01/OpenUltron) on this machine. First read docs/getting-started/voice-assistant.md inside the repo and follow every step cleanly without skipping checks:
1. Verify/install Python 3.11-3.13, uv, Node.js 22+, and Ollama.
2. Clone the repo, run uv sync --extra desktop --extra voice --extra ultron-desktop --extra browser (add --group desktop-native if Rust is installed), and install frontend/ npm dependencies.
3. Pull qwen3.5:2b in Ollama for local fallback + private screen vision and test that it replies.
4. Install omniroute (127.0.0.1:20128) and guide me to add my free NVIDIA Nemotron and optional OpenRouter keys into ~/.openjarvis/cloud-keys.env with ultron-free configured.
5. Keep everything bound to 127.0.0.1 only, start Ultron, and walk me through Local Voice ID so it responds to my voice. Tell me in one line per step as you go.`,
    url: "https://github.com/codeWithNitish01/OpenUltron",
    urlLabel: "OpenUltron on GitHub",
    secondaryUrl: "https://github.com/open-jarvis/OpenJarvis",
    secondaryLabel: "Upstream OpenJarvis",
    featured: true,
  },
  {
    id: "claude-32-repos",
    keyword: "REPOKIT",
    category: "prompt",
    type: "prompt",
    icon: "layers",
    badge: "32 repos",
    title: "32 Claude Code GitHub Repos",
    description:
      "The full curated directory from the 32-repos carousel across memory, tokens, skills, design, tools, planning, and control.",
    meta: "Tap to copy all 32 repos",
    prompt: `Add https://github.com/ before each repo:

Memory: thedotmack/claude-mem, gastownhall/beads, upstash/context7, Graphify-Labs/graphify
Tokens: JuliusBrussee/caveman, rtk-ai/rtk, headroomlabs-ai/headroom, yamadashy/repomix
Skills: obra/superpowers, mattpocock/skills, anthropics/skills, multica-ai/andrej-karpathy-skills
Design: nextlevelbuilder/ui-ux-pro-max-skill, Leonxlnx/taste-skill
Tools: microsoft/playwright-mcp, github/github-mcp-server, oraios/serena, firecrawl/firecrawl
Plan: OthmanAdi/planning-with-files, BloopAI/vibe-kanban, garrytan/gstack, DietrichGebert/ponytail
Control: jarrodwatts/claude-hud, farion1231/cc-switch, musistudio/claude-code-router, affaan-m/ECC
Collections: anthropics/claude-plugins-official, wshobson/agents, hesreallyhim/awesome-claude-code, punkpeye/awesome-mcp-servers, ComposioHQ/awesome-claude-skills, x1xhlol/system-prompts-and-models-of-ai-tools`,
    url: "https://github.com/hesreallyhim/awesome-claude-code",
    urlLabel: "Awesome Claude Code",
    featured: false,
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
    id: "design-skills-stack",
    keyword: "DESIGN",
    category: "prompt",
    type: "prompt",
    icon: "palette",
    badge: "4-skill stack",
    title: "UI UX Pro Max + Frontend Design Stack",
    description:
      "All 4 design skills from the redesign reel plus Anthropic's frontend-design skill in one copy-paste list.",
    meta: "Tap for all 5 repos",
    prompt: `1. UI UX Pro Max: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
2. Hallmark: https://github.com/Nutlope/hallmark
3. Impeccable: https://github.com/pbakaus/impeccable
4. Unslop: https://github.com/heydamir/unslop
5. Bonus (Anthropic Skills): https://github.com/anthropics/skills`,
    url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
    urlLabel: "UI UX Pro Max",
    secondaryUrl: "https://github.com/pbakaus/impeccable",
    secondaryLabel: "Impeccable",
    featured: false,
  },
  {
    id: "claude-5-plugins",
    keyword: "PLUGKIT",
    category: "prompt",
    type: "prompt",
    icon: "sliders",
    badge: "5 plugins",
    title: "5 Claude Code Plugins + Install Commands",
    description:
      "Claude Mem, Context7, Anthropic Setup, Google Elephant-Goldfish, and 21st.dev MCP with exact setup lines.",
    meta: "Tap for install commands",
    prompt: `1) Claude Mem (memory): https://github.com/thedotmack/claude-mem
/plugin marketplace add thedotmack/claude-mem
/plugin install claude-mem

2) Context7 (latest docs): https://github.com/upstash/context7
npx ctx7 setup --claude

3) Claude Code Setup (Anthropic official): https://github.com/anthropics/claude-plugins-official
/plugin install claude-code-setup@claude-plugins-official

4) Elephant-Goldfish (Google): https://github.com/google/elephant-goldfish-model
claude plugin marketplace add google/elephant-goldfish-model
claude plugin install egm@egm

5) 21st.dev (12,000+ UI components): https://21st.dev/mcp
npx @21st-dev/cli@latest init --client claude`,
    url: "https://github.com/thedotmack/claude-mem",
    urlLabel: "Claude Mem",
    secondaryUrl: "https://21st.dev/mcp",
    secondaryLabel: "21st.dev MCP",
    featured: false,
  },
  {
    id: "skills5",
    keyword: "SKILLPACK",
    category: "prompt",
    type: "prompt",
    icon: "briefcase",
    badge: "5 skills",
    title: "5 Essential Claude Skills Pack",
    description:
      "Founder Skill, Napkin, Ponytail, Claude Mem, and Awesome Design MD (83 site DESIGN.md files).",
    meta: "Tap for install commands",
    prompt: `1) Founder Skill (AI board): https://github.com/Jakeschincariol/founder-skill
/plugin marketplace add Jakeschincariol/founder-skill
/plugin install founder-skill@founder-skill

2) Napkin (mistake notebook): https://github.com/blader/napkin
git clone https://github.com/blader/napkin.git ~/.claude/skills/napkin

3) Ponytail (less code): https://github.com/DietrichGebert/ponytail
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail

4) Claude Mem (memory across chats): https://github.com/thedotmack/claude-mem
npx claude-mem install

5) Awesome Design MD (83 DESIGN.md files): https://github.com/VoltAgent/awesome-design-md`,
    url: "https://github.com/VoltAgent/awesome-design-md",
    urlLabel: "Awesome Design MD",
    secondaryUrl: "https://github.com/Jakeschincariol/founder-skill",
    secondaryLabel: "Founder Skill",
    featured: false,
  },
  {
    id: "free-tokens-skills",
    keyword: "TOKENSTACK",
    category: "prompt",
    type: "prompt",
    icon: "cpu",
    badge: "5 tools",
    title: "5 Free-Model & Token-Saving Tools",
    description:
      "OmniRoute, FreeLLMAPI, Ponytail, Graphify, and Addy Osmani's Agent Skills with verified setup commands.",
    meta: "Tap for setup commands",
    prompt: `1) OmniRoute (free AI gateway): https://github.com/cheaper-inference/OmniRoute

2) FreeLLMAPI (unified free tiers, Node 20+): https://github.com/tashfeenahmed/freellmapi

3) Ponytail (write only needed code): https://github.com/DietrichGebert/ponytail
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail

4) Graphify (codebase knowledge graph): https://github.com/Graphify-Labs/graphify
uv tool install graphifyy && graphify install

5) Agent Skills by Addy Osmani: https://github.com/addyosmani/agent-skills
npx skills add addyosmani/agent-skills`,
    url: "https://github.com/tashfeenahmed/freellmapi",
    urlLabel: "FreeLLMAPI",
    secondaryUrl: "https://github.com/Graphify-Labs/graphify",
    secondaryLabel: "Graphify",
    featured: false,
  },
  {
    id: "prompt-master",
    keyword: "PROMPTKIT",
    category: "prompt",
    type: "prompt",
    icon: "file-text",
    badge: "Claude skill",
    title: "Prompt Master Skill",
    description:
      "Uploadable Claude skill that writes stronger, tool-specific prompts using /prompt-master.",
    meta: "nidhinjs · GitHub",
    prompt: `Repo: https://github.com/nidhinjs/prompt-master

Install in Claude (web or desktop):
1) On GitHub tap Code > Download ZIP
2) Open Customize > Skills > + > Create skill > Upload a skill and pick the ZIP
3) Switch it on (needs Code execution enabled in Settings > Capabilities)
4) Use it by typing: /prompt-master <what you need and which tool>`,
    url: "https://github.com/nidhinjs/prompt-master",
    urlLabel: "nidhinjs/prompt-master",
    featured: false,
  },
  {
    id: "base-memory",
    keyword: "BASEMODE",
    category: "prompt",
    type: "prompt",
    icon: "hard-drive",
    badge: "Memory layer",
    title: "base Memory Layer for Claude Code",
    description:
      "Stop re-explaining your project in every new chat. One-line Windows & macOS/Linux installers.",
    meta: "ChristopherKahler · GitHub",
    prompt: `# Windows (PowerShell):
irm https://raw.githubusercontent.com/ChristopherKahler/base/main/install.ps1 | iex

# Mac / Linux:
curl -fsSL https://raw.githubusercontent.com/ChristopherKahler/base/main/install.sh | sh

# Inside your project:
cd my-project
base scaffold`,
    url: "https://github.com/ChristopherKahler/base",
    urlLabel: "ChristopherKahler/base",
    featured: false,
  },
  {
    id: "claude-advisor",
    keyword: "ADVISOR",
    category: "prompt",
    type: "prompt",
    icon: "sparkles",
    badge: "Claude tip",
    title: "Claude Code /advisor Setup",
    description:
      "Run a cheaper main model like Sonnet and consult Opus only when planning or stuck on hard calls.",
    meta: "Official docs + skill",
    prompt: `# Inside Claude Code:
/model sonnet
/advisor opus

# Before a big change, type:
"consult the advisor before you continue"

# Turn it off anytime:
/advisor off`,
    url: "https://code.claude.com/docs/en/advisor",
    urlLabel: "Official /advisor docs",
    secondaryUrl: "https://github.com/aivsomkar/advisor-strategy-skill",
    secondaryLabel: "Cursor / Gemini CLI skill",
    featured: false,
  },
  {
    id: "claude-edits",
    keyword: "EDIT",
    category: "prompt",
    type: "prompt",
    icon: "clapperboard",
    badge: "3 prompts",
    title: "Instagram Edits + Claude Code Prompts",
    description:
      "Connect free Edits for Mac (Apple silicon) to Claude Code for automated rough cuts and captions.",
    meta: "Tap for all 3 prompts",
    prompt: `Setup:
1. Download Edits for Mac at https://edits.instagram.com (Apple silicon M1+)
2. Settings > Automation > Enable Automation Server
3. Copy the Claude Code command under Connect an AI client and run it in Terminal.

Prompt 1 (Talking head):
"Open interview.mp4 from Downloads. Cut every pause over 0.5 seconds, keep it under 45 seconds, add bold white captions, two words at a time."

Prompt 2 (Clean-up):
"Open tutorial.mp4. Remove filler words like um and uh and any repeated takes. Don't change anything else."

Prompt 3 (Captions only):
"Open reel.mp4. Don't cut anything. Add bold white captions, two words at a time, in the lower third."`,
    url: "https://edits.instagram.com",
    urlLabel: "Download Edits for Mac",
    featured: false,
  },
  {
    id: "antigravity-models",
    keyword: "MODELMAP",
    category: "prompt",
    type: "prompt",
    icon: "book-open",
    badge: "Workflow map",
    title: "Google Antigravity Model Map",
    description:
      "Which Antigravity model to pick for every step of a build or hackathon, from idea to final diff review.",
    meta: "antigravity.google · Docs",
    prompt: `HACKATHON FLOW IN ANTIGRAVITY:
1. Idea + research: Hydrogen (Medium)
2. Architecture, DB, agent design: Argon once — save as plan.md
3. Build features: Orchestrator, or Hydrogen (High)
4. UI tweaks: Hydrogen (Low)
5. Simple bug: Hydrogen (Low/Medium)
6. Stuck 20+ min: Argon, for that bug only
7. Tests: Hydrogen
8. Final review: Argon (Carbon on Ultra) reads the diff

Tip: plan outside the agent and give small, scoped tasks to stretch weekly quota.`,
    url: "https://antigravity.google/docs/models",
    urlLabel: "Antigravity model docs",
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
    id: "free-ai-tokens",
    keyword: "TOKENS",
    category: "credits",
    type: "prompt",
    icon: "gift",
    badge: "3 free APIs",
    title: "3 Free Daily AI Token API Sites",
    description:
      "One AI API Key, Inferway, and Malibu AI from the free daily tokens reel. Tap to copy all 3 links.",
    meta: "Tap to see all 3 URLs",
    prompt: `1. One AI API Key (free daily tokens):
https://oneaiapikey.com

2. Inferway (zero-retention API, free daily quota):
https://inferway.ai

3. Malibu AI (free daily quota, no card required):
https://malibu.tech

Check each site's current daily limits and terms before using in production.`,
    url: "https://oneaiapikey.com",
    urlLabel: "One AI API Key",
    secondaryUrl: "https://inferway.ai",
    secondaryLabel: "Inferway",
    featured: false,
  },
  {
    id: "freemodel-hindi",
    keyword: "FREEDESK",
    category: "credits",
    type: "prompt",
    icon: "router",
    badge: "Claude Desktop",
    title: "FreeModel + Claude Desktop Setup",
    description:
      "Connect FreeModel's third-party inference endpoint inside Claude Desktop Developer Mode in 30 seconds.",
    meta: "freemodel.in · Setup steps",
    prompt: `1. Create a free account at https://freemodel.in and complete the one-time Telegram verification
2. Copy your API key (starts with fm_)
3. Open Claude Desktop > Help > Troubleshooting > Enable Developer Mode
4. Go to Developer > Configure Third-Party Inference
5. Base URL: https://freemodel.in (do NOT add /v1 or /v1/messages)
6. Paste your fm_ key as Bearer API Key, hit Apply Changes, and restart`,
    url: "https://freemodel.in",
    urlLabel: "Open FreeModel",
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
    id: "x-rewards",
    keyword: "XPAYOUT",
    category: "credits",
    type: "link",
    icon: "award",
    badge: "Creator program",
    title: "X Video Kickstart Application",
    description:
      "Official application page referenced in the X video creator rewards reel.",
    meta: "x-video-kickstart.grok.me",
    url: "https://x-video-kickstart.grok.me/",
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
    id: "cdn-system-design",
    keyword: "CDNKIT",
    category: "guide",
    type: "link",
    icon: "book-open",
    badge: "Free article",
    title: "System Design for Beginners Guide",
    description:
      "Full article by Shivam Bhadani covering CDNs, caching, load balancers, scaling, databases, CAP, and Kafka.",
    meta: "Medium · Free read",
    url: "https://medium.com/@shivambhadani_/system-design-for-beginners-everything-you-need-in-one-article-c74eb702540b",
    featured: false,
  },
  {
    id: "neon-vs-opus",
    keyword: "NEON",
    category: "guide",
    type: "link",
    icon: "cpu",
    badge: "Benchmark",
    title: "Gemini 4 Neon vs Claude Opus 5.5",
    description:
      "Artificial Analysis benchmark breakdown cited in the Neon vs Opus comparison reel.",
    meta: "artificialanalysis.ai",
    url: "https://artificialanalysis.ai/articles/gemini-4-neon-intelligence-gain",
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
    id: "google-harness2",
    keyword: "HARNESS2",
    category: "tool",
    type: "link",
    icon: "cpu",
    badge: "Google Research",
    title: "Harness2 Agent Evaluation",
    description:
      "Open-source framework from Google Research with docs, benchmarks, and companion arXiv paper.",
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
  {
    id: "grok-campus-leads",
    keyword: "GROKBOT",
    category: "tool",
    type: "link",
    icon: "sparkles",
    badge: "Official xAI",
    title: "Grok Campus Leads (1 Yr X Ultra + Grok Bot Free)",
    description:
      "Official xAI university student ambassador program: 1 full year of X Ultra (incl. Grok Bot, Grok Build & API), all-expenses-paid San Francisco kick-off trip, hackathon funding & swag. Spring 2027 closes Jan 5.",
    meta: "grok.com · Student Program",
    url: "https://grok.com/campus-leads",
    featured: true,
  },
];
