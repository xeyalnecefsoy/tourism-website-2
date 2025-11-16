import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Macəra Səyyahı",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
      quote: "Bakının Köhnə Şəhərində bələdçi turu inanılmaz idi. Bələdçimizin bilikləri və həvəsi tarixi canlandırdı.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Fotoqrafiya Həvəskarı",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
      quote: "Qəbələnin mənzərələri fotoqraf üçün xəyaldır. Dağ mənzərələri və ənənəvi kəndlər nəfəs kəsici idi.",
      rating: 5
    },
    {
      name: "Emma Davis",
      role: "Mədəniyyət Kəşfçisi",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",
      quote: "Şəki Xan Sarayı bütün gözləntiləri üstələdi. Memarlıq detalları və qonaqpərvərlik əla idi.",
      rating: 5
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
            Səyyahlarımız Nə Deyir
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">
              Səyahətləri Haqqında
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Bizimlə Azərbaycanı kəşf edən səyyahların real təcrübələri.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="text-white font-medium">{testimonial.name}</h3>
                  <p className="text-slate-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" />
                ))}
              </div>

              <blockquote className="text-slate-300 italic">
                "{testimonial.quote}"
              </blockquote>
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
            href="/reviews"
            className="inline-flex items-center px-8 py-3 bg-white/5 backdrop-blur-sm text-white rounded-xl font-medium hover:bg-white/10 transition-colors"
          >
            Daha Çox Rəy Oxu
            <Star className="ml-2 w-5 h-5" fill="currentColor" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials; 