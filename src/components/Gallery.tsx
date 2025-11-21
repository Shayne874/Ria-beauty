import { Sparkles } from 'lucide-react';

const Gallery = () => {
  const galleryItems = [
    { title: 'Smooth Waxing Results', category: 'Waxing', gradient: 'from-pink-300 to-rose-300' },
    { title: 'Gel Nail Art', category: 'Nails', gradient: 'from-rose-300 to-pink-400' },
    { title: 'Glowing Skin', category: 'Facials', gradient: 'from-pink-200 to-rose-200' },
    { title: 'Acrylic Extensions', category: 'Nails', gradient: 'from-rose-200 to-pink-300' },
    { title: 'Before & After Facial', category: 'Facials', gradient: 'from-pink-400 to-rose-400' },
    { title: 'Perfect Brazilian Wax', category: 'Waxing', gradient: 'from-rose-400 to-pink-300' }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-pink-50/30 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-pink-600 mb-4">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-light tracking-widest uppercase">Gallery</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">
            Our <span className="text-pink-600">Work</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            See the beautiful transformations and stunning results we create
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`}></div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-medium mb-2 w-fit">
                  {item.category}
                </span>
                <h3 className="text-white font-medium text-lg">{item.title}</h3>
              </div>

              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors"></div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">Follow us on social media for more stunning results</p>
          <div className="flex justify-center gap-4">
            <a
              href="#"
              className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center text-white hover:scale-110 transition-transform"
            >
              <span className="text-sm font-bold">IG</span>
            </a>
            <a
              href="#"
              className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center text-white hover:scale-110 transition-transform"
            >
              <span className="text-sm font-bold">FB</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
