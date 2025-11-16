import { useState } from 'react';
import { Search, Filter, MapPin, Star } from 'lucide-react';

const destinations = [
  {
    id: 1,
    name: 'Bakı',
    image: 'https://images.unsplash.com/photo-1730729555645-a9735908c08d',
    rating: 4.8,
    price: '299$',
    description: 'Müasir memarlıq və zəngin tarixə malik paytaxt şəhəri',
    location: 'Azərbaycan',
    features: ['Müasir Memarlıq', 'Tarixi Abidələr', 'Xəzər Dənizi', 'Gecə Həyatı']
  },
  {
    id: 2,
    name: 'Qəbələ',
    image: 'https://lh5.googleusercontent.com/p/AF1QipMmuxeOu6-PFh70VvPAdB5ZMNjN-6LL61sHazXT',
    rating: 4.9,
    price: '199$',
    description: 'Heyrətamiz təbiət və macəra fəaliyyətləri ilə dağ kurortu',
    location: 'Azərbaycan',
    features: ['Dağlar', 'Macəra İdmanları', 'Təbiət', 'Xizək']
  },
  {
    id: 3,
    name: 'Şəki',
    image: 'https://images.unsplash.com/photo-1711914024763-d4c086851d5b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hha2klMjBhemVyYmFpamFufGVufDB8fDB8fHww',
    rating: 4.7,
    price: '249$',
    description: 'Unikal memarlıq və mədəni irsə malik tarixi şəhər',
    location: 'Azərbaycan',
    features: ['Tarixi Abidələr', 'Ənənəvi Sənətkarlıq', 'Yerli Mətbəx', 'Mədəniyyət']
  },
  {
    id: 4,
    name: 'Quba',
    image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/0a/0d/9e/36.jpg',
    rating: 4.6,
    price: '179$',
    description: 'Dağlar və ənənəvi kəndlərlə gözəl region',
    location: 'Azərbaycan',
    features: ['Dağlar', 'Ənənəvi Kəndlər', 'Təbiət', 'Piyada Səyahət']
  }
];

const Destinations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFeatures, setSelectedFeatures] = useState([]);

  const filteredDestinations = destinations.filter(destination => {
    const matchesSearch = destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         destination.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFeatures = selectedFeatures.length === 0 || 
                          selectedFeatures.every(feature => destination.features.includes(feature));
    return matchesSearch && matchesFeatures;
  });

  const allFeatures = [...new Set(destinations.flatMap(d => d.features))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Məkanları Kəşf Edin</h1>
        <p className="text-xl text-gray-600">Azərbaycanda ziyarət edəcəyiniz gözəl yerləri kəşf edin</p>
      </div>

      {/* Axtarış və Filtr Bölməsi */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Məkanları axtar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center">
            <Filter className="mr-2" size={20} />
            Filtrlə
          </button>
        </div>

        {/* Xüsusiyyət Filtrləri */}
        <div className="flex flex-wrap gap-2">
          {allFeatures.map(feature => (
            <button
              key={feature}
              onClick={() => {
                setSelectedFeatures(prev => 
                  prev.includes(feature)
                    ? prev.filter(f => f !== feature)
                    : [...prev, feature]
                );
              }}
              className={`px-4 py-2 rounded-full text-sm ${
                selectedFeatures.includes(feature)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {feature}
            </button>
          ))}
        </div>
      </div>

      {/* Məkanlar Qridi */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDestinations.map(destination => (
          <div key={destination.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="relative h-64">
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-full flex items-center">
                <Star className="text-yellow-400 mr-1" size={16} />
                <span className="text-sm font-semibold">{destination.rating}</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center mb-2">
                <MapPin className="text-gray-400 mr-2" size={16} />
                <span className="text-sm text-gray-600">{destination.location}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{destination.name}</h3>
              <p className="text-gray-600 mb-4">{destination.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {destination.features.map(feature => (
                  <span key={feature} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {feature}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-blue-600">{destination.price}</span>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                  Ətraflı Bax
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Destinations; 