import { Shield, Heart, Clock, Star, Sparkles, Home } from 'lucide-react';

const WhyChoose = () => {
  const reasons = [
    {
      icon: Shield,
      title: 'Hygienic & Safe',
      description: 'Sterilized tools, fresh linens, and strict sanitation protocols for every client'
    },
    {
      icon: Heart,
      title: 'Soft-Touch Technique',
      description: 'Gentle, caring approach that minimizes discomfort and maximizes results'
    },
    {
      icon: Clock,
      title: 'Flexible Hours',
      description: 'Book appointments that fit your schedule, including evenings and weekends'
    },
    {
      icon: Star,
      title: 'Experienced Technician',
      description: 'Certified professional with years of experience in beauty treatments'
    },
    {
      icon: Sparkles,
      title: 'Premium Products',
      description: 'High-quality, affordable products that deliver exceptional results'
    },
    {
      icon: Home,
      title: 'Private Environment',
      description: 'Intimate, relaxing home studio designed for your comfort and privacy'
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-pink-50/50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-pink-600 mb-4">
            <Star className="w-5 h-5" />
            <span className="text-sm font-light tracking-widest uppercase">Why Choose Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">
            The <span className="text-pink-600">RIA Beauty</span> Difference
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Experience beauty treatments that combine professional expertise with personal care
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-pink-100/50 hover:border-pink-200"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-pink-600" />
                </div>
                <h3 className="text-xl font-medium text-gray-800 mb-3">{reason.title}</h3>
                <p className="text-gray-600 leading-relaxed">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
