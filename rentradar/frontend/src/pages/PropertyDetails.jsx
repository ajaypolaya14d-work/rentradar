import { Link, useParams } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import useApi from '../hooks/useApi';
import { getProperty } from '../services/propertyService';

export default function PropertyDetails() {
  const { id } = useParams();
  const { data: p, loading, error } = useApi(() => getProperty(id), id);
  if (loading) return <p className="wrap py-24">Loading…</p>;
  if (error) return <p className="wrap py-24">Could not load this property.</p>;
  if (!p) return (
    <div className="wrap py-24">
      <h1 className="mb-4 text-3xl">Property not found</h1>
      <Link to="/properties" className="btn">Browse properties</Link>
    </div>
  );
  const facts = [['Type', p.type], ['Bedrooms', p.beds], ['Bathrooms', p.baths], ['Furnishing', p.furnishing]];
  return (
    <div className="wrap mt-8 max-w-3xl">
      <Link to="/properties" className="underline">← All properties</Link>
      <div className="mt-4 grid h-56 place-items-center rounded-2xl bg-mist text-radar"><Building2 size={80} strokeWidth={1} /></div>
      <span className="mt-4 inline-block rounded bg-signal px-2 py-1 text-xs font-semibold">Demo listing: not a real property</span>
      <h1 className="mt-2 text-3xl">{p.title}</h1>
      <p className="text-ink/70">{p.locality}, Indore</p>
      <p className="mt-3 font-display text-2xl">₹{p.rent.toLocaleString('en-IN')}<span className="text-sm"> per month</span></p>
      <dl className="mt-6 grid grid-cols-2 gap-4">
        {facts.map(([k, v]) => <div key={k} className="border-t-2 border-radar pt-2"><dt className="text-sm text-ink/70">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
      </dl>
      <p className="mt-6 rounded-xl bg-mist p-4">Contacting owners arrives in a later phase.</p>
    </div>
  );
}
