import { Link, useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import { searchProperties } from '../services/propertyService';

export default function Properties() {
  const [params] = useSearchParams();
  const list = searchProperties(Object.fromEntries(params));
  return (
    <div className="wrap mt-8">
      <h1 className="mb-4 text-3xl">Rentals in Indore</h1>
      <SearchBar key={params.toString()} />
      <p className="my-4">{list.length} demo listings</p>
      {list.length === 0 && <p>Nothing matches. <Link to="/properties" className="underline">Clear filters</Link></p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map(p => <PropertyCard key={p.id} p={p} />)}</div>
    </div>
  );
}
