// The figures behind Nusa Pulse. All values are embedded so the site never asks the network for anything.
// Sources and rounding notes are on the #/sources page.

export const years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const economy = {
  gdp: [861, 932, 1016, 1042, 1119, 1059, 1186, 1319, 1371, 1396], // US$ billion, current prices
  growth: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03], // % per year
  inflation: [3.35, 3.61, 3.61, 3.13, 3.03, 1.92, 1.56, 4.21, 3.67, 2.30], // % Dec on Dec
  sectors: [
    { label: 'Industry', value: 41, color: '#e4572e' },
    { label: 'Services', value: 39, color: '#0e7c7b' },
    { label: 'Agriculture', value: 13, color: '#e2a03f' },
    { label: 'Other', value: 7, color: '#7d8ca3' },
  ],
};

export const people = {
  total: 281.6, // million, 2024 estimate
  urban: 57.3, // % living in urban areas, 2024
  life: 71.9, // years, 2024
  medianAge: 30.7, // years, 2024
  pyramid: [
    { band: '65+', male: 5.0, female: 5.8 },
    { band: '45–64', male: 12.2, female: 12.7 },
    { band: '25–44', male: 20.1, female: 19.7 },
    { band: '15–24', male: 9.3, female: 9.0 },
    { band: '0–14', male: 8.2, female: 7.9 },
  ],
  urbanTrend: [50.8, 51.9, 53.0, 54.1, 55.2, 56.4, 57.3],
  urbanYears: [2018, 2019, 2020, 2021, 2022, 2023, 2024],
};

export const provinces = [
  { code: 'AC', name: 'Aceh', capital: 'Banda Aceh', pop: 5.27 },
  { code: 'SU', name: 'North Sumatra', capital: 'Medan', pop: 14.80 },
  { code: 'SB', name: 'West Sumatra', capital: 'Padang', pop: 5.53 },
  { code: 'RI', name: 'Riau', capital: 'Pekanbaru', pop: 6.39 },
  { code: 'JA', name: 'Jambi', capital: 'Jambi', pop: 3.55 },
  { code: 'SS', name: 'South Sumatra', capital: 'Palembang', pop: 8.47 },
  { code: 'BE', name: 'Bengkulu', capital: 'Bengkulu', pop: 2.01 },
  { code: 'LA', name: 'Lampung', capital: 'Bandar Lampung', pop: 9.01 },
  { code: 'BB', name: 'Bangka Belitung', capital: 'Pangkal Pinang', pop: 1.46 },
  { code: 'KR', name: 'Riau Islands', capital: 'Tanjung Pinang', pop: 2.06 },
  { code: 'JK', name: 'Jakarta', capital: 'Jakarta', pop: 10.56 },
  { code: 'JB', name: 'West Java', capital: 'Bandung', pop: 48.78 },
  { code: 'JT', name: 'Central Java', capital: 'Semarang', pop: 36.52 },
  { code: 'YO', name: 'Yogyakarta', capital: 'Yogyakarta', pop: 3.68 },
  { code: 'JI', name: 'East Java', capital: 'Surabaya', pop: 40.67 },
  { code: 'BT', name: 'Banten', capital: 'Serang', pop: 11.70 },
  { code: 'BA', name: 'Bali', capital: 'Denpasar', pop: 4.32 },
  { code: 'NB', name: 'West Nusa Tenggara', capital: 'Mataram', pop: 5.32 },
  { code: 'NT', name: 'East Nusa Tenggara', capital: 'Kupang', pop: 5.32 },
  { code: 'KB', name: 'West Kalimantan', capital: 'Pontianak', pop: 6.76 },
  { code: 'KT', name: 'Central Kalimantan', capital: 'Palangka Raya', pop: 2.97 },
  { code: 'KS', name: 'South Kalimantan', capital: 'Banjarmasin', pop: 4.18 },
  { code: 'KI', name: 'East Kalimantan', capital: 'Samarinda', pop: 3.77 },
  { code: 'KU', name: 'North Kalimantan', capital: 'Tanjung Selor', pop: 0.70 },
  { code: 'SA', name: 'North Sulawesi', capital: 'Manado', pop: 2.62 },
  { code: 'ST', name: 'Central Sulawesi', capital: 'Palu', pop: 3.09 },
  { code: 'SN', name: 'South Sulawesi', capital: 'Makassar', pop: 9.07 },
  { code: 'SG', name: 'Southeast Sulawesi', capital: 'Kendari', pop: 2.62 },
  { code: 'GO', name: 'Gorontalo', capital: 'Gorontalo', pop: 1.17 },
  { code: 'SR', name: 'West Sulawesi', capital: 'Mamuju', pop: 1.56 },
  { code: 'MA', name: 'Maluku', capital: 'Ambon', pop: 1.86 },
  { code: 'MU', name: 'North Maluku', capital: 'Sofifi', pop: 1.29 },
  { code: 'PB', name: 'West Papua', capital: 'Manokwari', pop: 0.88 },
  { code: 'PA', name: 'Papua', capital: 'Jayapura', pop: 4.36 },
];

export const provinceTotal = 270.2; // million, 2020 census

export const highlights = [
  { value: '281.6M', label: 'People', note: '2024 estimate' },
  { value: '$1.40T', label: 'GDP', note: 'current US$, 2024' },
  { value: '5.03%', label: 'Growth', note: '2024, year on year' },
  { value: '34', label: 'Provinces', note: 'from Aceh to Papua' },
];
