export interface Project {
  /** URL: /projects/<slug> */
  slug: string;
  title: string;
  category: string;
  /** Short text for the home page panel. */
  desc: string;
  /** Longer text for the project page. */
  overview: string[];
  features: { title: string; desc: string }[];
  steps: { title: string; desc: string }[];
  tech: string[];
  accent: string;
  /** Panel colour: glow at the top right, fading into base. */
  glow: string;
  base: string;
  /** Keep the demo flat when it has controls to drag. */
  flat?: boolean;
  /** Buttons only appear when a real link is set. */
  github?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    slug: "hiresense-ai",
    title: "HireSense AI",
    category: "LLM resume screening",
    desc: "Reads a stack of resumes, compares each one with the job description, and shows recruiters who fits best.",
    overview: [
      "Recruiters often have to read through many resumes to find the few people who suit a role. HireSense AI does that first read for them.",
      "It extracts the content of each resume, works out what the job description is asking for, and uses an LLM pipeline to score how well the two match. Recruiters get a ranked list to start from.",
    ],
    features: [
      { title: "Automated resume parsing", desc: "Pulls the content out of PDF resumes and splits it into sections." },
      { title: "Semantic skill matching", desc: "Compares meaning as well as keywords, so differently worded skills can still match." },
      { title: "Candidates ranked by fit", desc: "Gives each profile a score and lists the strongest matches first." },
    ],
    steps: [
      { title: "Upload resumes", desc: "PDF content is extracted and segmented automatically." },
      { title: "Analyse the job", desc: "Keywords and expectations are parsed from the job description." },
      { title: "Score each match", desc: "The LLM works out how suitable each profile is." },
      { title: "Rank candidates", desc: "Recruiters see everyone in order of fit." },
    ],
    tech: ["Python", "FastAPI", "LLM", "NLP", "React"],
    accent: "#67d5e6",
    glow: "#17505c",
    base: "#071417",
    // https://github.com/Vidhi-Markana/HireSenseAI returns 404: add it as `github` once the repo is public.
  },
  {
    slug: "moodsence-ai",
    title: "MoodSence AI",
    category: "Speech emotion recognition",
    desc: "Listens to a voice, works out the emotion behind it with deep learning, and suggests music to match the mood.",
    overview: [
      "How something is said can matter as much as the words. MoodSence AI listens to speech and uses deep learning to recognise the emotion in it.",
      "It then responds with music that suits the mood, and keeps a history so that changes in mood can be looked at over time.",
    ],
    features: [
      { title: "Emotion detection from speech", desc: "A deep learning model predicts the speaker's emotional state." },
      { title: "Mood-based music", desc: "Suggests and generates music to match the detected emotion." },
      { title: "Live waveform tracking", desc: "Shows the audio signal while the voice is being analysed." },
    ],
    steps: [
      { title: "Speak", desc: "Whisper transcribes the recorded audio." },
      { title: "Classify the emotion", desc: "The model predicts the emotional state behind the voice." },
      { title: "Match the music", desc: "MusicGen creates tracks that suit the mood." },
      { title: "Log the mood", desc: "Each result is stored so the history can be reviewed." },
    ],
    tech: ["Python", "Whisper", "MusicGen", "Audiocraft", "Librosa", "Gradio"],
    accent: "#ff9aa6",
    glow: "#6b2233",
    base: "#17080c",
  },
  {
    slug: "smart-canteen",
    title: "Smart Canteen",
    category: "Full-stack web app",
    desc: "Customers scan a QR code and order from their phone. Chefs follow every ticket live, and admins see sales in one dashboard.",
    overview: [
      "Smart Canteen moves ordering from the counter to the customer's phone. Scanning a QR code opens the menu in the browser, so there is no app to install.",
      "Orders go straight to the kitchen, where chefs update each ticket as they work. Admins follow the queue and sales from their own dashboard.",
    ],
    features: [
      { title: "QR code menu and ordering", desc: "Customers browse and order in the browser after one scan." },
      { title: "Live order tracking", desc: "Chefs see new tickets as they arrive and update their status." },
      { title: "Admin sales dashboard", desc: "Revenue and queue figures are shown together in one place." },
    ],
    steps: [
      { title: "Scan the QR code", desc: "The menu opens instantly in the browser." },
      { title: "Place the order", desc: "It is sent to the chef's queue in real time." },
      { title: "Cook and update", desc: "The chef moves the ticket forward as the food is prepared." },
      { title: "Monitor", desc: "Admins see revenue and queue metrics on the dashboard." },
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    accent: "#6fdcab",
    glow: "#175240",
    base: "#06140f",
    github: "https://github.com/Vidhi-Markana/smart_canteen",
  },
  {
    slug: "automatic-night-lamp",
    title: "Automatic Night Lamp",
    category: "IoT and embedded",
    desc: "An ESP32 reads the light in the room through an LDR sensor and switches the lamp on by relay as soon as it gets dark.",
    overview: [
      "This lamp looks after itself. A light sensor keeps watching the room, and an ESP32 decides when it has become dark enough to need the lamp.",
      "Because the lamp runs on high voltage, the ESP32 doesn't power it directly. It controls a relay, which does the switching.",
    ],
    features: [
      { title: "Real-time light detection", desc: "An LDR sensor measures the surrounding light continuously." },
      { title: "Automatic relay control", desc: "The lamp switches without anyone touching it." },
      { title: "Low-power design", desc: "The controller is optimised to use little energy." },
    ],
    steps: [
      { title: "Sense the light", desc: "The LDR monitors the light level in the room." },
      { title: "Check the level", desc: "The ESP32 compares it with a set threshold." },
      { title: "Trigger the relay", desc: "Below the threshold, the relay is activated." },
      { title: "Light the room", desc: "The lamp turns on automatically." },
    ],
    tech: ["ESP32", "LDR sensor", "Relay module", "Arduino", "C++"],
    accent: "#f3c567",
    glow: "#4a3510",
    base: "#120d05",
    flat: true,
  },
];
