export interface StadiumLocation {
  id: string;
  name: string;
  type: 'gate' | 'concession' | 'restroom' | 'security' | 'seat' | 'transit' | 'sustainability';
  x: number; // SVG coordinate x
  y: number; // SVG coordinate y
  level: number; // Floor level (1, 2, 3)
}

export const ESTADIO_AZTECA_LOCATIONS: StadiumLocation[] = [
  // Gates
  { id: 'gate-a', name: 'Gate A (North)', type: 'gate', x: 200, y: 35, level: 1 },
  { id: 'gate-b', name: 'Gate B (West)', type: 'gate', x: 35, y: 200, level: 1 },
  { id: 'gate-c', name: 'Gate C (South-West)', type: 'gate', x: 84, y: 316, level: 1 },
  { id: 'gate-d', name: 'Gate D (East)', type: 'gate', x: 365, y: 200, level: 1 },
  { id: 'gate-e', name: 'Gate E (South)', type: 'gate', x: 200, y: 365, level: 1 },

  // Seats & Sections
  { id: 'section-105', name: 'Section 105 (Your Seat)', type: 'seat', x: 135, y: 135, level: 2 },
  { id: 'section-106', name: 'Section 106 (Tacos)', type: 'concession', x: 120, y: 120, level: 2 },

  // Concessions
  { id: 'concession-112', name: 'Azteca Tacos (Sec 112)', type: 'concession', x: 280, y: 120, level: 2 },
  { id: 'concession-109', name: 'Stadium Grill (Sec 109)', type: 'concession', x: 200, y: 95, level: 2 },

  // Restrooms
  { id: 'restroom-level2', name: 'Level 2 Restroom (Sec 105)', type: 'restroom', x: 155, y: 105, level: 2 },
  { id: 'restroom-304', name: 'Level 3 Restroom (Sec 304)', type: 'restroom', x: 245, y: 105, level: 3 },
  { id: 'restroom-109', name: 'Accessible Restroom (Sec 109)', type: 'restroom', x: 200, y: 110, level: 2 },

  // Operations Security Hub
  { id: 'security-hub', name: 'Security Hub 2 (Gate D)', type: 'security', x: 335, y: 220, level: 1 },

  // Transit Egress Nodes
  { id: 'transit-metro', name: 'Metro Line 2 Station', type: 'transit', x: 385, y: 280, level: 1 },
  { id: 'transit-shuttle', name: 'Tournament Shuttle Buses', type: 'transit', x: 200, y: 390, level: 1 },

  // Sustainability Nodes (World Cup Eco Alignment)
  { id: 'refill-105', name: 'Water Refill Station (Sec 105)', type: 'sustainability', x: 175, y: 120, level: 2 },
  { id: 'eco-bin-109', name: 'Eco-Recycling Bin (Sec 109)', type: 'sustainability', x: 220, y: 100, level: 2 }
];

// Helper to get location by ID
export const getLocationById = (id: string): StadiumLocation | undefined => {
  return ESTADIO_AZTECA_LOCATIONS.find(loc => loc.id === id);
};
