import { Mail } from 'lucide-react';

const Newsletter = () => {
  return (
    <section className="py-16 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Xəbər Bülletenimizə Abunə Olun</h2>
          <p className="text-xl text-blue-100 mb-8">
            Ən son səyahət təkliflərini və məkan yeniliklərini birbaşa e-poçt qutunuza alın
          </p>
          
          <div className="max-w-md mx-auto">
            <form className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="email"
                  placeholder="E-poçt ünvanınızı daxil edin"
                  className="w-full pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300"
              >
                Abunə Ol
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter; 