import { MapPin, Phone, MessageCircle } from 'lucide-react';

const Location = () => {
  const phoneNumber = '0710647147';
  const whatsappNumber = '254710647147';
  const locationMessage = encodeURIComponent('Hi! I need directions to RIA Beauty in Ruiru Kihunguro.');

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-pink-600 mb-4">
            <MapPin className="w-5 h-5" />
            <span className="text-sm font-light tracking-widest uppercase">Location</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">
            Visit <span className="text-pink-600">Our Studio</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Easy to find, private and welcoming
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-pink-50 to-white rounded-3xl p-8 shadow-lg border border-pink-100">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-gray-800 mb-2">Address</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Ruiru Kihunguro<br />
                    Near Rainbow Resort<br />
                    Behind Baraka Apartments
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-gray-800 mb-2">Contact</h3>
                  <p className="text-gray-600">
                    <a href={`tel:${phoneNumber}`} className="hover:text-pink-600 transition-colors">
                      {phoneNumber}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${locationMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-6 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-2xl font-medium hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <MessageCircle className="w-5 h-5" />
                Get Directions
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a
                href={`tel:${phoneNumber}`}
                className="flex-1 px-6 py-4 bg-white text-pink-600 rounded-2xl font-medium border-2 border-pink-200 hover:border-pink-400 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <div className="w-full h-full bg-gradient-to-br from-pink-200 via-rose-200 to-pink-300 flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="w-16 h-16 text-white mx-auto mb-4" />
                  <p className="text-white text-lg font-medium">Ruiru Kihunguro</p>
                  <p className="text-white/90 text-sm mt-2">Near Rainbow Resort</p>
                  <p className="text-white/80 text-xs mt-4">Contact us for exact directions</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-pink-200 rounded-full blur-2xl opacity-60"></div>
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-rose-200 rounded-full blur-2xl opacity-60"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
