import { Tag, MessageCircle } from 'lucide-react';

const SpecialOffers = () => {
  const whatsappNumber = '254710647147';
  const offerMessage = encodeURIComponent('Hi! I\'d like to know more about your special offers.');

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-pink-600 via-rose-500 to-pink-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-white/10 to-transparent"></div>
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block bg-white/20 backdrop-blur-md rounded-full px-6 py-2 mb-6">
            <div className="flex items-center gap-2 text-white">
              <Tag className="w-5 h-5" />
              <span className="text-sm font-medium tracking-widest uppercase">Limited Time Offer</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-light text-white mb-6">
            Black November Special
          </h2>
          <p className="text-white/90 text-xl max-w-2xl mx-auto">
            Celebrate beauty with exclusive discounts this November
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
            <div className="inline-block bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-bold px-4 py-1 rounded-full mb-4">
              20% OFF
            </div>
            <h3 className="text-2xl font-medium text-gray-800 mb-3">New Client Special</h3>
            <p className="text-gray-600 mb-4">
              First-time visitors get 20% off any service. Welcome to the RIA Beauty family!
            </p>
            <p className="text-sm text-pink-600 font-medium">Valid through November 2025</p>
          </div>

          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
            <div className="inline-block bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-bold px-4 py-1 rounded-full mb-4">
              COMBO DEAL
            </div>
            <h3 className="text-2xl font-medium text-gray-800 mb-3">Pamper Package</h3>
            <p className="text-gray-600 mb-4">
              Book any 2 services together and save 15%. Perfect for a complete glow-up day!
            </p>
            <p className="text-sm text-pink-600 font-medium">Available Every Day</p>
          </div>
        </div>

        <div className="text-center">
          <a
            href={`https://wa.me/${whatsappNumber}?text=${offerMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-pink-600 rounded-full font-medium text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
          >
            <MessageCircle className="w-6 h-6" />
            Claim Your Offer Now
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <p className="text-white/80 text-sm mt-6">
            Contact us on WhatsApp to book and mention this offer
          </p>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
