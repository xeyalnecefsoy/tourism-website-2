import { motion } from 'framer-motion';
import { Compass, Hotel, Mountain, Coffee, Camera, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Compass className="w-6 h-6" />,
      title: "Bələdçi Turları",
      description: "Peşəkar yerli bələdçilər Azərbaycanın ən maraqlı məkanlarını sizə tanıdır."
    },
    {
      icon: <Hotel className="w-6 h-6" />,
      title: "Lüks Qalma",
      description: "Butik otellərdən lüks kurortlara qədər ən yüksək rahatlığı təcrübə edin."
    },
    {
      icon: <Mountain className="w-6 h-6" />,
      title: "Macəra Turları",
      description: "Qafqaz dağlarında gəzinti və ya qədim mağaraların kəşfi."
    },
    {
      icon: <Coffee className="w-6 h-6" />,
      title: "Mədəni Təcrübələr",
      description: "Yerli ənənələr, mətbəx və orijinal təcrübələrlə tanış olun."
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Foto Turları",
      description: "Möhtəşəm mənzərələri və memarlıq şedevrlərini foto-turlarda kəşf edin."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Qrup Səyahətləri",
      description: "Həmfikir səyahətçilərə qoşulun və ya özəl qrup turları təşkil edin."
    }
  ];

  return (
    <section className="bg-slate-900 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Azərbaycanda Səyahət
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">
              Sizin Üslubunuzda
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Azərbaycanın zəngin irsi və təbii gözəlliyini müxtəlif yollarla kəşf edin.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition-colors"
            >
              <div className="bg-gradient-to-br from-blue-500/20 to-teal-500/20 rounded-xl p-3 w-fit mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a
            href="#book-now"
            className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            Planlamağa Başla
            <Compass className="ml-2 w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Features; 