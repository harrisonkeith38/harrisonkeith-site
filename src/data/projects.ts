// My Projects. To add one: add an object, and put its screenshot in src/assets/projects/.
// "type" must be one of the ids below. Leave "summary" empty until there is real wording.
// "howItWorks" is shown under a toggle. "gallery" lists extra screenshots shown there too.
// First-draft wording written from the apps and their documentation; edit freely.
export const types = [
  { id: 'music', label: 'Music', icon: 'signal' },
  { id: 'health', label: 'Health & Wellness', icon: 'growth' },
] as const;

export const projects: {
  name: string;
  type: (typeof types)[number]['id'];
  summary: string;
  status: string;
  image: string;
  gallery: string[];
  url: string;
  howItWorks?: { problem: string; steps: { title: string; body: string }[]; features: string[] };
}[] = [
  {
    name: "Austin Training Field Guide",
    type: "health",
    summary: "A practical, first-person guide to training, racing and refueling around Austin.",
    status: "",
    image: "guide-route.webp",
    gallery: ["guide-swim.webp", "guide-ride.webp", "guide-races.webp"],
    url: "https://austin-training-field-guide.harrisonkeith38.chatgpt.site/",
    howItWorks: {
      "problem": "Austin training options are spread across venue pages, maps, club information and race sites. I organize my tried and researched picks into one friend-to-friend field guide, while keeping current details one tap away.",
      "steps": [
        {
          "title": "Choose a discipline",
          "body": "I start with Swim, Bike, Run, Lift, Refuel or Races."
        },
        {
          "title": "Compare local picks",
          "body": "I separate personal recommendations from places that are still on my radar."
        },
        {
          "title": "Fit the workout",
          "body": "I use the lake selector to change the route and directions for the mileage I want."
        },
        {
          "title": "Confirm current details",
          "body": "I follow the map and official links to check access, schedules or race information before going."
        }
      ],
      "features": [
        "Activity navigation",
        "Recommendation cards",
        "Mileage route selector",
        "Direct map links",
        "Downloadable field guide",
        "Race shortlist"
      ]
    },
  },
  {
    name: "Crate",
    type: "music",
    summary: "A vinyl-first recommendation system that keeps musical match, sound quality and collecting value separate.",
    status: "",
    image: "crate-checks.webp",
    gallery: ["crate-about.webp", "crate-score.webp", "crate-profile.webp"],
    url: "https://crate-vinyl-shelf.harrisonkeith38.chatgpt.site/",
    howItWorks: {
      "problem": "I bought a record I loved and expected the vinyl to feel bigger, deeper and more alive. When it did not, I started separating musical fit, recording quality and the reasons a physical record is worth owning.",
      "steps": [
        {
          "title": "Read listening evidence",
          "body": "I use song, album, artist and full-listen signals to judge Music Match."
        },
        {
          "title": "Evaluate the recording",
          "body": "I keep dynamics, imaging, low-end control, detail and side-to-side flow inside a separate Hi-Fi check."
        },
        {
          "title": "Check physical value",
          "body": "I consider pressing confidence, useful variants and collection state without letting them replace musical fit."
        },
        {
          "title": "Organize the shelf",
          "body": "I can place records in Collection or Buying Queue views stored in the browser."
        }
      ],
      "features": [
        "Daily Spotlight",
        "Genre filtering",
        "Shelf sorting",
        "Personal collection",
        "Buying queue",
        "Browser-local profile"
      ]
    },
  },
  {
    name: "Health and Performance Coach",
    type: "health",
    summary: "An in-progress local operating system for training and nutrition workflows with explicit approval, audit and deployment boundaries.",
    status: "In progress",
    image: "",
    gallery: [],
    url: "",
    howItWorks: {
      "problem": "Training review, nutrition work and operational decisions live in separate workflows. I am building a local, approval-first system that keeps their records connected without treating a draft or planned integration as a completed action.",
      "steps": [
        {
          "title": "Capture local state",
          "body": "I persist runs, attempts and change requests in the local dashboard runtime."
        },
        {
          "title": "Review known context",
          "body": "I expose defined project documents without turning the interface into a generic file editor."
        },
        {
          "title": "Control each run",
          "body": "I can pause, retry and reconcile bounded operations while unavailable adapters remain off."
        },
        {
          "title": "Audit the result",
          "body": "I use a separate packet-based auditor that ties findings to hashed sources and cannot implement its own fixes."
        }
      ],
      "features": [
        "Owner sign-in",
        "Persistent job runs",
        "Pause and retry",
        "Known-document viewer",
        "Recipe library tools",
        "Source-bound audits"
      ]
    },
  },
];
