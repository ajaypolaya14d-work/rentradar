const get = async url => {
  const res = await fetch(url);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Request failed');
  return res.json();
};
export const searchProperties = (filters = {}) => get('/api/properties?' + new URLSearchParams(filters));
export const getFeatured = async () => (await searchProperties()).slice(0, 3);
export const getProperty = id => get(`/api/properties/${id}`);
