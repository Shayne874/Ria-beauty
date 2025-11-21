import { MessageCircle, ChevronDown } from 'lucide-react';

const Hero = () => {
  const whatsappNumber = '254710647147';
  const whatsappMessage = encodeURIComponent('Hi! I would like to book an appointment at RIA Beauty.');

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="absolute inset-0 bg-gradient-radial from-pink-200/30 via-transparent to-transparent opacity-50"></div>

      <div className="absolute top-0 left-0 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose-300/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="mb-8 inline-block">
          <div className="flex items-center justify-center space-x-2 text-pink-600 mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-pink-300"></div>
            <span className="text-sm font-light tracking-widest uppercase">Welcome to RIA Beauty</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-pink-300"></div>
          </div>
        </div>

        <h1 className="text-6xl md:text-7xl lg:text-8xl font-light mb-6 bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 bg-clip-text text-transparent">
          Your Glow, Our Craft.
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto font-light">
          Professional Waxing, Nails, Facials & Massage in Ruiru Kihunguro
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-medium hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            Book on WhatsApp
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a
            href="#services"
            className="px-8 py-4 bg-white/80 backdrop-blur-sm text-pink-600 rounded-full font-medium border-2 border-pink-200 hover:border-pink-400 hover:shadow-lg transition-all duration-300"
          >
            View Services
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-left">
          {[
            { label: 'Professional Waxing', icon: '✨' },
            { label: 'Nail Services', icon: '💅' },
            { label: 'Facial Treatments', icon: '🌸' },
            { label: 'Massage Therapy', icon: '🌿' },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/60 backdrop-blur-md rounded-2xl p-4 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <p className="text-sm text-gray-700 font-medium">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-pink-400" />
      </div>
    </section>
  );
};

export default Hero;
