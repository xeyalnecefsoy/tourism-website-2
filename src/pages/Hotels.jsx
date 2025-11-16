import { useState } from 'react';
import { Search, Filter, Star, MapPin, Bed, Wifi, ParkingSquare, Utensils } from 'lucide-react';

const hotels = [
  {
    id: 1,
    name: 'Bakı Marriott Otel',
    image: 'https://cache.marriott.com/content/dam/marriott-renditions/dm-static-renditions/mc/emea/hws/g/gydmb/en_us/photo/unlimited/assets/mc-gydmb-executive-room-36127-pano-hor.jpg?output-quality=70&interpolation=progressive-bilinear&downsize=1600px:*',
    rating: 4.8,
    price: '199$',
    location: 'Bakı Şəhər Mərkəzi',
    stars: 5,
    amenities: ['Pulsuz WiFi', 'Parking', 'Restoran', 'Spa', 'Hovuz'],
    description: 'Şəhərin mərkəzində şəhər mənzərəli lüks otel'
  },
  {
    id: 2,
    name: 'Qəbələ Resort Otel',
    image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/351979352.jpg?k=6ecdad5d5d1d2e9807628e853b8e0d161abf7aa6371db011b9752395aaf0f5b0&o=&hp=1',
    rating: 4.9,
    price: '149$',
    location: 'Qəbələ Dağları',
    stars: 4,
    amenities: ['Pulsuz WiFi', 'Parking', 'Restoran', 'Spa', 'İdman Zalı'],
    description: 'Gözəl təbiət mənzərəli və müasir rahatlıqlı dağ kurortu'
  },
  {
    id: 3,
    name: 'Şəki Saray Otel',
    image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/644508915.jpg?k=2c60255ba078f72b118ab93a93d928268e67b82dce2f859bbb820d134a83af65&o=&hp=1',
    rating: 4.7,
    price: '129$',
    location: 'Şəki Şəhər Mərkəzi',
    stars: 4,
    amenities: ['Pulsuz WiFi', 'Parking', 'Restoran', 'Bağ'],
    description: 'Tarixi Şəkidə müasir rahatlıqlı ənənəvi stil otel'
  },
  {
    id: 4,
    name: 'Quba Çay Otel',
    image: 'https://images.trvl-media.com/lodging/16000000/15750000/15746100/15746026/895c93e2.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
    rating: 4.6,
    price: '99$',
    location: 'Quba Çay Sahili',
    stars: 3,
    amenities: ['Pulsuz WiFi', 'Parking', 'Restoran', 'Bağ'],
    description: 'Çay kənarında gözəl dağ mənzərəli rahat otel'
  }
];

const Hotels = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStars, setSelectedStars] = useState(0);
  const [selectedAmenities, setSelectedAmenities] = useState([]);

  const allAmenities = [...new Set(hotels.flatMap(hotel => hotel.amenities))];

  const filteredHotels = hotels.filter(hotel => {
    const matchesSearch = hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hotel.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStars = selectedStars === 0 || hotel.stars === selectedStars;
    const matchesAmenities = selectedAmenities.length === 0 || 
                           selectedAmenities.every(amenity => hotel.amenities.includes(amenity));
    return matchesSearch && matchesStars && matchesAmenities;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Otellər və Yaşayış Yerləri</h1>
        <p className="text-xl text-gray-600">Səyahətiniz zamanı ideal yaşayış yerini tapın</p>
      </div>

      {/* Axtarış və Filtr Bölməsi */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Otelləri axtar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Ulduz Reytinqi Filtr */}
        <div className="flex items-center space-x-2 mb-4">
          <span className="text-gray-700">Ulduzlara görə filtrlə:</span>
          {[0, 1, 2, 3, 4, 5].map(stars => (
            <button
              key={stars}
              onClick={() => setSelectedStars(stars)}
              className={`flex items-center ${
                selectedStars === stars ? 'text-yellow-400' : 'text-gray-300'
              }`}
            >
              {stars === 0 ? 'Hamısı' : [...Array(stars)].map((_, i) => (
                <Star key={i} size={20} className="fill-current" />
              ))}
            </button>
          ))}
        </div>

        {/* Rahatlıqlar Filtr */}
        <div className="flex flex-wrap gap-2">
          {allAmenities.map(amenity => (
            <button
              key={amenity}
              onClick={() => {
                setSelectedAmenities(prev => 
                  prev.includes(amenity)
                    ? prev.filter(a => a !== amenity)
                    : [...prev, amenity]
                );
              }}
              className={`px-4 py-2 rounded-full text-sm flex items-center ${
                selectedAmenities.includes(amenity)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {amenity === 'Pulsuz WiFi' && <Wifi className="mr-2" size={16} />}
              {amenity === 'Parking' && <ParkingSquare className="mr-2" size={16} />}
              {amenity === 'Restoran' && <Utensils className="mr-2" size={16} />}
              {amenity}
            </button>
          ))}
        </div>
      </div>

      {/* Otellər Qridi */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredHotels.map(hotel => (
          <div key={hotel.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="relative h-64">
              <img
                src={hotel.image}
                alt={hotel.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-full flex items-center">
                <Star className="text-yellow-400 mr-1" size={16} />
                <span className="text-sm font-semibold">{hotel.rating}</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center mb-2">
                <MapPin className="text-gray-400 mr-2" size={16} />
                <span className="text-sm text-gray-600">{hotel.location}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{hotel.name}</h3>
              <p className="text-gray-600 mb-4">{hotel.description}</p>
              
              <div className="flex items-center mb-4">
                {[...Array(hotel.stars)].map((_, i) => (
                  <Star key={i} className="text-yellow-400" size={16} />
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {hotel.amenities.map(amenity => (
                  <span key={amenity} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {amenity}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-blue-600">{hotel.price}/gecə</span>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                  İndi Rezervasiya Et
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hotels; 