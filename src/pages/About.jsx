import { Users, Globe, Trophy, Heart } from 'lucide-react';

const teamMembers = [
  {
    id: 1,
    name: 'Cavid Əliyev',
    position: 'Baş Direktor və Təsisçi',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=387&auto=format&fit=crop',
    description: 'Səyahət və unudulmaz təcrübələr yaratmağa həvəsli'
  },
  {
    id: 2,
    name: 'Aynur Məmmədova',
    position: 'Səyahət Mütəxəssisi',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=388&auto=format&fit=crop',
    description: 'Mədəni turlar və yerli təcrübələr üzrə ixtisaslaşmış'
  },
  {
    id: 3,
    name: 'Murad Həsənov',
    position: 'Əməliyyat Meneceri',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1470&auto=format&fit=crop',
    description: 'Səlis əməliyyatları və müştəri məmnuniyyətini təmin edir'
  }
];

const stats = [
  {
    icon: <Globe size={40} className="text-blue-600" />,
    number: '1000+',
    label: 'Məkan'
  },
  {
    icon: <Users size={40} className="text-blue-600" />,
    number: '50,000+',
    label: 'Xoşbəxt Səyahətçi'
  },
  {
    icon: <Trophy size={40} className="text-blue-600" />,
    number: '15+',
    label: 'İllik Təcrübə'
  },
  {
    icon: <Heart size={40} className="text-blue-600" />,
    number: '98%',
    label: 'Müştəri Məmnuniyyəti'
  }
];

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Haqqımızda</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Biz müstəsna səyahət təcrübələri təqdim etməyə və Azərbaycanın gözəlliyini kəşf etməyinizə kömək etməyə həsr olunmuşuq.
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="flex justify-center mb-4">
              {stat.icon}
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
            <div className="text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Mission Section */}
      <div className="bg-gray-50 rounded-lg p-8 mb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Missiyamız</h2>
        <p className="text-gray-600 mb-4">
          Missiyamız Azərbaycanın zəngin mədəniyyətini, tarixini və təbii gözəlliyini nümayiş etdirən 
          orijinal və yaddaqalan səyahət təcrübələri təqdim etməkdir. Biz davamlı turizm və səyahətçilərimiz 
          üçün unudulmaz xatirələr yaradarkən yerli icmaları dəstəkləməyə inanırıq.
        </p>
        <p className="text-gray-600">
          Hər turun unikal, maarifləndirici və əyləncəli olmasını təmin etmək üçün yerli bələdçilər və 
          tərəfdaşlarla sıx əməkdaşlıq edirik. Səyahət mütəxəssislərimiz komandası səyahətinizi xüsusi və 
          problemsiz etməyə həsr olunub.
        </p>
      </div>

      {/* Team Section */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Komandamızla Tanış Olun</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map(member => (
            <div key={member.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-64">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 mb-2">{member.position}</p>
                <p className="text-gray-600">{member.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Values Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Dəyərlərimiz</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Orijinallıq</h3>
            <p className="text-gray-600">
              Azərbaycanın həqiqi mahiyyətini əks etdirən orijinal təcrübələr təqdim etməyə inanırıq.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Davamlılıq</h3>
            <p className="text-gray-600">
              Yerli icmalara fayda verən və ətraf mühitimizi qoruyan məsuliyyətli turizmə sadiqik.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Mükəmməllik</h3>
            <p className="text-gray-600">
              Tam məmnuniyyətinizi təmin etmək üçün xidmətimizin hər aspektində mükəmməlliyə can atırıq.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About; 