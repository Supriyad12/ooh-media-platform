export type MediaType = 'OOH' | 'DOOH';

export interface Inventory {
  id: number;
  locationName: string;
  city: string;
  mediaType: MediaType;
  size: string;
  dailyTraffic: number;
  pricePerWeek: number;
}