export const GALLERY_ITEMS = [
  {
    id: "1",
    src: "/images/Screenshot_1.png",
    alt: "Moderna vila sa PVC stolarijom — Ilidža, Sarajevo",
    category: "PVC Stolarija",
    span: "col-span-2 row-span-2",
  },
  {
    id: "2",
    src: "/images/Screenshot_2.png",
    alt: "Dnevni boravak s panoramskim PVC prozorima",
    category: "PVC Stolarija",
    span: "",
  },
  {
    id: "3",
    src: "/images/Screenshot_3.png",
    alt: "Moderna kuhinja s bijelim PVC prozorima — REHAU profili",
    category: "PVC Stolarija",
    span: "",
  },
  {
    id: "4",
    src: "/images/Screenshot_4.png",
    alt: "Staklena ALU fasada poslovne zgrade — Sarajevo",
    category: "ALU Stolarija",
    span: "",
  },
  {
    id: "5",
    src: "/images/Screenshot_5.png",
    alt: "ALU klizna vrata na terasi — moderna kuća Sarajevo",
    category: "ALU Stolarija",
    span: "col-span-2",
  },
  {
    id: "6",
    src: "/images/Screenshot_8.png",
    alt: "PVC i ALU stolarija na modernoj stambenoj zgradi",
    category: "PVC Stolarija",
    span: "",
  },
  {
    id: "7",
    src: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=700&q=80",
    alt: "Vanjske električne roletne na stambenoj zgradi",
    category: "Roletne",
    span: "",
  },
  {
    id: "8",
    src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700&q=80",
    alt: "Moderna kuća s aluminijskim ogradama i PVC stolarijom",
    category: "ALU Ograde",
    span: "",
  },
  {
    id: "9",
    src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=700&q=80",
    alt: "Poslovni prostor s ALU fasadom i staklenim sistemima",
    category: "ALU Stolarija",
    span: "",
  },
] as const;

export type GalleryCategory =
  | "Sve"
  | "PVC Stolarija"
  | "ALU Stolarija"
  | "Roletne"
  | "ALU Ograde"
  | "Komarnici";

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "Sve",
  "PVC Stolarija",
  "ALU Stolarija",
  "Roletne",
  "ALU Ograde",
  "Komarnici",
];

export type GalleryItem = (typeof GALLERY_ITEMS)[number];
