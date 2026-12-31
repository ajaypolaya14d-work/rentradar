// DEMO DATA: fictional listings, not real availability.
export const localities = ['Vijay Nagar', 'Bhawarkuan', 'Palasia', 'Rau', 'Nipania', 'Scheme 54', 'Super Corridor'];
export const types = ['Apartment', 'House', 'Studio', 'PG room'];
const rows = [
  ['Sunny 2 BHK near the square', 'Vijay Nagar', 'Apartment', 18000, 2, 2, 'Semi-furnished'],
  ['Student room with meals', 'Bhawarkuan', 'PG room', 6500, 1, 1, 'Furnished'],
  ['Central 1 BHK studio', 'Palasia', 'Studio', 12500, 1, 1, 'Furnished'],
  ['Family house with parking', 'Rau', 'House', 15000, 3, 2, 'Unfurnished'],
  ['Quiet 3 BHK with balcony', 'Nipania', 'Apartment', 24000, 3, 3, 'Semi-furnished'],
  ['Compact 2 BHK', 'Scheme 54', 'Apartment', 16500, 2, 2, 'Furnished'],
  ['New 1 BHK for IT commuters', 'Super Corridor', 'Apartment', 11000, 1, 1, 'Unfurnished'],
];
export const properties = rows.map(([title, locality, type, rent, beds, baths, furnishing], i) =>
  ({ id: i + 1, title, locality, type, rent, beds, baths, furnishing }));
