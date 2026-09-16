export interface UsefulLinkItem {
  name: string;
  meta?: string;
  phone?: string;
  email?: string;
  url?: string;
  linkLabel?: string;
}

export interface UsefulSection {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  items: UsefulLinkItem[];
}

export const usefulSections: UsefulSection[] = [
  /* =================================================
       MARINE
    ================================================= */

  {
    id: "marinas",
    label: "Marine",
    eyebrow: "Vez i smještaj",
    title: "Marine na Rabu",
    description:
      "Najvažnije marine i kontakti za vez, smještaj i prihvat plovila na otoku Rabu.",

    items: [
      {
        name: "ACI Marina Supetarska Draga",
        meta: "Supetarska Draga • VHF kanal 17",
        phone: "+385 98 398 841",
      },

      {
        name: "ACI Marina Rab",
        meta: "Grad Rab • VHF kanal 17",
        phone: "+385 98 399 482",
      },
    ],
  },

  /* =================================================
       TRAJEKTI
    ================================================= */

  {
    id: "ferries",
    label: "Trajekti",
    eyebrow: "Dolazak na Rab",
    title: "Trajektne linije",
    description: "Glavne trajektne veze otoka Raba s kopnom i otokom Krkom.",

    items: [
      {
        name: "Mišnjak — Stinica",
        meta: "Rapska plovidba • glavna trajektna veza Rab ↔ kopno",
        phone: "+385 51 724 122",
        email: "rapska-plovidba@ri.t-com.hr",
      },

      {
        name: "Lopar — Valbiska",
        meta: "Jadrolinija • linija 338 • Rab ↔ Krk",
        phone: "+385 72 30 33 37",
        email: "booking@jadrolinija.hr",
      },
    ],
  },

  /* =================================================
       DIZALICE
    ================================================= */

  {
    id: "cranes",
    label: "Dizalice",
    eyebrow: "Dizanje i spuštanje",
    title: "Dizalice za plovila",
    description:
      "Dizalice i usluge manipulacije plovilima u Supetarskoj Dragi.",

    items: [
      {
        name: "Klaudio Rab",
        meta: "Supetarska Draga • dizalica 8,5 t • plovila do 12 m • transport i suha marina",
        phone: "+385 98 969 2395",
        email: "klaudio.gvacic@gmail.com",
      },

      {
        name: "ACI Marina Supetarska Draga",
        meta: "Supetarska Draga • dizalica 9 t • tehnički servis plovila",
        phone: "+385 98 398 841",
      },
    ],
  },

  /* =================================================
       GORIVO
    ================================================= */

  {
    id: "fuel",
    label: "Gorivo",
    eyebrow: "Opskrba plovila",
    title: "Benzinske postaje",
    description:
      "Benzinske postaje za opskrbu plovila na Rabu i u neposrednoj okolici.",

    items: [
      {
        name: "INA Rab — obala",
        meta: "Banjol 103 • opskrba plovila",
        phone: "+385 91 4971 163",
      },

      {
        name: "INA Krk — obala",
        meta: "Krk • korisno za dolazak preko Valbiske",
        phone: "+385 91 4971 154",
      },
    ],
  },

  /* =================================================
       KAPETANIJA / DOZVOLE
    ================================================= */

  {
    id: "harbour",
    label: "Kapetanija",
    eyebrow: "Dokumenti i luke",
    title: "Kapetanija i dozvole",
    description:
      "Kontakti za plovidbene dokumente, prijavu plovila, vinjetu i upravljanje lukama na Rabu.",

    items: [
      {
        name: "Lučka kapetanija Rijeka — Ispostava Rab",
        meta: "Biskupa Draga 1, Rab",
        phone: "+385 51 725 419",
        email: "LI-Rab@pomorstvo.hr",
      },

      {
        name: "Županijska lučka uprava Rab",
        meta: "Obala kralja Petra Krešimira IV/7, Rab",
        phone: "+385 51 725 938",
        email: "info@zlu-rab.hr",
      },

      {
        name: "Prva prijava stranog plovila / vinjeta",
        meta: "Kod prvog dolaska stranog plovila prijava se obavlja osobno u Lučkoj kapetaniji ili ispostavi radi provjere podataka i upisa plovila.",
        phone: "+385 51 725 419",
        email: "LI-Rab@pomorstvo.hr",
      },

      {
        name: "Godišnja obnova vinjete — eNautika",
        meta: "Za svaku sljedeću godinu prijava se može obnoviti online. EU građani bez prebivališta u Hrvatskoj prijavljuju se putem eIDAS-a i odabiru svoju državu.",
      },

      {
        name: "Upute za online obnovu vinjete",
        meta: "Kratke upute: prijava u eNautika, odabir načina prijave i godišnja obnova vinjete.",
        url: "/permitinstructions.pdf",
        linkLabel: "Upute (PDF)",
      },
    ],
  },

  /* =================================================
       VAŽNI BROJEVI
    ================================================= */

  {
    id: "numbers",
    label: "Važni brojevi",
    eyebrow: "Hitne službe",
    title: "Važni brojevi",
    description: "Najvažniji brojevi za hitne slučajeve na moru i kopnu.",

    items: [
      {
        name: "Jedinstveni broj za hitne službe",
        meta: "Policija, vatrogasci, hitna pomoć i ostale hitne službe",
        phone: "112",
      },

      {
        name: "Policija",
        phone: "192",
      },

      {
        name: "Vatrogasci",
        phone: "193",
      },

      {
        name: "Hitna medicinska pomoć",
        phone: "194",
      },

      {
        name: "Spašavanje na moru",
        meta: "MRCC Rijeka",
        phone: "195",
      },

      {
        name: "Pomoć na cesti",
        meta: "HAK",
        phone: "1987",
      },

      {
        name: "Lučka kapetanija Rab",
        phone: "+385 51 725 419",
      },

      {
        name: "Županijska lučka uprava Rab",
        phone: "+385 51 725 938",
      },

      {
        name: "Rapska plovidba",
        phone: "+385 51 724 122",
      },
    ],
  },
];
