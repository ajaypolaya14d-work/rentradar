import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { localities } from '../data/properties';
import { searchProperties } from '../services/propertyService';

// DEMO positions: approximate locality points, not property addresses.
const points = {
  'Vijay Nagar': [22.7533, 75.8937],
  'Bhawarkuan': [22.6926, 75.8676],
  'Palasia': [22.7244, 75.8839],
  'Rau': [22.6379, 75.811],
  'Nipania': [22.769, 75.91],
  'Scheme 54': [22.756, 75.885],
  'Super Corridor': [22.77, 75.82],
};

export default function MapView() {
  const box = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const map = L.map(box.current);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    map.fitBounds(Object.values(points), { padding: [30, 30] });

    let active = true;
    searchProperties().then(all => active && localities.forEach(name => {
      const list = all.filter(p => p.locality === name);
      if (!list.length || !points[name]) return;
      const popup = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = `${name} (demo)`;
      popup.append(title);
      list.forEach(p => {
        const b = document.createElement('button');
        b.className = 'mt-2 block text-left underline';
        b.textContent = `₹${p.rent.toLocaleString('en-IN')}: ${p.title}`;
        b.onclick = () => navigate(`/properties/${p.id}`);
        popup.append(b);
      });
      L.circleMarker(points[name], { radius: 11, color: '#0F7A61', fillColor: '#0F7A61', fillOpacity: 0.8 })
        .addTo(map)
        .bindPopup(popup);
    })).catch(() => {});

    return () => { active = false; map.remove(); };
  }, [navigate]);

  return (
    <div className="wrap mt-8">
      <h1 className="mb-2 text-3xl">Map of demo rentals</h1>
      <p className="mb-4 text-sm">Tap a dot. Positions show the locality only; all listings are demo data.</p>
      <div ref={box} className="relative z-0 h-[65vh] rounded-2xl border border-ink/10" />
    </div>
  );
}
