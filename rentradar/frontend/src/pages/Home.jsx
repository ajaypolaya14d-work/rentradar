import { Link } from 'react-router-dom';
import useApi from '../hooks/useApi';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import { localities } from '../data/properties';
import { getFeatured } from '../services/propertyService';

const steps = [['Search', 'Pick a locality, property type and budget.'], ['Shortlist', 'Save the homes that fit.'], ['Connect', 'Contacting owners arrives in a later phase.']];
const reasons = [['Budget first', 'Set your limit and see only what fits.'], ['Honest labels', 'Demo listings are always marked.'], ['Made for Indore', 'Browse by the localities you know.']];

const Trio = ({ title, items }) => (
  <section className="wrap mt-14">
    <h2 className="text-2xl">{title}</h2>
    <div className="mt-4 grid gap-6 md:grid-cols-3">
      {items.map(([h, t]) => <div key={h} className="border-t-2 border-radar pt-3"><h3>{h}</h3><p className="text-ink/70">{t}</p></div>)}
    </div>
  </section>
);

export default function Home() {
  const { data: featured = [], error } = useApi(getFeatured, 'featured');
  return (
    <>
      <section className="relative overflow-hidden bg-ink py-16 text-white">
        {[240, 440, 640].map(s => <span key={s} aria-hidden="true" className="absolute -right-24 top-1/2 -translate-y-1/2 rounded-full border border-signal/30" style={{ width: s, height: s }} />)}
        <div className="wrap relative">
          <h1 className="max-w-2xl text-4xl font-extrabold md:text-6xl">Find Your Perfect Place. Without the Hassle.</h1>
          <p className="mb-8 mt-4 max-w-xl text-white/80">RentRadar helps you find Indore rentals that match your location, budget and needs.</p>
          <SearchBar />
        </div>
      </section>
      <section className="wrap mt-14">
        <h2 className="mb-4 text-2xl">Featured rentals</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{error && <p>Could not load listings.</p>}{featured.map(p => <PropertyCard key={p.id} p={p} />)}</div>
      </section>
      <section className="wrap mt-14">
        <h2 className="mb-4 text-2xl">Popular localities</h2>
        <div className="flex flex-wrap gap-2">{localities.map(l => <Link key={l} to={`/properties?locality=${encodeURIComponent(l)}`} className="rounded-full bg-mist px-4 py-2 hover:bg-signal">{l}</Link>)}</div>
      </section>
      <Trio title="How RentRadar works" items={steps} />
      <Trio title="Why choose RentRadar" items={reasons} />
      <section className="wrap mt-14"><div className="rounded-2xl bg-mist p-8">
        <h2 className="mb-4 text-2xl">Ready to start looking?</h2>
        <Link to="/properties" className="btn">Browse properties</Link>
      </div></section>
    </>
  );
}
