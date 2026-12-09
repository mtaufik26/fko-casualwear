export interface CountryOption {
  code: string;
  name: {
    id: string;
    en: string;
  };
  dialCode: string;
  currency: string;
  postalPlaceholder: string;
  region: "asia" | "americas" | "europe" | "oceania" | "other";
}

export const COUNTRIES: CountryOption[] = [
  {
    code: "ID",
    name: { id: "Indonesia", en: "Indonesia" },
    dialCode: "+62",
    currency: "IDR",
    postalPlaceholder: "12190",
    region: "asia",
  },
  {
    code: "US",
    name: { id: "Amerika Serikat", en: "United States" },
    dialCode: "+1",
    currency: "USD",
    postalPlaceholder: "90210",
    region: "americas",
  },
  {
    code: "SG",
    name: { id: "Singapura", en: "Singapore" },
    dialCode: "+65",
    currency: "SGD",
    postalPlaceholder: "048581",
    region: "asia",
  },
  {
    code: "MY",
    name: { id: "Malaysia", en: "Malaysia" },
    dialCode: "+60",
    currency: "MYR",
    postalPlaceholder: "50450",
    region: "asia",
  },
  {
    code: "GB",
    name: { id: "Inggris (UK)", en: "United Kingdom" },
    dialCode: "+44",
    currency: "GBP",
    postalPlaceholder: "SW1A 1AA",
    region: "europe",
  },
  {
    code: "JP",
    name: { id: "Jepang", en: "Japan" },
    dialCode: "+81",
    currency: "JPY",
    postalPlaceholder: "100-0001",
    region: "asia",
  },
  {
    code: "AU",
    name: { id: "Australia", en: "Australia" },
    dialCode: "+61",
    currency: "AUD",
    postalPlaceholder: "2000",
    region: "oceania",
  },
  {
    code: "DE",
    name: { id: "Jerman", en: "Germany" },
    dialCode: "+49",
    currency: "EUR",
    postalPlaceholder: "10115",
    region: "europe",
  },
  {
    code: "FR",
    name: { id: "Prancis", en: "France" },
    dialCode: "+33",
    currency: "EUR",
    postalPlaceholder: "75001",
    region: "europe",
  },
  {
    code: "NL",
    name: { id: "Belanda", en: "Netherlands" },
    dialCode: "+31",
    currency: "EUR",
    postalPlaceholder: "1012 JS",
    region: "europe",
  },
  {
    code: "KR",
    name: { id: "Korea Selatan", en: "South Korea" },
    dialCode: "+82",
    currency: "KRW",
    postalPlaceholder: "03045",
    region: "asia",
  },
  {
    code: "CA",
    name: { id: "Kanada", en: "Canada" },
    dialCode: "+1",
    currency: "CAD",
    postalPlaceholder: "M5V 2T6",
    region: "americas",
  },
  {
    code: "AE",
    name: { id: "Uni Emirat Arab", en: "United Arab Emirates" },
    dialCode: "+971",
    currency: "AED",
    postalPlaceholder: "00000",
    region: "other",
  },
  {
    code: "HK",
    name: { id: "Hong Kong", en: "Hong Kong" },
    dialCode: "+852",
    currency: "HKD",
    postalPlaceholder: "999077",
    region: "asia",
  },
  {
    code: "NZ",
    name: { id: "Selandia Baru", en: "New Zealand" },
    dialCode: "+64",
    currency: "NZD",
    postalPlaceholder: "1010",
    region: "oceania",
  },
  {
    code: "CH",
    name: { id: "Swiss", en: "Switzerland" },
    dialCode: "+41",
    currency: "CHF",
    postalPlaceholder: "8001",
    region: "europe",
  },
  {
    code: "IT",
    name: { id: "Italia", en: "Italy" },
    dialCode: "+39",
    currency: "EUR",
    postalPlaceholder: "00187",
    region: "europe",
  },
  {
    code: "ES",
    name: { id: "Spanyol", en: "Spain" },
    dialCode: "+34",
    currency: "EUR",
    postalPlaceholder: "28001",
    region: "europe",
  },
  {
    code: "OTHER",
    name: { id: "Negara Lainnya (Internasional)", en: "Other Country (International)" },
    dialCode: "+",
    currency: "USD",
    postalPlaceholder: "Postal/ZIP",
    region: "other",
  },
];

