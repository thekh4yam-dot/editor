// ============================================================================
// PORTFOLIO CONFIG
// ----------------------------------------------------------------------------
// Every value in this file is a PLACEHOLDER. This is the ONLY file that needs
// to change per customer. When you automate this later, your script will
// generate a new version of this exact file (from form answers) and drop it
// in before deploying — nothing else in the project needs to be touched.
// ============================================================================

export const portfolio = {
  // --- Identity -------------------------------------------------------------
  name: "Khayam Ijaz",
  role: "Video Editor",
  tagline: "I cut footage into stories people can't scroll past.",

  // Short line used in the hero subtext
  heroSubtext:
    "Commercial, narrative, and short-form edits for brands and creators who need their footage to actually hold attention.",

  // --- Contact / CTAs ---------------------------------------------------------
  instagramHandle: "@khayam.visuals", // PLACEHOLDER — shown as text
  instagramUrl: "https://instagram.com/khayam.visuals", // PLACEHOLDER — link target
  whatsappNumber: "03178296614", // PLACEHOLDER — digits only, country code, no + or spaces
  whatsappPrefilledMessage:
    "Hi! I saw your portfolio and I'd like to talk about a project.",

  // --- Stats ticker ------------------------------------------------------
  stats: [
    { label: "Projects Delivered", value: "120+" },
    { label: "Avg. Turnaround", value: "48 HRS" },
    { label: "Views Generated", value: "40M+" },
    { label: "Client Retention", value: "92%" },
  ],

  // --- Work / video samples ------------------------------------------------
  // youtubeId is the part after "v=" in a YouTube URL. Every video below uses
  // the SAME placeholder ID on purpose — swap each one for a real sample later.
  videos: [
    {
      youtubeId: "aqz-KE-bpKQ", // PLACEHOLDER
      title: "Brand Launch Film",
      tag: "COMMERCIAL",
    },
    {
      youtubeId: "aqz-KE-bpKQ", // PLACEHOLDER
      title: "Short-Form Reel Cutdown",
      tag: "SOCIAL",
    },
    {
      youtubeId: "aqz-KE-bpKQ", // PLACEHOLDER
      title: "Narrative Sizzle Reel",
      tag: "NARRATIVE",
    },
    {
      youtubeId: "aqz-KE-bpKQ", // PLACEHOLDER
      title: "Product Teaser",
      tag: "COMMERCIAL",
    },
  ],

  // --- Process steps --------------------------------------------------------
  process: [
    {
      timecode: "00:01",
      title: "Send the footage",
      body: "Raw clips, brand assets, and reference cuts — dropped in however you have them.",
    },
    {
      timecode: "00:02",
      title: "First cut in 48 hours",
      body: "A full pass edited to a paced, story-first structure, not just clips in a row.",
    },
    {
      timecode: "00:03",
      title: "Revise and deliver",
      body: "Two rounds of revisions included, then export in whatever format the platform needs.",
    },
  ],

  // --- Closing CTA section --------------------------------------------------
  ctaHeadline: "Let's cut something worth watching.",
  ctaSubtext: "Reply in a few hours. Most projects start the same week.",

  // --- Footer ---------------------------------------------------------------
  footerNote: "Based remotely. Working with clients worldwide.",
};

export type Portfolio = typeof portfolio;
