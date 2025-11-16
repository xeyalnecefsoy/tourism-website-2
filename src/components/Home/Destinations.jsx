import { motion } from 'framer-motion';
import { MapPin, Star, Calendar } from 'lucide-react';

const Destinations = () => {
  const destinations = [
    {
      title: "İçəri Şəhər",
      image: "https://images.unsplash.com/photo-1730729555645-a9735908c08d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmFrdSUyMG9sZCUyMGNpdHl8ZW58MHx8MHx8fDA%3D",
      rating: 4.9,
      reviews: 528,
      description: "UNESCO Dünya İrsi Siyahısında olan Şirvanşahlar Sarayı və Qız Qalası.",
      price: "50 AZN-dən",
      duration: "4-6 saat"
    },
    {
      title: "Qobustan Qayaüstü Rəsmləri",
      image: "https://images.unsplash.com/photo-1584813470613-5b1c1cad3d69?q=80&w=1470",
      rating: 4.8,
      reviews: 342,
      description: "Qədim qayaüstü təsvirlər və palçıq vulkanları olan tarixi məkan.",
      price: "45 AZN-dən",
      duration: "5 saat"
    },
    {
      title: "Şəki Xan Sarayı",
      image: "https://images.unsplash.com/photo-1593416466910-83641d80c97a?q=80&w=1470",
      rating: 4.9,
      reviews: 416,
      description: "XVIII əsr yay sarayı, unikal memarlıq və rəngli divar rəsmləri.",
      price: "40 AZN-dən",
      duration: "3 saat"
    },
    {
      title: "Alov Qüllələri",
      image: "https://images.unsplash.com/photo-1582830147354-a93cf0f3c831?q=80&w=1470",
      rating: 4.9,
      reviews: 623,
      description: "Bakı körfəzi və Xəzər dənizinin möhtəşəm mənzərəsi ilə müasir memarlıq.",
      price: "35 AZN-dən",
      duration: "2-3 saat"
    },
    {
      title: "Qəbələ Dağları",
      image: "https://images.unsplash.com/photo-1614787913120-9dbf6ec2c3ae?q=80&w=1470",
      rating: 4.8,
      reviews: 289,
      description: "Xizək sürmə, gəzinti və nəfəs kəsən təbiət mənzərələri olan dağ kurortu.",
      price: "60 AZN-dən",
      duration: "Tam gün"
    },
    {
      title: "Yanar Dağ",
      image: "https://images.unsplash.com/photo-1577089907583-991f1ba4a03c?q=80&w=1470",
      rating: 4.7,
      reviews: 312,
      description: "Əsrlərdir fasiləsiz yanan təbii əbədi alov təpəsi.",
      price: "30 AZN-dən",
      duration: "2 saat"
    }
  ];

  return (
    <section className="bg-slate-900/50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Məşhur Məkanlar
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">
              Kəşf Edilməli Yerlər
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Azərbaycanın ən çox ziyarət edilən və yüksək qiymətləndirilən məkanlarını kəşf edin.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden hover:bg-white/10 transition-colors"
            >
              <div className="aspect-w-16 aspect-h-9 relative">
                <img
                  src={destination.image}
                  alt={destination.title}
                  className="object-cover w-full h-full rounded-t-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {destination.title}
                  </h3>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span className="text-white">{destination.rating}</span>
                    <span className="text-slate-400 text-sm ml-1">({destination.reviews})</span>
                  </div>
                </div>
                
                <p className="text-slate-400 mb-4">
                  {destination.description}
                </p>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-slate-400">
                    <Calendar className="w-4 h-4 mr-1" />
                    {destination.duration}
                  </div>
                  <div className="text-blue-400 font-medium">
                    {destination.price}
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center bg-slate-900/60 opacity-0 transition-opacity"
              >
                <a
                  href={`/destinations/${destination.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
                >
                  Ətraflı
                  <MapPin className="ml-2 w-4 h-4" />
                </a>
              </motion.div>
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
            href="/destinations"
            className="inline-flex items-center px-8 py-3 bg-white/5 backdrop-blur-sm text-white rounded-xl font-medium hover:bg-white/10 transition-colors"
          >
            Bütün Məkanları Gör
            <MapPin className="ml-2 w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Destinations; 