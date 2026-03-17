import { useState, useEffect } from 'react';
import { Filter, ZoomIn, X } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Mixed Flow Fan',
    category: 'Electric Fans',
    description: 'High-efficiency mixed flow ventilation fan for industrial applications',
    image: 'https://images.pexels.com/photos/1036936/pexels-photo-1036936.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 2,
    name: 'Rectangular Inline Fan',
    category: 'Electric Fans',
    description: 'Powerful inline fan with rectangular duct connection',
    image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 3,
    name: 'Circular Inline Fan',
    category: 'Electric Fans',
    description: 'Compact circular inline fan for efficient air circulation',
    image: 'https://images.pexels.com/photos/257700/pexels-photo-257700.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 4,
    name: 'Kitchen Exhaust Fan',
    category: 'Electric Fans',
    description: 'Commercial-grade exhaust fan for kitchen ventilation',
    image: 'https://images.pexels.com/photos/1109543/pexels-photo-1109543.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 5,
    name: 'Propeller Fan',
    category: 'Propeller Fans',
    description: 'Heavy-duty propeller fan for large-scale air movement',
    image: 'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 6,
    name: 'Industrial Propeller Fan',
    category: 'Propeller Fans',
    description: 'High-capacity industrial propeller fan system',
    image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 7,
    name: 'Fan Coil Unit',
    category: 'Fan Coil Unit',
    description: 'Energy-efficient fan coil unit for HVAC systems',
    image: 'https://images.pexels.com/photos/221012/pexels-photo-221012.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 8,
    name: 'Vertical Fan Coil',
    category: 'Fan Coil Unit',
    description: 'Vertical mount fan coil unit with smart controls',
    image: 'https://images.pexels.com/photos/159391/television-tv-set-indoor-livingroom-159391.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 9,
    name: 'Cassette Air Conditioner',
    category: 'Cassette Air Conditioner',
    description: 'Ceiling-mounted cassette AC unit for commercial spaces',
    image: 'https://images.pexels.com/photos/6782567/pexels-photo-6782567.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 10,
    name: '4-Way Cassette AC',
    category: 'Cassette Air Conditioner',
    description: 'Premium 4-way airflow cassette air conditioner',
    image: 'https://images.pexels.com/photos/2098427/pexels-photo-2098427.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 11,
    name: 'Wet Dry Vacuum Cleaner',
    category: 'Wet Dry Vacuum Cleaner',
    description: 'Industrial wet and dry vacuum cleaner with HEPA filter',
    image: 'https://images.pexels.com/photos/4239031/pexels-photo-4239031.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 12,
    name: 'Industrial Vacuum',
    category: 'Wet Dry Vacuum Cleaner',
    description: 'Heavy-duty industrial vacuum cleaning system',
    image: 'https://images.pexels.com/photos/4239146/pexels-photo-4239146.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 13,
    name: 'Ball Valve',
    category: 'Metal Valves',
    description: 'Stainless steel ball valve for industrial piping',
    image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 14,
    name: 'Butterfly Valve',
    category: 'Metal Valves',
    description: 'Precision butterfly valve with pneumatic actuator',
    image: 'https://images.pexels.com/photos/415687/pexels-photo-415687.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 15,
    name: 'Gate Valve',
    category: 'Metal Valves',
    description: 'Heavy-duty gate valve for high-pressure applications',
    image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 16,
    name: 'Ultrasonic Cleaner',
    category: 'Ultrasonic Cleaner',
    description: 'Digital ultrasonic cleaning machine for precision parts',
    image: 'https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 17,
    name: 'Industrial Ultrasonic Bath',
    category: 'Ultrasonic Cleaner',
    description: 'Large capacity ultrasonic cleaning bath',
    image: 'https://images.pexels.com/photos/3826435/pexels-photo-3826435.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

const categories = [
  'All',
  'Electric Fans',
  'Fan Coil Unit',
  'Cassette Air Conditioner',
  'Wet Dry Vacuum Cleaner',
  'Metal Valves',
  'Ultrasonic Cleaner',
  'Propeller Fans'
];

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('products');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter((product) => product.category === selectedCategory)
      );
    }
  }, [selectedCategory]);

  return (
    <section id="products" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Our Product Range
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore our comprehensive collection of industrial equipment
          </p>
        </div>

        <div className="mb-8 flex items-center justify-center flex-wrap gap-3">
          <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className={`group bg-white dark:bg-gray-700 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 ${
                isVisible
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    <ZoomIn className="w-4 h-4" />
                    <span>Quick View</span>
                  </button>
                </div>
                <div className="absolute top-2 right-2 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                  NEW
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold mb-2 uppercase">
                  {product.category}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {product.description}
                </p>
                <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-2 rounded-lg font-medium transition-all duration-300 hover:shadow-lg">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {selectedProduct && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="relative">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-96 object-cover rounded-t-2xl"
                />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 bg-white dark:bg-gray-700 rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                >
                  <X className="w-6 h-6 text-gray-900 dark:text-white" />
                </button>
              </div>
              <div className="p-8">
                <div className="text-sm text-blue-600 dark:text-blue-400 font-semibold mb-2 uppercase">
                  {selectedProduct.category}
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {selectedProduct.name}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {selectedProduct.description}
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 dark:text-gray-400">Category</div>
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {selectedProduct.category}
                    </div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 dark:text-gray-400">Availability</div>
                    <div className="font-semibold text-green-600">In Stock</div>
                  </div>
                </div>
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:shadow-xl">
                  Request Quote
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
