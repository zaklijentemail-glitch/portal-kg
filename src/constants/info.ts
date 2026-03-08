export const COMPANY = {
  name: "PORTAL-KG Sarajevo",
  shortName: "Portal-KG",
  slogan: "Više od 20 godina tradicije u izradi PVC i ALU stolarije",
  founded: 2003,
  address: {
    street: "Alipašina 140",
    city: "Sarajevo",
    country: "Bosna i Hercegovina",
    countryCode: "BA",
    postalCode: "71000",
    full: "Alipašina 140, 71000 Sarajevo, Bosna i Hercegovina",
  },
  contact: {
    phone: "+387 61 260 242",
    phonePlain: "+38761260242",
    email: "portalkg@sarajevo.com",
    instagram: "https://www.instagram.com/portalkg.sarajevo/",
  },
  geo: {
    lat: 43.8562586,
    lng: 18.4130763,
  },
  openingHours: [
    "Mo-Fr 08:00-17:00",
    "Sa 08:00-13:00",
  ],
  priceRange: "$$",
  areaServed: ["Sarajevo", "Bosna i Hercegovina"],
  keywords: [
    "pvc stolarija Sarajevo",
    "alu bravarija po mjeri",
    "ugradnja prozora REHAU",
    "alu ograde Sarajevo",
    "pvc prozori",
    "alu vrata",
    "komarnici",
    "roletne",
    "ograde",
    "REHAU profili",
  ],
} as const;

export const PRODUCTS = [
  {
    id: "pvc-stolarija",
    name: "PVC Stolarija",
    slug: "pvc-stolarija",
    description: "Premium PVC prozori i vrata od REHAU profila po mjeri",
    icon: "window",
  },
  {
    id: "alu-stolarija",
    name: "ALU Stolarija",
    slug: "alu-stolarija",
    description: "Aluminijska stolarija i bravarija po mjeri za svaki prostor",
    icon: "door",
  },
  {
    id: "roletne",
    name: "Roletne",
    slug: "roletne",
    description: "Vanjske i unutarnje roletne za energetsku efikasnost",
    icon: "blinds",
  },
  {
    id: "komarnici",
    name: "Komarnici",
    slug: "komarnici",
    description: "Fiksni i uvlačni komarnici za sve tipove otvora",
    icon: "net",
  },
  {
    id: "ograde",
    name: "ALU Ograde",
    slug: "alu-ograde",
    description: "Aluminijske ograde za balkone, terase i stepenice",
    icon: "fence",
  },
] as const;

export const SITE_URL = "https://portalkg.ba";
