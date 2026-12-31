import { Link } from 'react-router-dom';
export default function Soon() {
  return (
    <div className="wrap py-24">
      <h1 className="text-3xl">This page isn't built yet</h1>
      <p className="my-4">It is coming in a later step.</p>
      <Link to="/properties" className="btn">Browse properties</Link>
    </div>
  );
}
