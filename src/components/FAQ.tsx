import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What types of industrial equipment do you supply?',
    answer: 'We supply a wide range of industrial equipment including electric fans, HVAC systems, vacuum cleaners, metal valves, ultrasonic cleaners, and more. All our products are ISO certified and meet international quality standards.'
  },
  {
    question: 'Do you offer nationwide delivery?',
    answer: 'Yes, we provide nationwide delivery services across all major cities and towns. We also offer international shipping to over 45 countries. Delivery times vary based on location and product availability.'
  },
  {
    question: 'What is your warranty policy?',
    answer: 'All our products come with a comprehensive warranty ranging from 1 to 5 years depending on the product category. We also offer extended warranty options and maintenance contracts for industrial clients.'
  },
  {
    question: 'Can I get custom specifications for bulk orders?',
    answer: 'Absolutely! We specialize in customized solutions for bulk orders. Our engineering team can work with you to modify product specifications to meet your specific industrial requirements.'
  },
  {
    question: 'How can I request a quote?',
    answer: 'You can request a quote by clicking the "Contact Supplier" button, filling out our contact form, or calling our customer service team directly. We typically respond to quote requests within 24 hours.'
  },
  {
    question: 'Do you provide installation and maintenance services?',
    answer: 'Yes, we offer professional installation services and ongoing maintenance contracts. Our certified technicians ensure proper installation and provide regular maintenance to maximize equipment lifespan.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Find answers to common questions about our products and services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-48' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 text-gray-600 dark:text-gray-400">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
