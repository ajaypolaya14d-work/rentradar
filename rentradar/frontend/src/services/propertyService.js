// Replace these with API calls in Phase 4.
import { properties } from '../data/properties';
export const getFeatured = () => properties.slice(0, 3);
export const searchProperties = ({ locality, type, min, max }) =>
  properties.filter(p =>
    (!locality || p.locality === locality) &&
    (!type || p.type === type) &&
    (!min || p.rent >= Number(min)) &&
    (!max || p.rent <= Number(max)));
