import { Sparkles } from 'lucide-react';

const About = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-pink-50/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-pink-600 mb-4">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-light tracking-widest uppercase">About Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">
            Welcome to <span className="text-pink-600">RIA Beauty</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-600 leading-relaxed">
              Step into your private sanctuary of beauty and wellness. RIA Beauty is a warm,
              home-based beauty studio in Ruiru Kihunguro where every treatment is performed
              with gentle care, attention to detail, and the highest hygiene standards.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Whether you're here for smooth waxing, stunning nails, a rejuvenating facial,
              or a relaxing massage, you'll experience personalized service in a calm,
              private environment designed just for you.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-200 to-rose-200 border-2 border-white"
                  />
                ))}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">200+ Happy Clients</p>
                <p className="text-xs text-gray-500">Trusted by women across Ruiru</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Waxing Room', gradient: 'from-pink-300 to-rose-300' },
              { label: 'Nail Station', gradient: 'from-rose-300 to-pink-300' },
              { label: 'Massage Setup', gradient: 'from-pink-200 to-rose-200' },
              { label: 'Facial Suite', gradient: 'from-rose-200 to-pink-200' },
            ].map((item, index) => (
              <div
                key={index}
                className="relative aspect-square rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-90`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-white font-medium text-center px-4">{item.label}</p>
                </div>
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
