// Replace these with API calls in Phase 4.
import { properties } from '../data/properties';
export const getFeatured = () => properties.slice(0, 3);
export const getProperty = id => properties.find(p => p.id === Number(id));
export const searchProperties = ({ locality, type, min, max, furnishing, beds, sort }) => {
  const list = properties.filter(p =>
    (!locality || p.locality === locality) &&
    (!type || p.type === type) &&
    (!min || p.rent >= Number(min)) &&
    (!max || p.rent <= Number(max)) &&
    (!furnishing || p.furnishing === furnishing) &&
    (!beds || p.beds >= Number(beds)));
  if (sort === 'low') list.sort((a, b) => a.rent - b.rent);
  if (sort === 'high') list.sort((a, b) => b.rent - a.rent);
  return list;
};
