import { Sparkles, Hand, Heart, MessageCircle } from 'lucide-react';

const Services = () => {
  const whatsappNumber = '254710647147';

  const services = [
    {
      icon: Sparkles,
      title: 'Waxing',
      description: 'Gentle, professional hair removal with the highest hygiene standards',
      treatments: [
        'Brazilian Wax',
        'Underarms',
        'Manzilian',
        'Extractions',
        'Pre-wax Steaming'
      ],
      priceRange: 'From Ksh 500',
      color: 'from-pink-400 to-rose-400'
    },
    {
      icon: Hand,
      title: 'Nails',
      description: 'Stunning nail artistry that lasts and looks flawless',
      treatments: [
        'Gel Nails',
        'Acrylics',
        'Builder Gel',
        'Gel-X Extensions',
        'Stick-ons & Pedicure'
      ],
      priceRange: 'From Ksh 800',
      color: 'from-rose-400 to-pink-400'
    },
    {
      icon: Sparkles,
      title: 'Facials',
      description: 'Rejuvenating treatments for glowing, healthy skin',
      treatments: [
        'Dermaplaning',
        'Acne Treatment',
        'Glow Facials',
        'Deep Cleansing',
        'Anti-aging'
      ],
      priceRange: 'From Ksh 1,200',
      color: 'from-pink-300 to-rose-300'
    },
    {
      icon: Heart,
      title: 'Massage',
      description: 'Therapeutic relaxation for body and mind',
      treatments: [
        'Swedish Massage',
        'Aromatherapy',
        'Deep Tissue',
        'Back Massage',
        'Full Body'
      ],
      priceRange: 'From Ksh 1,500',
      color: 'from-rose-300 to-pink-300'
    }
  ];

  const bookService = (service: string) => {
    const message = encodeURIComponent(`Hi! I'd like to book a ${service} appointment at RIA Beauty.`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <section id="services" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-pink-600 mb-4">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-light tracking-widest uppercase">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">
            Treatments Designed for <span className="text-pink-600">You</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Each service is performed with care, precision, and premium products in a private, relaxing setting
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-pink-50 to-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-pink-100/50"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-medium text-gray-800 mb-3">{service.title}</h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                <ul className="space-y-2 mb-6">
                  {service.treatments.map((treatment, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-pink-400 mt-1">✦</span>
                      {treatment}
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-pink-100">
                  <p className="text-pink-600 font-medium mb-4">{service.priceRange}</p>
                  <button
                    onClick={() => bookService(service.title)}
                    className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group-hover:scale-105"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Book Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
