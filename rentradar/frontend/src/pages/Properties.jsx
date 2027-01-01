import { Link, useSearchParams } from 'react-router-dom';
import useApi from '../hooks/useApi';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import { searchProperties } from '../services/propertyService';

const filters = [
  ['furnishing', 'Any furnishing', [['Furnished', 'Furnished'], ['Semi-furnished', 'Semi-furnished'], ['Unfurnished', 'Unfurnished']]],
  ['beds', 'Any bedrooms', [['1', '1+ bed'], ['2', '2+ beds'], ['3', '3+ beds']]],
  ['sort', 'Default order', [['low', 'Rent: low to high'], ['high', 'Rent: high to low']]],
];

export default function Properties() {
  const [params, setParams] = useSearchParams();
  const { data: list = [], loading, error } = useApi(() => searchProperties(Object.fromEntries(params)), params.toString());
  const change = (name, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value); else next.delete(name);
    setParams(next);
  };
  return (
    <div className="wrap mt-8">
      <h1 className="mb-4 text-3xl">Rentals in Indore</h1>
      <SearchBar key={params.toString()} />
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {filters.map(([name, label, options]) => (
          <select key={name} aria-label={label} className="field" value={params.get(name) || ''} onChange={e => change(name, e.target.value)}>
            <option value="">{label}</option>
            {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
          </select>
        ))}
      </div>
      <p className="my-4">{loading ? 'Loading…' : error ? 'Could not load listings.' : `${list.length} demo listings.`} <Link to="/properties" className="underline">Clear filters</Link></p>
      {!loading && !error && list.length === 0 && <p>Nothing matches these filters.</p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map(p => <PropertyCard key={p.id} p={p} />)}</div>
    </div>
  );
}
