import { useState } from 'react';
import { Search, Filter, Calendar, Clock, Users, Star } from 'lucide-react';

const tours = [
  {
    id: 1,
    name: 'Bakı Şəhər Turu',
    image: 'https://images.unsplash.com/photo-1689189044045-7cb0767e5cf1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFrdXxlbnwwfHwwfHx8MA%3D%3D',
    duration: '1 Gün',
    groupSize: '2-10 Nəfər',
    price: '99$',
    rating: 4.8,
    description: 'Bakının müasir və tarixi abidələrini kəşf edin',
    highlights: ['Köhnə Şəhər', 'Alov Qüllələri', 'Heydər Əliyev Mərkəzi', 'Bulvar'],
    dates: ['2024-05-15', '2024-05-22', '2024-05-29']
  },
  {
    id: 2,
    name: 'Qəbələ Macərası',
    image: 'https://lh5.googleusercontent.com/p/AF1QipN4VYW0Ms_UbRL5fXEpzyLWLCFGF1KDL0PuX9ut=s1080',
    duration: '2 Gün',
    groupSize: '4-12 Nəfər',
    price: '199$',
    rating: 4.9,
    description: 'Macəra fəaliyyətləri ilə Qəbələnin gözəlliyini yaşayın',
    highlights: ['Tufandağ', 'Nohur Gölü', 'Kabel Yolu', 'Kvadrosiklet'],
    dates: ['2024-06-01', '2024-06-15', '2024-06-29']
  },
  {
    id: 3,
    name: 'Şəki Mədəniyyət Turu',
    image: 'https://manera.az/uploads/posts/2019-07/1562677390_foto-1.jpg',
    duration: '2 Gün',
    groupSize: '3-8 Nəfər',
    price: '149$',
    rating: 4.7,
    description: 'Şəkinin zəngin mədəni irsini kəşf edin',
    highlights: ['Şəki Xan Sarayı', 'Karvansara', 'Yerli Sənətkarlıq', 'Ənənəvi Mətbəx'],
    dates: ['2024-07-05', '2024-07-19', '2024-07-26']
  },
  {
    id: 4,
    name: 'Quba Təbiət Turu',
    image: 'https://az.tektourism.com/wp-content/uploads/2021/07/WhatsApp-Image-2021-07-07-at-06.10.08-1.jpeg',
    duration: '1 Gün',
    groupSize: '2-6 Nəfər',
    price: '79$',
    rating: 4.6,
    description: 'Quba regionunun təbiət gözəlliyini kəşf edin',
    highlights: ['Afurca Şəlaləsi', 'Qırmızı Qəsəbə', 'Dağ Kəndləri', 'Yerli Bazarlar'],
    dates: ['2024-08-10', '2024-08-24', '2024-09-07']
  }
];

const Tours = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const filteredTours = tours.filter(tour => {
    const matchesSearch = tour.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tour.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDuration = !selectedDuration || tour.duration === selectedDuration;
    const matchesDate = !selectedDate || tour.dates.includes(selectedDate);
    return matchesSearch && matchesDuration && matchesDate;
  });

  const durations = [...new Set(tours.map(tour => tour.duration))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Tur Paketləri</h1>
        <p className="text-xl text-gray-600">Növbəti macəranız üçün ideal turu tapın</p>
      </div>

      {/* Axtarış və Filtr Bölməsi */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Turları axtar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={selectedDuration}
            onChange={(e) => setSelectedDuration(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Bütün Müddətlər</option>
            {durations.map(duration => (
              <option key={duration} value={duration}>{duration}</option>
            ))}
          </select>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Turlar Qridi */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTours.map(tour => (
          <div key={tour.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="relative h-64">
              <img
                src={tour.image}
                alt={tour.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-full flex items-center">
                <Star className="text-yellow-400 mr-1" size={16} />
                <span className="text-sm font-semibold">{tour.rating}</span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{tour.name}</h3>
              <p className="text-gray-600 mb-4">{tour.description}</p>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  <Clock className="text-gray-400 mr-2" size={16} />
                  <span className="text-sm text-gray-600">{tour.duration}</span>
                </div>
                <div className="flex items-center">
                  <Users className="text-gray-400 mr-2" size={16} />
                  <span className="text-sm text-gray-600">{tour.groupSize}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {tour.highlights.map(highlight => (
                  <span key={highlight} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {highlight}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-blue-600">{tour.price}</span>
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

export default Tours; 