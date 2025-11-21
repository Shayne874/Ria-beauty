import { HelpCircle, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Does waxing hurt?',
      answer: 'While waxing involves some discomfort, we use a gentle soft-touch technique and high-quality wax to minimize pain. Most clients find it much more comfortable than expected. First-timers are always guided through the process with care.'
    },
    {
      question: 'How should I prepare for a waxing appointment?',
      answer: 'Let your hair grow to at least 1/4 inch (about 2 weeks of growth). Avoid lotions on the day of your appointment, exfoliate gently 24 hours before, and wear comfortable, loose clothing. We provide pre-wax steaming for added comfort.'
    },
    {
      question: 'What aftercare is needed for waxing?',
      answer: 'Avoid hot showers, tight clothing, and sun exposure for 24 hours. Apply a soothing lotion or aloe vera. Exfoliate gently after 48 hours to prevent ingrown hairs. We provide detailed aftercare instructions after your service.'
    },
    {
      question: 'How long do gel nails last?',
      answer: 'Gel nails typically last 2-3 weeks without chipping when properly applied and cared for. We use premium gel products that ensure long-lasting, beautiful results. Pedicures can last up to 4 weeks.'
    },
    {
      question: 'What should I avoid before a facial?',
      answer: 'Avoid harsh exfoliants, retinoids, or new products 2-3 days before your facial. Don\'t wax or have other aggressive treatments on the same day. Arrive with a clean face (we\'ll cleanse again) and inform us of any skin sensitivities.'
    },
    {
      question: 'How often should I get facial treatments?',
      answer: 'For optimal results, we recommend monthly facials. This allows your skin to complete its natural renewal cycle. However, frequency can vary based on your skin type and concerns. We\'ll create a personalized plan for you.'
    },
    {
      question: 'Do you serve male clients?',
      answer: 'Yes! We offer manzilian waxing and all our services are available to clients of all genders. Your comfort and privacy are our top priorities.'
    },
    {
      question: 'What are your hygiene standards?',
      answer: 'We maintain the highest hygiene standards. All tools are sterilized, we use fresh linens for every client, disposable supplies where appropriate, and follow strict sanitation protocols. Your safety is non-negotiable.'
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-pink-50/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-pink-600 mb-4">
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm font-light tracking-widest uppercase">FAQ</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-6">
            Your <span className="text-pink-600">Questions</span> Answered
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about our services and treatments
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-pink-100/50 overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-pink-50/50 transition-colors"
              >
                <span className="font-medium text-gray-800 pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-pink-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <a
            href={`https://wa.me/254710647147?text=${encodeURIComponent('Hi! I have a question about RIA Beauty services.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 font-medium"
          >
            Contact us on WhatsApp
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
