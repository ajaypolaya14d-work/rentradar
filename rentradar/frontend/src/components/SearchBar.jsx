import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { localities, types } from '../data/properties';

export default function SearchBar() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({ locality: '', type: '', min: '', max: '', ...Object.fromEntries(params) });
  const navigate = useNavigate();
  const set = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault();
    const query = Object.fromEntries(Object.entries(form).filter(([, v]) => v));
    navigate('/properties?' + new URLSearchParams(query));
  };
  const select = (name, label, options) => (
    <select name={name} value={form[name]} onChange={set} className="field" aria-label={label}>
      <option value="">{label}</option>
      {options.map(o => <option key={o}>{o}</option>)}
    </select>
  );
  return (
    <form onSubmit={submit} className="grid gap-2 rounded-xl bg-white p-3 text-ink shadow-xl sm:grid-cols-2 lg:grid-cols-5">
      {select('locality', 'Any locality', localities)}
      {select('type', 'Any property type', types)}
      <input name="min" type="number" min="0" value={form.min} onChange={set} placeholder="Min rent ₹" className="field" />
      <input name="max" type="number" min="0" value={form.max} onChange={set} placeholder="Max rent ₹" className="field" />
      <button className="btn sm:col-span-2 lg:col-span-1"><Search size={18} />Search</button>
    </form>
  );
}
