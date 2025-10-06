import { useApp } from '../context/useApp';
import Banner from './Banner';
import ProductCard from './ProductCard';

export default function Home() {
  const { categories, selectedCategory, setSelectedCategory, filteredProducts } = useApp();

  return (
    <div className="max-w-7xl mx-auto p-4">
      <Banner />

      <div className="flex gap-4 mb-6 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat.id 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-2xl text-gray-600">No products found</p>
          <p className="text-gray-500 mt-2">Try adjusting your search or filter</p>
        </div>
      )}
    </div>
  );
}