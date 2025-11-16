import { Star } from 'lucide-react';

const destinations = [
  {
    id: 1,
    name: 'Bakı',
    image: 'https://images.unsplash.com/photo-1730729555645-a9735908c08d',
    rating: 4.8,
    price: '299$',
    description: 'Müasir memarlıq və zəngin tarixə malik paytaxt şəhəri'
  },
  {
    id: 2,
    name: 'Qəbələ',
    image: 'https://lh5.googleusercontent.com/p/AF1QipMmuxeOu6-PFh70VvPAdB5ZMNjN-6LL61sHazXT',
    rating: 4.9,
    price: '199$',
    description: 'Heyrətamiz təbiət və macəra fəaliyyətləri ilə dağ kurortu'
  },
  {
    id: 3,
    name: 'Şəki',
    image: 'https://images.unsplash.com/photo-1711914024763-d4c086851d5b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hha2klMjBhemVyYmFpamFufGVufDB8fDB8fHww',
    rating: 4.7,
    price: '249$',
    description: 'Unikal memarlıq və mədəni irsə malik tarixi şəhər'
  },
  {
    id: 4,
    name: 'Quba',
    image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/0a/0d/9e/36.jpg',
    rating: 4.6,
    price: '179$',
    description: 'Dağlar və ənənəvi kəndlərlə gözəl region'
  }
];

const FeaturedDestinations = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Seçilmiş Məkanlar</h2>
          <p className="text-xl text-gray-600">Ən populyar səyahət məkanlarımızı kəşf edin</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((destination) => (
            <div key={destination.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative h-48">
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
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{destination.name}</h3>
                <p className="text-gray-600 mb-4">{destination.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-blue-600">{destination.price}</span>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                    İndi Rezervasiya Et
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations; 