import type { LatLngLiteral } from '../types/kaam';

export interface CityLocationAnchor {
  city: string;
  area: string;
  locationName: string;
  lat: number;
  lng: number;
}

export const CITY_CENTER_COORDS: Record<string, LatLngLiteral> = {
  lahore: { lat: 31.5204, lng: 74.3587 },
  karachi: { lat: 24.8607, lng: 67.0011 },
  islamabad: { lat: 33.6844, lng: 73.0479 },
  rawalpindi: { lat: 33.5651, lng: 73.0169 },
  faisalabad: { lat: 31.4504, lng: 73.135 },
  multan: { lat: 30.1575, lng: 71.5249 },
  peshawar: { lat: 34.0151, lng: 71.5249 },
  quetta: { lat: 30.1798, lng: 66.975 },
};

export const NEIGHBORHOOD_ANCHORS: CityLocationAnchor[] = [
  // Lahore
  { city: 'Lahore', area: 'Gulberg III', locationName: 'Gulberg III, Lahore', lat: 31.5102, lng: 74.3441 },
  { city: 'Lahore', area: 'Model Town', locationName: 'Model Town, Lahore', lat: 31.4805, lng: 74.3239 },
  { city: 'Lahore', area: 'DHA Phase 5', locationName: 'DHA Phase 5, Lahore', lat: 31.4664, lng: 74.4092 },
  { city: 'Lahore', area: 'DHA Phase 6', locationName: 'DHA Phase 6, Lahore', lat: 31.4671, lng: 74.4426 },
  { city: 'Lahore', area: 'Johar Town', locationName: 'Johar Town, Lahore', lat: 31.4697, lng: 74.2728 },
  { city: 'Lahore', area: 'Bahria Town', locationName: 'Bahria Town, Lahore', lat: 31.3679, lng: 74.1815 },
  { city: 'Lahore', area: 'Wapda Town', locationName: 'Wapda Town, Lahore', lat: 31.4314, lng: 74.2644 },
  { city: 'Lahore', area: 'Cavalry Ground', locationName: 'Cavalry Ground, Lahore', lat: 31.5011, lng: 74.3665 },
  { city: 'Lahore', area: 'Shadman', locationName: 'Shadman, Lahore', lat: 31.5396, lng: 74.3282 },
  // Karachi
  { city: 'Karachi', area: 'Clifton', locationName: 'Clifton Block 4, Karachi', lat: 24.8138, lng: 67.0299 },
  { city: 'Karachi', area: 'DHA Phase 6', locationName: 'DHA Phase 6, Karachi', lat: 24.7937, lng: 67.0645 },
  { city: 'Karachi', area: 'Gulshan-e-Iqbal', locationName: 'Gulshan-e-Iqbal, Karachi', lat: 24.9204, lng: 67.0942 },
  { city: 'Karachi', area: 'PECHS', locationName: 'PECHS Block 2, Karachi', lat: 24.8719, lng: 67.0598 },
  { city: 'Karachi', area: 'North Nazimabad', locationName: 'North Nazimabad, Karachi', lat: 24.9404, lng: 67.0345 },
  { city: 'Karachi', area: 'Saddar', locationName: 'Saddar, Karachi', lat: 24.8608, lng: 67.0261 },
  // Islamabad
  { city: 'Islamabad', area: 'F-6', locationName: 'Sector F-6 Markaz, Islamabad', lat: 33.7294, lng: 73.0752 },
  { city: 'Islamabad', area: 'F-7', locationName: 'Sector F-7 Jinnah Super, Islamabad', lat: 33.7215, lng: 73.0561 },
  { city: 'Islamabad', area: 'F-10', locationName: 'Sector F-10 Markaz, Islamabad', lat: 33.6946, lng: 73.0124 },
  { city: 'Islamabad', area: 'G-11', locationName: 'Sector G-11 Markaz, Islamabad', lat: 33.6686, lng: 72.9963 },
  { city: 'Islamabad', area: 'E-11', locationName: 'Sector E-11, Islamabad', lat: 33.7026, lng: 72.9718 },
  { city: 'Islamabad', area: 'DHA Phase 2', locationName: 'DHA Phase 2, Islamabad', lat: 33.5249, lng: 73.1537 },
  // Rawalpindi
  { city: 'Rawalpindi', area: 'Bahria Town', locationName: 'Bahria Town Phase 7, Rawalpindi', lat: 33.4945, lng: 73.0998 },
  { city: 'Rawalpindi', area: 'Saddar', locationName: 'Saddar, Rawalpindi', lat: 33.5955, lng: 73.0532 },
  { city: 'Rawalpindi', area: 'Chaklala Scheme 3', locationName: 'Chaklala Scheme 3, Rawalpindi', lat: 33.5754, lng: 73.0811 },
  { city: 'Rawalpindi', area: 'Satellite Town', locationName: 'Satellite Town, Rawalpindi', lat: 33.6352, lng: 73.0719 },
  // Faisalabad, Multan, Peshawar, Quetta
  { city: 'Faisalabad', area: 'Peoples Colony', locationName: 'Peoples Colony No. 1, Faisalabad', lat: 31.4119, lng: 73.1086 },
  { city: 'Faisalabad', area: 'Madina Town', locationName: 'Madina Town, Faisalabad', lat: 31.4252, lng: 73.1235 },
  { city: 'Multan', area: 'Cantt', locationName: 'Multan Cantt, Multan', lat: 30.1846, lng: 71.4487 },
  { city: 'Multan', area: 'Model Town', locationName: 'Model Town, Multan', lat: 30.2145, lng: 71.4841 },
  { city: 'Peshawar', area: 'Hayatabad', locationName: 'Hayatabad Phase 3, Peshawar', lat: 33.9721, lng: 71.4449 },
  { city: 'Peshawar', area: 'University Town', locationName: 'University Town, Peshawar', lat: 33.9987, lng: 71.4859 },
  { city: 'Quetta', area: 'Jinnah Town', locationName: 'Jinnah Town, Quetta', lat: 30.1931, lng: 66.9896 },
];
