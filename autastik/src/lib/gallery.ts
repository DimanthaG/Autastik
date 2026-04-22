export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

// Replace these placeholder SVGs with real photos later:
// - put images in `public/gallery/` and update `src` paths below.
export const galleryImages: GalleryImage[] = [
  {
    src: "/gallery/autastiq-01.svg",
    alt: "Program moment: supportive coaching and encouragement.",
    caption: "Supportive coaching",
  },
  {
    src: "/gallery/autastiq-02.svg",
    alt: "Family moment: celebrating a milestone together.",
    caption: "Milestones matter",
  },
  {
    src: "/gallery/autastiq-03.svg",
    alt: "Calm space: a welcoming environment for learning and growth.",
    caption: "A calm environment",
  },
  {
    src: "/gallery/autastiq-04.svg",
    alt: "Community: parents connecting and sharing resources.",
    caption: "Community support",
  },
  {
    src: "/gallery/autastiq-05.svg",
    alt: "Hands-on learning: practical tools and routines.",
    caption: "Practical tools",
  },
  {
    src: "/gallery/autastiq-06.svg",
    alt: "Outdoor activity: movement and confidence building.",
    caption: "Confidence building",
  },
];

