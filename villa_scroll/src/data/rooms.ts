export interface RoomChapter {
  id: string;
  label: string;
  title: string;
  description: string;
  /** Normalized scroll range [start, end] within 0..1 */
  range: [number, number];
  position: 'left' | 'right' | 'bottom';
}

export const ROOM_CHAPTERS: RoomChapter[] = [
  {
    id: 'entrance',
    label: '01 · Entrance',
    title: 'Double-Height Foyer',
    description: 'Warm limestone threshold opening into filtered golden-hour light.',
    range: [0.02, 0.16],
    position: 'left',
  },
  {
    id: 'living',
    label: '02 · Living Room',
    title: 'Sculpted Lounge',
    description: 'Low-profile linen seating anchored by custom walnut joinery.',
    range: [0.18, 0.34],
    position: 'right',
  },
  {
    id: 'kitchen',
    label: '03 · Kitchen',
    title: 'Monolithic Stone',
    description: 'Honed travertine island paired with concealed architectural millwork.',
    range: [0.36, 0.52],
    position: 'left',
  },
  {
    id: 'bedroom',
    label: '04 · Bedroom',
    title: 'Quiet Sanctuary',
    description: 'Soft acoustic textiles and warm indirect cove illumination.',
    range: [0.54, 0.68],
    position: 'right',
  },
  {
    id: 'bathroom',
    label: '05 · Bathroom',
    title: 'Mineral Spa',
    description: 'Continuous microcement planes and brushed brass fixtures.',
    range: [0.70, 0.84],
    position: 'bottom',
  },
  {
    id: 'garden',
    label: '06 · Garden',
    title: 'Sunset Pavilion',
    description: 'Landscaped terrace and reflecting pool framed at dusk.',
    range: [0.86, 0.98],
    position: 'left',
  },
];
