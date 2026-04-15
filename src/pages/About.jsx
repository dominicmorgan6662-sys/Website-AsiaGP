import { useTranslation } from 'react-i18next';
import { companyInfo } from '../data/products';

export default function About() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';

  return (
    <main className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('about.title')}</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {isZh ? '专业建筑材料制造商，21年行业经验' : 'Professional Building Materials Manufacturer with 21 Years of Experience'}
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-16 rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=1200&h=400&fit=crop"
            alt="Factory"
            className="w-full h-64 md:h-80 object-cover"
          />
        </div>

        {/* Company Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">{isZh ? '公司简介' : 'Company Profile'}</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{t('about.intro')}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-blue-800">{companyInfo.established}</div>
                <div className="text-sm text-gray-600">{isZh ? '成立年份' : 'Established'}</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-green-800">21+</div>
                <div className="text-sm text-gray-600">{isZh ? '年经验' : 'Years Exp.'}</div>
              </div>
              <div className="bg-amber-50 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-amber-800">30+</div>
                <div className="text-sm text-gray-600">{isZh ? '出口国家' : 'Countries'}</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-purple-800">80%</div>
                <div className="text-sm text-gray-600">{isZh ? '出口比例' : 'Export'}</div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-6">
            <h2 className="text-2xl font-bold mb-4">{t('about.mission')}</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{t('about.missionText')}</p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{isZh ? '玻璃纤维自粘胶带' : 'Fiberglass Self-Adhesive Tape'}</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{isZh ? '耐碱玻璃纤维网格布' : 'Alkali-Resistant Fiberglass Mesh'}</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{isZh ? '金属角条' : 'Metal Corner Tape'}</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{isZh ? '纸带' : 'Paper Tape'}</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{isZh ? '壁贴' : 'Wall Patch'}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Quality Assurance */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">{t('about.quality.title')}</h2>
              <p className="text-blue-100 leading-relaxed">{t('about.quality.text')}</p>
              <div className="flex items-center gap-4 mt-6">
                <div className="bg-white/20 rounded-lg px-4 py-2">
                  <div className="text-2xl font-bold">ISO</div>
                  <div className="text-sm">9001</div>
                </div>
                <div className="bg-white/20 rounded-lg px-4 py-2">
                  <div className="text-2xl font-bold">10+</div>
                  <div className="text-sm">{isZh ? '年认证' : 'Years Certified'}</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <div className="font-semibold">{isZh ? '严格品控' : 'Strict QC'}</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
                <div className="font-semibold">{isZh ? '产品检测' : 'Product Testing'}</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                <div className="font-semibold">{isZh ? '原料检验' : 'Raw Material Check'}</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4 text-center">
                <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="font-semibold">{isZh ? '质量认证' : 'Quality Certified'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Market */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&h=400&fit=crop"
              alt="Global Market"
              className="rounded-xl shadow-lg"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">{t('about.market.title')}</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{t('about.market.text')}</p>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-semibold mb-4">{isZh ? '我们的优势' : 'Our Advantages'}</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm flex-shrink-0">1</span>
                  <span className="text-gray-600">{isZh ? '优越的地理位置，靠近上海港' : 'Prime location, close to Shanghai Port'}</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm flex-shrink-0">2</span>
                  <span className="text-gray-600">{isZh ? '21年专业生产经验' : '21 years of professional production experience'}</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm flex-shrink-0">3</span>
                  <span className="text-gray-600">{isZh ? 'ISO 9001质量管理体系认证' : 'ISO 9001 quality management system certified'}</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm flex-shrink-0">4</span>
                  <span className="text-gray-600">{isZh ? '有竞争力的价格' : 'Competitive pricing'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Commitment */}
        <div className="bg-amber-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">{t('about.commitment')}</h2>
          <p className="text-gray-700 text-lg leading-relaxed text-center max-w-3xl mx-auto">
            {t('about.commitmentText')}
          </p>
        </div>
      </div>
    </main>
  );
}
