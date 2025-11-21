import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Sarah M.',
      service: 'Waxing',
      text: 'The most comfortable waxing experience I\'ve ever had! The room is spotless and she makes you feel so at ease. Will definitely be back!',
      rating: 5
    },
    {
      name: 'Grace K.',
      service: 'Nails',
      text: 'My gel nails lasted 3 weeks without chipping! Beautiful work and such a relaxing atmosphere. Highly recommend!',
      rating: 5
    },
    {
      name: 'Linda W.',
      service: 'Facials',
      text: 'My skin has never looked better! The glow facial left me radiant for days. Professional, gentle, and worth every shilling.',
      rating: 5
    },
    {
      name: 'Jane N.',
      service: 'Massage',
      text: 'The aromatherapy massage was pure bliss. She really knows how to work out tension. Left feeling completely rejuvenated!',
      rating: 5
    },
    {
      name: 'Mary T.',
      service: 'Waxing',
      text: 'Pain-free Brazilian wax! I was nervous but she made it so comfortable. Clean space, professional service. 10/10!',
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-pink-600 mb-4">
            <Star className="w-5 h-5" />
            <span className="text-sm font-light tracking-widest uppercase">Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">
            What Our Clients <span className="text-pink-600">Say</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Real experiences from real clients who trust RIA Beauty
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white rounded-3xl p-10 shadow-lg relative">
                    <Quote className="absolute top-8 left-8 w-12 h-12 text-pink-200" />

                    <div className="relative z-10">
                      <div className="flex gap-1 mb-6 justify-center">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-pink-400 text-pink-400" />
                        ))}
                      </div>

                      <p className="text-lg text-gray-700 mb-8 leading-relaxed text-center italic">
                        "{testimonial.text}"
                      </p>

                      <div className="text-center">
                        <p className="font-medium text-gray-800">{testimonial.name}</p>
                        <p className="text-sm text-pink-600">{testimonial.service} Client</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? 'bg-pink-500 w-8'
                    : 'bg-pink-200 hover:bg-pink-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
