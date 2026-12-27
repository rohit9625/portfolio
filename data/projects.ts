import type { Project, ProjectCategory } from "@/types/portfolio";

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "Android",
  "React Native",
  "Backend",
  "Open Source",
];

export const projects: Project[] = [
  {
    slug: "natively",
    index: "01",
    name: "Natively",
    tagline: "Physical-world text recognition and translation on Android.",
    summary:
      "A mobile application focused on understanding and translating text from the physical world, combining on-device OCR with a background-processed backend workflow.",
    role: "Android & Backend Engineer",
    contribution:
      "Built the native Android client with Kotlin, Jetpack Compose, CameraX, and ML Kit OCR alongside Node.js/Express backend services backed by Redis, BullMQ, and Firebase.",
    status: "Active build · Android + Backend",
    categories: ["Android", "Backend"],
    featured: true,
    featuredLayout: "primary",
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "CameraX",
      "ML Kit OCR",
      "MVI / MVVM",
      "Express",
      "Redis",
      "BullMQ",
      "Firebase",
    ],
    coverImage: "/images/projects/natively-cover.webp",
    coverAlt: "Natively Android application interface placeholder",
    coverHint: "16:10 · Camera capture & OCR translation view",
    coverOrientation: "landscape",
    overview: [
      "Natively is a native Android application designed to help users capture, understand, and translate text encountered in the physical world.",
      "The project spans both the mobile client and its supporting backend services, pairing real-time camera capture and optical character recognition with queued asynchronous processing.",
    ],
    context: [
      "Translating printed text directly from a device camera requires balancing responsiveness on mobile hardware with reliable backend processing for heavier translation and media tasks.",
      "Rather than coupling the Android UI directly to blocking network calls, the system separates immediate on-device capture and text extraction from background job execution on the server.",
    ],
    implementation: [
      "Implemented the Android interface using Kotlin and Jetpack Compose structured around MVI and MVVM state management.",
      "Integrated CameraX for camera lifecycle management and capture workflows, paired with ML Kit OCR for extracting text from captured frames.",
      "Connected Firebase services to support application integration requirements.",
      "Built companion backend services in TypeScript using Express, Redis, and BullMQ to handle asynchronous translation and processing queues.",
    ],
    architecture: [
      {
        layer: "01 · Client",
        label: "Android (Kotlin · Compose)",
        detail: "CameraX preview/capture, MVI/MVVM state containers, and translation UI.",
      },
      {
        layer: "02 · Vision",
        label: "ML Kit OCR",
        detail: "On-device text extraction from captured physical-world imagery.",
      },
      {
        layer: "03 · API",
        label: "Express & Firebase",
        detail: "Authenticated API gateway and client-to-backend integration layer.",
      },
      {
        layer: "04 · Async",
        label: "Redis & BullMQ",
        detail: "Queued background job processing decoupled from mobile request latency.",
      },
    ],
    challenges: [
      "Managing CameraX lifecycle transitions alongside Compose UI recomposition without dropping frames or leaking camera resources.",
      "Structuring translation workflows so slow or retried server jobs do not freeze or complicate client screen state.",
      "[Add specific production or device-level challenge notes when finalized.]",
    ],
    solutions: [
      "Separated UI events, state rendering, and side effects using unidirectional MVI/MVVM patterns inside Compose screens.",
      "Offloaded asynchronous backend processing to BullMQ queues backed by Redis so jobs remain retryable and observable.",
      "[Add verified implementation outcomes or release notes when ready.]",
    ],
    screenshots: [
      {
        src: "/images/projects/natively-cover.webp",
        alt: "Natively main camera capture and OCR view placeholder",
        caption: "Placeholder: /images/projects/natively-cover.webp — Camera capture and OCR screen.",
        aspect: "landscape",
      },
      {
        src: "/images/projects/natively-translation.webp",
        alt: "Natively translation output workflow placeholder",
        caption: "Placeholder: /images/projects/natively-translation.webp — Translation output state.",
        aspect: "landscape",
      },
    ],
    links: [
      {
        label: "Android Repository",
        href: "https://github.com/rohit9625/natively",
        kind: "github",
      },
      {
        label: "Backend Repository",
        href: "https://github.com/rohit9625/natively-backend",
        kind: "github",
      },
    ],
  },
  {
    slug: "cross-chat",
    index: "02",
    name: "Cross-Chat",
    tagline: "Real-time cross-platform messaging with WebSocket architecture.",
    summary:
      "A real-time cross-platform communication application engineered with Kotlin, Jetpack Compose, Ktor networking, Socket.IO, and a Node.js/TypeScript backend backed by PostgreSQL.",
    role: "Mobile & Backend Engineer",
    contribution:
      "Engineered the Kotlin/Compose Android client with Ktor and Socket.IO alongside the TypeScript/Node.js real-time server and PostgreSQL schema.",
    status: "Active build · Client + Server",
    categories: ["Android", "Backend"],
    featured: true,
    featuredLayout: "split-left",
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Ktor",
      "Socket.IO",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
    ],
    coverImage: "/images/projects/cross-chat-cover.webp",
    coverAlt: "Cross-Chat real-time messaging application placeholder",
    coverHint: "16:10 · Conversation thread & real-time state",
    coverOrientation: "landscape",
    overview: [
      "Cross-Chat is a real-time communication application focused on reducing friction in cross-platform messaging.",
      "The system combines a native Android client with a persistent, event-driven TypeScript backend communicating over both REST and Socket.IO connections.",
    ],
    context: [
      "Real-time chat clients must handle concurrent message streams, network interruptions, and persistent message history consistently between client memory and the database.",
      "Designing the client networking layer and server event handlers together keeps message contracts predictable across endpoints and sockets.",
    ],
    implementation: [
      "Built the Android client using Kotlin and Jetpack Compose for responsive conversation rendering.",
      "Integrated Ktor for structured HTTP networking and Socket.IO for bidirectional real-time messaging events.",
      "Implemented the backend service in Node.js and TypeScript with PostgreSQL for durable relational data storage.",
    ],
    architecture: [
      {
        layer: "01 · Client",
        label: "Android (Kotlin · Compose)",
        detail: "Conversation UI and state updates synchronized with live socket events.",
      },
      {
        layer: "02 · Transport",
        label: "Ktor & Socket.IO",
        detail: "Structured REST calls for history/auth and persistent sockets for real-time delivery.",
      },
      {
        layer: "03 · Server",
        label: "Node.js · TypeScript",
        detail: "Event routing, validation, and API handlers shared across client workflows.",
      },
      {
        layer: "04 · Storage",
        label: "PostgreSQL",
        detail: "Relational persistence for users, rooms, and ordered message records.",
      },
    ],
    challenges: [
      "Keeping HTTP-loaded history synchronized with live Socket.IO message events during reconnects.",
      "Modeling relational conversation and participant records cleanly in PostgreSQL.",
      "[Add additional technical trade-offs or edge cases discovered during development.]",
    ],
    solutions: [
      "Paired Ktor REST requests for initial state hydration with Socket.IO listeners for incremental real-time updates.",
      "Used TypeScript on the Node.js server to keep event payloads and database queries typed end to end.",
      "[Add deployment and testing notes once available.]",
    ],
    screenshots: [
      {
        src: "/images/projects/cross-chat-cover.webp",
        alt: "Cross-Chat conversation list and thread placeholder",
        caption: "Placeholder: /images/projects/cross-chat-cover.webp — Messaging interface.",
        aspect: "landscape",
      },
      {
        src: "/images/projects/cross-chat-architecture.webp",
        alt: "Cross-Chat socket flow placeholder",
        caption: "Placeholder: /images/projects/cross-chat-architecture.webp — Real-time sync state.",
        aspect: "landscape",
      },
    ],
    links: [
      {
        label: "Android Repository",
        href: "https://github.com/rohit9625/cross-chat",
        kind: "github",
      },
      {
        label: "Backend Repository",
        href: "https://github.com/rohit9625/cross-chat-backend",
        kind: "github",
      },
    ],
  },
  {
    slug: "tic-tac-pro",
    index: "03",
    name: "Tic-Tac-Pro",
    tagline: "Multiplayer tic-tac-toe supporting both online and offline play.",
    summary:
      "A multiplayer tic-tac-toe Android game built with Kotlin, Jetpack Compose, and Firebase, supporting both real-time online matches and offline play.",
    role: "Android Developer",
    contribution:
      "Designed and implemented the Android app, game state architecture, offline mode, and Firebase-backed multiplayer synchronization.",
    status: "Shipped source · Android",
    categories: ["Android"],
    featured: true,
    featuredLayout: "split-right",
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "MVI", "MVVM"],
    coverImage: "/images/projects/tic-tac-pro-cover.webp",
    coverAlt: "Tic-Tac-Pro Android game interface placeholder",
    coverHint: "16:10 · Match board & multiplayer lobby",
    coverOrientation: "landscape",
    overview: [
      "Tic-Tac-Pro is an Android multiplayer game built to support smooth local offline matches as well as online head-to-head play.",
      "The codebase applies a combined MVI and MVVM architecture in Jetpack Compose so game board transitions remain deterministic across both local and remote modes.",
    ],
    context: [
      "Turn-based multiplayer games rely on strict state transitions—preventing invalid moves, handling turn ownership, and ensuring UI updates stay consistent regardless of whether the opponent is local or connected via Firebase.",
    ],
    implementation: [
      "Built the UI and game board with Kotlin and Jetpack Compose.",
      "Modeled game state, turn intents, and win/draw evaluation using MVI and MVVM.",
      "Integrated Firebase for online multiplayer state synchronization while keeping offline gameplay self-contained.",
    ],
    architecture: [
      {
        layer: "01 · UI",
        label: "Jetpack Compose",
        detail: "Declarative board, score state, and match navigation.",
      },
      {
        layer: "02 · State",
        label: "MVI + MVVM",
        detail: "Unidirectional move intents with immutable match state snapshots.",
      },
      {
        layer: "03 · Sync",
        label: "Firebase",
        detail: "Remote room synchronization for online multiplayer sessions.",
      },
    ],
    challenges: [
      "Sharing clean game logic across offline local matches and remote Firebase-synced sessions without duplicating rules.",
      "Preventing out-of-order updates or double taps from corrupting turn state.",
    ],
    solutions: [
      "Centralized game intents and board validation inside deterministic state reducers.",
      "Backed online turns with Firebase state synchronization so both players observe consistent game state.",
    ],
    screenshots: [
      {
        src: "/images/projects/tic-tac-pro-cover.webp",
        alt: "Tic-Tac-Pro gameplay screen placeholder",
        caption: "Placeholder: /images/projects/tic-tac-pro-cover.webp — Active match board.",
        aspect: "landscape",
      },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/rohit9625/tic-tac-pro",
        kind: "github",
      },
    ],
  },
  {
    slug: "wikimedia-commons-android",
    index: "04",
    name: "Wikimedia Commons Android",
    tagline: "Sustained open-source engineering on a production Android codebase.",
    summary:
      "Ongoing open-source contributions covering Android SDK upgrades, edge-to-edge UI compatibility, native library updates, lifecycle bug fixes, and community code reviews.",
    role: "Open-Source Contributor & Collaborator",
    contribution:
      "Authored merged pull requests spanning API 35/36 target SDK migrations, 16KB page-size compatibility, gesture navigation refactors, and media detail bug fixes.",
    status: "Active · Open Source",
    categories: ["Android", "Open Source"],
    featured: false,
    stack: [
      "Kotlin",
      "Java",
      "Android SDK",
      "Gradle",
      "Jetpack",
      "GitHub Actions",
    ],
    coverImage: "/images/projects/wikimedia-commons-cover.webp",
    coverAlt: "Wikimedia Commons Android open-source contributions placeholder",
    coverHint: "16:10 · Android SDK migration & PR highlights",
    coverOrientation: "landscape",
    overview: [
      "Wikimedia Commons Android is the official open-source Android client for uploading and exploring freely licensed media on Wikimedia Commons.",
      "Working inside a long-lived community codebase involves reading legacy Java alongside migrated Kotlin, collaborating closely through PR reviews, and testing carefully across Android API levels.",
    ],
    context: [
      "Production Android apps face continuous platform changes—edge-to-edge enforcement, deprecated back navigation overrides, and native library alignment rules for 16KB page-size devices.",
    ],
    implementation: [
      "Upgraded target and compile SDKs through API 35 and API 36, replacing deprecated `onBackPressed` and `KeyEvent.KEYCODE_BACK` handling with `onBackPressedDispatcher`.",
      "Updated native libraries to support 16KB page-size compatibility requirements.",
      "Fixed lifecycle and UI regressions including status bar icon visibility, upload screen hardware acceleration, location listener cleanup on pause, and backward-compatible context handling.",
    ],
    challenges: [
      "Resolving platform compatibility changes across a large, mixed Java/Kotlin Android codebase with contributors worldwide.",
      "Preserving backward compatibility while adopting newer Android SDK behaviors such as predictive back and edge-to-edge insets.",
    ],
    solutions: [
      "Isolated changes into reviewable pull requests tested across multiple API levels and physical/emulated devices.",
      "Followed maintainer review feedback iteratively to keep refactors minimal, safe, and aligned with repository conventions.",
    ],
    screenshots: [
      {
        src: "/images/projects/wikimedia-commons-cover.webp",
        alt: "Wikimedia Commons Android pull request placeholder",
        caption: "Placeholder: /images/projects/wikimedia-commons-cover.webp — Contribution overview or screenshot.",
        aspect: "landscape",
      },
    ],
    links: [
      {
        label: "Merged Pull Requests",
        href: "https://github.com/commons-app/apps-android-commons/pulls?q=is%3Apr+author%3Arohit9625+is%3Amerged",
        kind: "github",
      },
      {
        label: "Repository",
        href: "https://github.com/commons-app/apps-android-commons",
        kind: "github",
      },
    ],
  },
  {
    slug: "expensify-app",
    index: "05",
    name: "Expensify App",
    tagline: "Bug fixes and state reliability in a cross-platform React Native app.",
    summary:
      "Open-source contributions to Expensify's cross-platform React Native, TypeScript, and web application—diagnosing offline state bugs, crashes, and networking edge cases.",
    role: "Open-Source Contributor",
    contribution:
      "Submitted root-cause proposals and merged pull requests fixing offline Onyx state updates, XHR event scheduling, keyboard/UI coordination, and search crashes.",
    status: "Active · Open Source",
    categories: ["React Native", "Open Source"],
    featured: false,
    stack: ["React Native", "TypeScript", "JavaScript", "Onyx", "Jest"],
    coverImage: "/images/projects/expensify-cover.webp",
    coverAlt: "Expensify React Native contributions placeholder",
    coverHint: "16:10 · Cross-platform React Native bug fix notes",
    coverOrientation: "landscape",
    overview: [
      "Expensify/App is a large-scale, open-source cross-platform application built with React Native and TypeScript targeting Android, iOS, web, and desktop.",
      "Contributing requires tracing state across offline-first stores, writing thorough regression test plans across platforms, and collaborating with maintainers during code review.",
    ],
    context: [
      "Issues in cross-platform production apps frequently emerge only under specific timing conditions—such as deleting split expenses offline, refreshing workspaces after bank linking, or microtask timing differences in fetch polyfills.",
    ],
    implementation: [
      "Fixed XHR event scheduling in the `whatwg-fetch` integration by routing events through the microtask queue.",
      "Resolved offline expense duplication and workspace bank account visibility issues in the Onyx state layer.",
      "Fixed crashes during participant searches, improved keyboard dismissal timing before opening the emoji picker, and added soft-exception logging for missing React Native view states.",
    ],
    challenges: [
      "Reproducing subtle bugs across Android, iOS, mWeb, and desktop environments before proposing minimal, low-risk patches.",
      "Navigating strict architectural guidelines and automated review checks inside a high-velocity repository.",
    ],
    solutions: [
      "Traced root causes directly into state updates and network event lifecycles rather than applying UI workarounds.",
      "Verified fixes against multi-platform test matrices and updated tests to prevent regressions.",
    ],
    screenshots: [
      {
        src: "/images/projects/expensify-cover.webp",
        alt: "Expensify App pull requests placeholder",
        caption: "Placeholder: /images/projects/expensify-cover.webp — PR verification or overview.",
        aspect: "landscape",
      },
    ],
    links: [
      {
        label: "Merged Pull Requests",
        href: "https://github.com/Expensify/App/pulls?q=is%3Apr+author%3Arohit9625+is%3Amerged",
        kind: "github",
      },
      {
        label: "Repository",
        href: "https://github.com/Expensify/App",
        kind: "github",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
