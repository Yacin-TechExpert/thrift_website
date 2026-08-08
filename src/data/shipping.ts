export interface ShippingRate {
  destination: string;
  delay: string;
  homePrice: number;
  bureauPrice: number;
}

export const shippingRates: Record<string, ShippingRate> = {
  "Adrar": { destination: "Adrar", delay: "J/J+5", homePrice: 1600, bureauPrice: 800 },
  "Chlef": { destination: "Chlef", delay: "J/J+1", homePrice: 900, bureauPrice: 450 },
  "Laghouat": { destination: "Laghouat", delay: "J/J+2", homePrice: 1050, bureauPrice: 550 },
  "Oum El Bouaghi": { destination: "Oum El Bouaghi", delay: "J/J+1", homePrice: 850, bureauPrice: 450 },
  "Batna": { destination: "Batna", delay: "J/J+1", homePrice: 850, bureauPrice: 450 },
  "Béjaïa": { destination: "Béjaïa", delay: "J/J+1", homePrice: 850, bureauPrice: 450 },
  "Biskra": { destination: "Biskra", delay: "J/J+1", homePrice: 1050, bureauPrice: 550 },
  "Béchar": { destination: "Béchar", delay: "J/J+3", homePrice: 1400, bureauPrice: 700 },
  "Blida": { destination: "Blida", delay: "J/J+1", homePrice: 900, bureauPrice: 450 },
  "Bouira": { destination: "Bouira", delay: "J/J+1", homePrice: 850, bureauPrice: 450 },
  "Tamanrasset": { destination: "Tamanrasset", delay: "J/J+5", homePrice: 1600, bureauPrice: 800 },
  "Tébessa": { destination: "Tébessa", delay: "J/J+2", homePrice: 900, bureauPrice: 450 },
  "Tlemcen": { destination: "Tlemcen", delay: "J/J+1", homePrice: 900, bureauPrice: 450 },
  "Tiaret": { destination: "Tiaret", delay: "J/J+1", homePrice: 900, bureauPrice: 450 },
  "Tizi Ouzou": { destination: "Tizi Ouzou", delay: "J/J+1", homePrice: 850, bureauPrice: 450 },
  "Alger": { destination: "Alger", delay: "J/J+1", homePrice: 650, bureauPrice: 400 },
  "Djelfa": { destination: "Djelfa", delay: "J/J+2", homePrice: 1050, bureauPrice: 450 },
  "Jijel": { destination: "Jijel", delay: "J/J+1", homePrice: 850, bureauPrice: 450 },
  "Sétif": { destination: "Sétif", delay: "J/J+1", homePrice: 850, bureauPrice: 450 },
  "Saïda": { destination: "Saïda", delay: "J/J+1", homePrice: 900, bureauPrice: 450 },
  "Skikda": { destination: "Skikda", delay: "J/J+1", homePrice: 700, bureauPrice: 450 },
  "Sidi Bel Abbès": { destination: "Sidi Bel Abbès", delay: "J/J+1", homePrice: 900, bureauPrice: 450 },
  "Annaba": { destination: "Annaba", delay: "J/J+1", homePrice: 500, bureauPrice: 300 },
  "Guelma": { destination: "Guelma", delay: "J/J+2", homePrice: 700, bureauPrice: 450 },
  "Constantine": { destination: "Constantine", delay: "J/J+1", homePrice: 700, bureauPrice: 450 },
  "Médéa": { destination: "Médéa", delay: "J/J+2", homePrice: 900, bureauPrice: 450 },
  "Mostaganem": { destination: "Mostaganem", delay: "J/J+1", homePrice: 900, bureauPrice: 450 },
  "M'Sila": { destination: "M'Sila", delay: "J/J+2", homePrice: 900, bureauPrice: 450 },
  "Mascara": { destination: "Mascara", delay: "J/J+1", homePrice: 900, bureauPrice: 450 },
  "Ouargla": { destination: "Ouargla", delay: "J/J+2", homePrice: 1050, bureauPrice: 450 },
  "Oran": { destination: "Oran", delay: "J/J+1", homePrice: 900, bureauPrice: 450 },
  "El Bayadh": { destination: "El Bayadh", delay: "J/J+3", homePrice: 900, bureauPrice: 450 },
  "Illizi": { destination: "Illizi", delay: "J/J+1", homePrice: 1600, bureauPrice: 1200 },
  "Bordj Bou Arreridj": { destination: "Bordj Bou Arreridj", delay: "J/J+1", homePrice: 850, bureauPrice: 450 },
  "Boumerdès": { destination: "Boumerdès", delay: "J/J+2", homePrice: 800, bureauPrice: 450 },
  "El Tarf": { destination: "El Tarf", delay: "J/J+5", homePrice: 650, bureauPrice: 450 },
  "Tindouf": { destination: "Tindouf", delay: "J/J+2", homePrice: 1600, bureauPrice: 0 },
  "Tissemsilt": { destination: "Tissemsilt", delay: "J/J+1", homePrice: 900, bureauPrice: 550 },
  "El Oued": { destination: "El Oued", delay: "J/J+2", homePrice: 1050, bureauPrice: 450 },
  "Khenchela": { destination: "Khenchela", delay: "J/J+1", homePrice: 850, bureauPrice: 450 },
  "Souk Ahras": { destination: "Souk Ahras", delay: "J/J+1", homePrice: 750, bureauPrice: 450 },
  "Tipaza": { destination: "Tipaza", delay: "J/J+1", homePrice: 900, bureauPrice: 450 },
  "Mila": { destination: "Mila", delay: "J/J+1", homePrice: 850, bureauPrice: 450 },
  "Aïn Defla": { destination: "Aïn Defla", delay: "J/J+3", homePrice: 900, bureauPrice: 450 },
  "Naâma": { destination: "Naâma", delay: "J/J+1", homePrice: 900, bureauPrice: 450 },
  "Aïn Témouchent": { destination: "Aïn Témouchent", delay: "J/J+1", homePrice: 900, bureauPrice: 450 },
  "Ghardaïa": { destination: "Ghardaïa", delay: "J/J+1", homePrice: 1050, bureauPrice: 450 },
  "Relizane": { destination: "Relizane", delay: "J/J+1", homePrice: 900, bureauPrice: 450 },
  "Timimoun": { destination: "Timimoun", delay: "J/J+5", homePrice: 1600, bureauPrice: 0 },
  "Bordj Badji Mokhtar": { destination: "Bordj Badji Mokhtar", delay: "J/J+4", homePrice: 1600, bureauPrice: 0 },
  "Ouled Djellal": { destination: "Ouled Djellal", delay: "J/J+3", homePrice: 850, bureauPrice: 550 },
  "Beni Abbès": { destination: "Beni Abbès", delay: "J/J+3", homePrice: 1400, bureauPrice: 0 },
  "In Salah": { destination: "In Salah", delay: "J/J+3", homePrice: 1600, bureauPrice: 850 },
  "In Guezzam": { destination: "In Guezzam", delay: "J/J+3", homePrice: 1600, bureauPrice: 0 },
  "Touggourt": { destination: "Touggourt", delay: "J/J+2", homePrice: 1050, bureauPrice: 650 },
  "Djanet": { destination: "Djanet", delay: "J/J+3", homePrice: 1600, bureauPrice: 1200 },
  "El M'Ghair": { destination: "El M'Ghair", delay: "J/J+3", homePrice: 1050, bureauPrice: 0 },
  "El Meniaa": { destination: "El Meniaa", delay: "J/J+3", homePrice: 1050, bureauPrice: 550 },
};

export function getShippingRate(wilaya: string): ShippingRate | undefined {
  return shippingRates[wilaya];
}

export function getWilayaList(): string[] {
  return Object.keys(shippingRates).sort();
}
