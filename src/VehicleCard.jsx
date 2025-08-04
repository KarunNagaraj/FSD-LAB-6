function VehicleCard({ vehicle }) {
  const { brand, model, year, price, status, imageUrl } = vehicle;
  return (
    <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition-all">
      {imageUrl && <img src={imageUrl} alt={model} className="w-full h-40 object-cover rounded-xl mb-3" />}
      <h2 className="text-xl text-black mb-2">{brand} {model}</h2>
      <p className="text-gray-600">Year: {year}</p>
      <p className="text-gray-600">Price: ₹{price}</p>
      <p className={`mt-2 font-medium ${status === 'Available' ? 'text-green-600' : 'text-red-600'}`}>Status: {status}</p>
    </div>
  );
}

export default VehicleCard;
