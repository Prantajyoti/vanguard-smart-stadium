import metadata from '../../server/stadiumMetadata.json';

export interface StadiumLocation {
  id: string;
  name: string;
  type: 'gate' | 'concession' | 'restroom' | 'security' | 'seat' | 'transit' | 'sustainability';
  x: number; // SVG coordinate x
  y: number; // SVG coordinate y
  level: number; // Floor level (1, 2, 3)
  description?: string;
}

export const ESTADIO_AZTECA_LOCATIONS: StadiumLocation[] = metadata.locations as StadiumLocation[];

// Helper to get location by ID
export const getLocationById = (id: string): StadiumLocation | undefined => {
  return ESTADIO_AZTECA_LOCATIONS.find(loc => loc.id === id);
};
