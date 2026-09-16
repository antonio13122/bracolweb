export interface ProjectCard {
  id: string;
  titleTop: string;
  titleMasked: string;
  image: string;
  href: string;
}

export function maskImage(image: string) {
  return image;
}

export const projects: ProjectCard[] = [
  {
    id: "dry-marina",
    titleTop: "Suha",
    titleMasked: "marina.",
    image: "/images/suha_marina.png",
    href: "/services#dry-marina",
  },

  {
    id: "maintenance",
    titleTop: "Održavanje",
    titleMasked: "plovila.",
    image: "/images/odrzavanje-brodova-antifouling.png",
    href: "/services#maintenance",
  },

  {
    id: "protection-painting",
    titleTop: "Zaštita plovila",
    titleMasked: "i bojanje.",
    image: "/images/zastita_plovila_bojanje.png",
    href: "/services#protection-painting",
  },

  {
    id: "transport",
    titleTop: "Transport",
    titleMasked: "plovila.",
    image: "/images/transport-dizalica-kran-suha-marina.png",
    href: "/services#transport",
  },

  {
    id: "modifications",
    titleTop: "Preinake",
    titleMasked: "i oprema.",
    image: "/images/tikovina-antifouling-koper-servis.png",
    href: "/services#modifications",
  },

  {
    id: "bracol-470",
    titleTop: "Bracol",
    titleMasked: "470.",
    image: "/images/brodogradnja-održavanje-brodova.png",
    href: "/services#bracol-470",
  },
];
