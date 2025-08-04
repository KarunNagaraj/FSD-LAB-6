// src/HomePage.jsx
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-6" style={{
  backgroundImage: "url('/car_dealership_img_lab1.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center"
}}
>

      <h1
  className="text-4xl font-bold text-white mb-4"
  style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
>
  Welcome to Vehicle Gallery
</h1>
      <Link to="/vehicles" className="text-white font-bold hover:bg-blue-800 text-xl rounded-2xl
       bg-blue-600 p-3 ">
        View Vehicle Listings
      </Link>
    </div>
  );
}

export default HomePage;
