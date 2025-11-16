import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">Haqqımızda</h3>
            <p className="text-gray-400">
              Biz sizə ən yaxşı səyahət təcrübələri təqdim etməyə və dünyanın heyranedici məkanlarını kəşf etməyə kömək etməyə həsr olunmuşuq.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Sürətli Keçidlər</h3>
            <ul className="space-y-2">
              <li><a href="/destinations" className="text-gray-400 hover:text-white">Məkanlar</a></li>
              <li><a href="/tours" className="text-gray-400 hover:text-white">Turlar</a></li>
              <li><a href="/hotels" className="text-gray-400 hover:text-white">Otellər</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-white">Haqqımızda</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-white">Əlaqə</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Bizimlə Əlaqə</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <Phone className="mr-2" size={16} />
                <span className="text-gray-400">+994 12 345 67 89</span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-2" size={16} />
                <span className="text-gray-400">info@seyahet.az</span>
              </li>
              <li className="flex items-center">
                <MapPin className="mr-2" size={16} />
                <span className="text-gray-400">Bakı şəh., Səyahət küç. 123</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold mb-4">Bizi İzləyin</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Instagram size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Səyahət Vebsaytı. Bütün hüquqlar qorunur.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 