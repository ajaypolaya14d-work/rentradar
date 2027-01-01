import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Heart, Building2 } from 'lucide-react';

const read = () => { try { return JSON.parse(localStorage.getItem('favs')) || []; } catch { return []; } };

export default function PropertyCard({ p }) {
  const [saved, setSaved] = useState(() => read().includes(p.id));
  const toggle = () => {
    const rest = read().filter(id => id !== p.id);
    try { localStorage.setItem('favs', JSON.stringify(saved ? rest : [...rest, p.id])); } catch {}
    setSaved(!saved);
  };
  return (
    <article className="relative overflow-hidden rounded-2xl border border-ink/10">
      <div className="relative grid h-40 place-items-center bg-mist text-radar">
        <Building2 size={56} strokeWidth={1} />
        <span className="absolute left-3 top-3 rounded bg-signal px-2 py-1 text-xs font-semibold">Demo listing</span>
        <button onClick={toggle} aria-label="Save to favourites" aria-pressed={saved} className="absolute right-3 top-3 z-10 rounded-full bg-white p-2">
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="p-4">
        <p className="font-display text-xl">₹{p.rent.toLocaleString('en-IN')}<span className="text-sm"> per month</span></p>
        <h3 className="mt-1"><Link to={`/properties/${p.id}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
        <p className="text-sm text-ink/70">{p.locality}, Indore</p>
        <p className="mt-2 text-sm">{p.beds} bed, {p.baths} bath, {p.furnishing}</p>
      </div>
    </article>
  );
}
