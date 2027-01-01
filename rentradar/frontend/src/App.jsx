import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Properties from './pages/Properties';
import Soon from './pages/Soon';
import MapView from './pages/MapView';
import PropertyDetails from './pages/PropertyDetails';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/properties/:id" element={<PropertyDetails />} />
        <Route path="/map" element={<MapView />} />
        <Route path="*" element={<Soon />} />
      </Route>
    </Routes>
  );
}
