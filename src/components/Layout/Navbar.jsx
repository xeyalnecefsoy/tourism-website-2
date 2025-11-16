import { Menu, X, Search, User, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <a href="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-blue-600">Səyahət</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="/destinations" className="text-gray-700 hover:text-blue-600">Məkanlar</a>
            <a href="/tours" className="text-gray-700 hover:text-blue-600">Turlar</a>
            <a href="/hotels" className="text-gray-700 hover:text-blue-600">Otellər</a>
            <a href="/about" className="text-gray-700 hover:text-blue-600">Haqqımızda</a>
            <a href="/contact" className="text-gray-700 hover:text-blue-600">Əlaqə</a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 text-gray-700 hover:text-blue-600">
              <Search size={20} />
            </button>
            <button className="p-2 text-gray-700 hover:text-blue-600">
              <User size={20} />
            </button>
            <button className="p-2 text-gray-700 hover:text-blue-600">
              <ShoppingCart size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="/destinations" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Məkanlar</a>
            <a href="/tours" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Turlar</a>
            <a href="/hotels" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Otellər</a>
            <a href="/about" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Haqqımızda</a>
            <a href="/contact" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Əlaqə</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar; 