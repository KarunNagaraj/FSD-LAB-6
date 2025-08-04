import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import searchImages from './searchImages';
import VehicleCard from './VehicleCard';
import HomePage from './HomePage';

function VehicleGallery({ vehicles }) {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {vehicles.map(vehicle => (
        <Link key={vehicle.id} to={`/vehicle/${vehicle.id}`}>
          <VehicleCard vehicle={vehicle} />
        </Link>
      ))}
    </div>
  );
}

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchImages() {
      try {
        const result = await searchImages('cars');
        const mappedVehicles = result.results.map((item, index) => ({
          id: item.id,
          brand: item.user.name || 'Unknown Brand',
          model: item.alt_description || 'Model Unknown',
          year: 2020 + (index % 4),
          price: 500000 + index * 100000,
          status: index % 2 === 0 ? 'Available' : 'Sold',
          imageUrl: item.urls.small
        }));
        setVehicles(mappedVehicles);
      } catch (err) {
        setError('Failed to fetch vehicle data.');
      } finally {
        setLoading(false);
      }
    }
    fetchImages();
  }, []);

  if (loading) return <div className="text-center mt-10 text-xl">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/vehicles" element={<VehicleGallery vehicles={vehicles} />} />
      
      </Routes>
    </Router>
  );
}

export default App;
