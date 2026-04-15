import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function Products() {
  const { t, i18n } = useTranslation();
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { key: 'all', label: t('products.categories.all') },
    { key: 'tape', label: t('products.categories.tape') },
    { key: 'mesh', label: t('products.categories.mesh') },
    { key: 'corner', label: t('products.categories.corner') },
    { key: 'patch', label: t('products.categories.patch') }
  ];

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <main className="py-12 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('products.title')}</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {t('products.subtitle')}
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setActiveCategory(category.key)}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                activeCategory === category.key
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} lang={i18n.language} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">
              {i18n.language === 'zh' ? '暂无该分类产品' : 'No products in this category'}
            </p>
          </div>
        )}

        {/* Inquiry Section */}
        <div className="mt-16 bg-blue-700 rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">{t('products.inquiry')}</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            {i18n.language === 'zh'
              ? '对产品感兴趣？请联系我们获取详细报价和规格信息。'
              : 'Interested in our products? Contact us for detailed quotes and specifications.'}
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
          >
            {i18n.language === 'zh' ? '立即咨询' : 'Contact Us Now'}
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </main>
  );
}
