import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1596306499317-8490232971ed?q=80&w=2070"
          alt="Bakı Alov Qüllələri"
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/70 to-slate-900/90" />
      </div>

      {/* Background gradient orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full filter blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-teal-500/30 rounded-full filter blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Azərbaycanı Kəşf Et<br />
            <span className="bg-gradient-to-r from-blue-400 to-teal-400 text-transparent bg-clip-text">
              Yeni Tərzdə
            </span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-12">
            Müasir rezervasiya platformamız vasitəsilə səyahət təcrübəsini kəşf edin.
            Qədim şəhərlərdən dağ kurortlarına qədər mükəmməl səyahətinizi planlaşdırın.
          </p>

          {/* Search Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl rounded-2xl p-2 mb-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
              <div className="relative bg-white/10 rounded-xl p-3 flex items-center">
                <MapPin className="w-5 h-5 text-slate-300 mr-3" />
                <input
                  type="text"
                  placeholder="Hara getmək istəyirsiniz?"
                  className="bg-transparent text-white placeholder-slate-300 focus:outline-none w-full"
                />
              </div>
              <div className="relative bg-white/10 rounded-xl p-3 flex items-center">
                <Calendar className="w-5 h-5 text-slate-300 mr-3" />
                <input
                  type="text"
                  placeholder="Gəliş tarixi"
                  className="bg-transparent text-white placeholder-slate-300 focus:outline-none w-full"
                />
              </div>
              <div className="relative bg-white/10 rounded-xl p-3 flex items-center">
                <Calendar className="w-5 h-5 text-slate-300 mr-3" />
                <input
                  type="text"
                  placeholder="Gediş tarixi"
                  className="bg-transparent text-white placeholder-slate-300 focus:outline-none w-full"
                />
              </div>
              <div className="relative bg-white/10 rounded-xl p-3 flex items-center">
                <Users className="w-5 h-5 text-slate-300 mr-3" />
                <input
                  type="text"
                  placeholder="Qonaqlar"
                  className="bg-transparent text-white placeholder-slate-300 focus:outline-none w-full"
                />
              </div>
            </div>
            <button className="w-full md:w-auto mt-2 md:mt-4 px-8 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
              Axtar
            </button>
          </motion.div>

          {/* Featured Destinations */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 text-sm"
          >
            {['Bakı', 'Qəbələ', 'Şəki', 'Quba'].map((city, index) => (
              <motion.div
                key={city}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-slate-300 hover:bg-white/20 transition-colors cursor-pointer"
              >
                {city}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: 'Məkan', value: '50+' },
            { label: 'Otel və Kurort', value: '200+' },
            { label: 'Xoşbəxt Səyahətçi', value: '10k+' },
            { label: 'Yerli Təcrübə', value: '100+' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.8 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6"
            >
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-slate-300">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Hero; 