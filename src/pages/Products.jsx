import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import { productSeries, productModels } from '../data/neware';
import SEO from '../components/seo/SEO';

function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    targets.forEach((t, i) => { t.style.transitionDelay = `${i * 0.05}s`; obs.observe(t); });
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function Products() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';
  const containerRef = useScrollReveal();
  const [activeSeries, setActiveSeries] = useState('all');

  const filteredModels = activeSeries === 'all'
    ? productModels
    : productModels.filter(m => m.series === activeSeries);

  const activeProduct = activeSeries !== 'all'
    ? productSeries.find(s => s.id === activeSeries)
    : null;

  return (
    <>
      <SEO
        title="Battery Testers — Product Catalog"
        description="Neware battery testing equipment catalog: BTS4000, BTS9000, IGBT, BTS8000, CE6000 series. 500+ models, 150+ countries. Precision from 0.02% accuracy, current ranges from 1mA to 3000A."
        canonical="https://newarebattery.com/products"
      />
      <main ref={containerRef} className="flex-1" style={{ background: '#060D1F' }}>
        {/* Hero */}
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(145deg, #0B1629 0%, #060D1F 100%)' }}>
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          <div className="container relative z-10 text-center">
            <Badge variant="cyan" className="mb-4 font-semibold">{isZh ? '产品中心' : 'Product Catalog'}</Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('products.title')}</h1>
            <p className="text-base max-w-2xl mx-auto" style={{ color: '#8B9CC4' }}>{t('products.subtitle')}</p>
          </div>
        </section>

        {/* Series tabs */}
        <section className="py-12" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
              <button
                onClick={() => setActiveSeries('all')}
                className={`text-left p-3 rounded-xl transition-all duration-200 ${activeSeries === 'all' ? 'bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.4)]' : 'bg-[#0B1629] border border-[#1E2D4A] hover:border-[rgba(0,212,255,0.3)]'}`}
              >
                <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: activeSeries === 'all' ? '#00D4FF' : '#6B7AA1' }}>All</div>
                <div className="text-sm font-semibold text-white">{isZh ? '全部系列' : 'All Series'}</div>
              </button>
              {productSeries.map((s) => {
                const isActive = activeSeries === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActiveSeries(s.id)}
                    className={`text-left p-3 rounded-xl transition-all duration-200 ${isActive ? 'border' : 'bg-[#0B1629] border border-[#1E2D4A] hover:border-[rgba(0,212,255,0.3)]'}`}
                    style={isActive ? { background: `${s.color}12`, borderColor: `${s.color}50` } : {}}
                  >
                    <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: isActive ? s.color : '#6B7AA1' }}>{s.label}</div>
                    <div className="text-sm font-semibold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{s.name}</div>
                    <div className="text-xs" style={{ color: '#6B7AA1' }}>{isZh ? s.taglineZh : s.tagline}</div>
                  </button>
                );
              })}
            </div>

            {/* Series description */}
            {activeProduct && (
              <div className="mb-8 p-6 rounded-2xl reveal" style={{ background: '#0B1629', border: '1px solid #1E2D4A' }}>
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex-1">
                    <Badge className="mb-3" style={{ background: `${activeProduct.color}15`, color: activeProduct.color, border: `1px solid ${activeProduct.color}30` }}>{activeProduct.label}</Badge>
                    <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{activeProduct.name} Series</h2>
                    <p className="text-base leading-relaxed mb-4" style={{ color: '#C8D0E8' }}>{isZh ? activeProduct.descriptionZh : activeProduct.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {(isZh ? activeProduct.featuresZh : activeProduct.features).slice(0, 4).map((f, i) => (
                        <span key={i} className="text-xs px-2.5 py-1 rounded-full" style={{ background: `${activeProduct.color}10`, color: activeProduct.color, border: `1px solid ${activeProduct.color}20` }}>{f}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 md:flex-col md:gap-2">
                    <Button variant="primary" size="sm" asChild><Link to={`/products/${activeProduct.id}`}>{isZh ? '查看详情' : 'View Details'}</Link></Button>
                    <Button variant="ghost-cyan" size="sm" asChild><Link to="/contact">{isZh ? '申请报价' : 'Request Quote'}</Link></Button>
                  </div>
                </div>
              </div>
            )}

            {/* Models table */}
            <div className="reveal rounded-2xl overflow-hidden" style={{ border: '1px solid #1E2D4A', background: '#0B1629' }}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: 'rgba(30,45,74,0.4)', borderBottom: '1px solid #1E2D4A' }}>
                      <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7AA1' }}>{isZh ? '型号' : 'Model'}</th>
                      <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7AA1' }}>{isZh ? '电压' : 'Voltage'}</th>
                      <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7AA1' }}>{isZh ? '电流范围' : 'Current Range'}</th>
                      <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7AA1' }}>{isZh ? '通道数' : 'Channels'}</th>
                      <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7AA1' }}>{isZh ? '精度' : 'Accuracy'}</th>
                      <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7AA1' }}>{isZh ? '数据频率' : 'Data Freq'}</th>
                      <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7AA1' }}>{isZh ? '操作' : 'Action'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredModels.map((model) => {
                      const seriesColor = (productSeries.find(s => s.id === model.series))?.color || '#00D4FF';
                      return (
                        <tr key={model.model} className="border-b border-[#1E2D4A] last:border-0 hover:bg-[rgba(0,212,255,0.03)] transition-colors">
                          <td className="px-5 py-3.5"><span className="font-semibold text-white font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{model.model}</span></td>
                          <td className="px-5 py-3.5 text-white font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{model.voltage}</td>
                          <td className="px-5 py-3.5 text-white font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{model.currentMin} - {model.currentMax}</td>
                          <td className="px-5 py-3.5 text-white">{model.channels}</td>
                          <td className="px-5 py-3.5"><span className="text-xs px-2.5 py-1 rounded-full font-semibold" style={{ background: `${seriesColor}15`, color: seriesColor }}>{model.accuracy}</span></td>
                          <td className="px-5 py-3.5 text-white font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{model.dataFreq}</td>
                          <td className="px-5 py-3.5">
                            <Button variant="ghost-cyan" size="sm" asChild className="text-xs gap-1">
                              <Link to={`/products/${model.series}`}>{isZh ? '详情' : 'Details'}</Link>
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12" style={{ background: '#0B1629', borderTop: '1px solid #1E2D4A' }}>
          <div className="container text-center">
            <p className="text-base mb-4" style={{ color: '#8B9CC4' }}>
              {isZh ? '找不到合适型号？我们的工程师帮您选型。' : "Can't find the right model? Our engineers will help you configure it."}
            </p>
            <Button variant="primary" size="lg" asChild className="gap-2 font-bold">
              <Link to="/contact">{isZh ? '与工程师对话' : 'Talk to an Engineer'} <ArrowRight className="w-5 h-5" /></Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
