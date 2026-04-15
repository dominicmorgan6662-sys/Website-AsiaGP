import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { newsItems, companyInfo } from '../data/products';

export default function News() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';

  return (
    <main className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('news.title')}</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {t('news.subtitle')}
          </p>
        </div>

        {/* News List */}
        <div className="max-w-4xl mx-auto space-y-8">
          {newsItems.map((news) => (
            <article key={news.id} className="bg-white rounded-2xl shadow-md overflow-hidden">
              {/* News Image */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <span className="px-4 py-1 bg-white/20 rounded-full text-sm font-medium">
                    {news.fair}
                  </span>
                  <span className="text-blue-200">{news.date}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold mb-2">{news.title}</h2>
              </div>

              {/* News Content */}
              <div className="p-8">
                <div className="prose max-w-none">
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {news.content}
                  </p>
                </div>

                {/* Fair Info Card */}
                <div className="bg-amber-50 rounded-xl p-6 mt-6">
                  <h3 className="font-semibold text-lg mb-4 text-amber-800">
                    {isZh ? '展会信息' : 'Exhibition Information'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">{t('news.booth')}</div>
                        <div className="font-semibold text-amber-800">{news.boothNo}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">WhatsApp</div>
                        <div className="font-semibold">{companyInfo.whatsapp}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-wrap gap-4 mt-8">
                  <Link
                    to="/contact"
                    className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {isZh ? '预约洽谈' : 'Schedule a Meeting'}
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <a
                    href={`mailto:${companyInfo.email}?subject=${isZh ? '广交会咨询' : 'Canton Fair Inquiry'}`}
                    className="inline-flex items-center px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    {isZh ? '邮件咨询' : 'Email Inquiry'}
                  </a>
                </div>
              </div>
            </article>
          ))}

          {/* Empty State */}
          {newsItems.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              {isZh ? '暂无新闻动态' : 'No news available'}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
