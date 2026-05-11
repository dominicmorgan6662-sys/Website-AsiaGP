import { useRef, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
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
    targets.forEach((t, i) => { t.style.transitionDelay = `${Math.min(i * 0.06, 0.3)}s`; obs.observe(t); });
    return () => obs.disconnect();
  }, []);
  return ref;
}

const specLabels = {
  accuracy: { en: 'Accuracy', zh: '精度' },
  voltage: { en: 'Voltage', zh: '电压' },
  current: { en: 'Current', zh: '电流' },
  channels: { en: 'Channels', zh: '通道数' },
  dataFrequency: { en: 'Data Frequency', zh: '数据频率' },
  ranges: { en: 'Output Ranges', zh: '输出量程' },
};

export default function ProductDetail() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';
  const containerRef = useScrollReveal();

  const product = productSeries.find(p => p.id === id) || productSeries[0];
  const models = productModels.filter(m => m.series === id);
  const relatedProducts = productSeries.filter(p => p.id !== id).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${product.name} Battery Tester`,
    description: product.description,
    brand: { '@type': 'Brand', name: 'Neware' },
    manufacturer: { '@type': 'Organization', name: 'Neware Technology Limited' },
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      url: `https://newarebattery.com/products/${product.id}`,
    },
  };

  return (
    <>
      <SEO
        title={`${product.name} Battery Tester — ${isZh ? product.taglineZh : product.tagline}`}
        description={product.description}
        canonical={`https://newarebattery.com/products/${product.id}`}
        jsonLd={jsonLd}
      />
      <main ref={containerRef} className="flex-1" style={{ background: '#060D1F' }}>
        {/* Hero */}
        <section className="relative overflow-hidden py-20" style={{ background: `linear-gradient(145deg, ${product.color}06 0%, #060D1F 60%)` }}>
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 30% 50%, ${product.color}08, transparent 60%)` }} />
          <div className="container relative z-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-6 text-sm" style={{ color: '#6B7AA1' }}>
              <Link to="/" className="hover:text-[#00D4FF] transition-colors">{isZh ? '首页' : 'Home'}</Link>
              <span>/</span>
              <Link to="/products" className="hover:text-[#00D4FF] transition-colors">{isZh ? '产品中心' : 'Products'}</Link>
              <span>/</span>
              <span style={{ color: product.color }}>{product.name}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7">
                <Badge className="mb-4 font-bold" style={{ background: `${product.labelColor || product.color}15`, color: product.labelColor || product.color, border: `1px solid ${product.labelColor || product.color}30` }}>{product.label}</Badge>
                <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{product.name}</h1>
                <p className="text-xl font-semibold mb-4" style={{ color: product.color }}>{isZh ? product.taglineZh : product.tagline}</p>
                <p className="text-base leading-relaxed max-w-xl mb-8" style={{ color: '#C8D0E8' }}>{isZh ? (product.descriptionZh || product.description) : product.description}</p>
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary" size="lg" className="gap-2 font-bold" asChild><Link to="/contact">{isZh ? '申请报价' : 'Request Quote'}</Link></Button>
                  <Button variant="ghost-cyan" size="lg" className="gap-2" asChild><Link to="/products">{isZh ? '返回产品列表' : 'Back to Products'}</Link></Button>
                </div>
              </div>

              {/* Specs card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl p-6" style={{ background: 'rgba(11,22,41,0.8)', backdropFilter: 'blur(16px)', border: `1px solid ${product.color}30`, boxShadow: `0 0 40px ${product.color}10` }}>
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: '#6B7AA1' }}>{isZh ? '核心规格' : 'Key Specifications'}</h3>
                  <div className="space-y-3">
                    {Object.entries(product.specs).map(([key, val]) => (
                      <div key={key} className="flex justify-between items-center py-2.5 border-b border-[#1E2D4A] last:border-0">
                        <span className="text-sm" style={{ color: '#6B7AA1' }}>{specLabels[key] ? (isZh ? specLabels[key].zh : specLabels[key].en) : key}</span>
                        <span className="text-sm font-bold text-white font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="reveal mb-8">
              <Badge variant="default" className="mb-4 font-semibold">{isZh ? '产品特点' : 'Features'}</Badge>
              <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? '核心优势' : 'Core Advantages'}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(isZh ? product.featuresZh : product.features).map((feat, i) => (
                <div key={i} className="reveal flex items-start gap-3 p-4 rounded-xl" style={{ background: '#0B1629', border: '1px solid #1E2D4A', transitionDelay: `${i * 0.05}s` }}>
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: product.color || '#00D4FF' }} />
                  <span className="text-sm leading-relaxed" style={{ color: '#C8D0E8' }}>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Models table */}
        {models.length > 0 && (
          <section className="py-16" style={{ background: '#0B1629', borderTop: '1px solid #1E2D4A' }}>
            <div className="container">
              <div className="reveal mb-8">
                <Badge variant="outline" className="mb-4 font-semibold border-[rgba(0,212,255,0.3)] text-[#00D4FF]">{isZh ? '可选型号' : 'Available Models'}</Badge>
                <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{product.name} {isZh ? '型号列表' : 'Model List'}</h2>
              </div>
              <div className="reveal rounded-2xl overflow-hidden" style={{ border: '1px solid #1E2D4A', background: '#060D1F' }}>
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: 'rgba(30,45,74,0.4)' }}>
                      {[isZh ? '型号' : 'Model', isZh ? '电压' : 'Voltage', isZh ? '电流范围' : 'Current Range', isZh ? '通道' : 'Channels', isZh ? '精度' : 'Accuracy', isZh ? '频率' : 'Frequency'].map(h => (
                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider" style={{ color: '#6B7AA1' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {models.map((m) => (
                      <tr key={m.model} className="border-b border-[#1E2D4A] last:border-0 hover:bg-[rgba(0,212,255,0.03)]">
                        <td className="px-5 py-3.5 font-semibold text-white font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{m.model}</td>
                        <td className="px-5 py-3.5 text-white font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{m.voltage}</td>
                        <td className="px-5 py-3.5 text-white font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{m.currentMin} - {m.currentMax}</td>
                        <td className="px-5 py-3.5 text-white">{m.channels}</td>
                        <td className="px-5 py-3.5"><span className="text-xs px-2.5 py-1 rounded-full font-semibold" style={{ background: `${product.color}15`, color: product.color }}>{m.accuracy}</span></td>
                        <td className="px-5 py-3.5 text-white font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{m.dataFreq}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Related */}
        <section className="py-16" style={{ background: '#060D1F', borderTop: '1px solid #1E2D4A' }}>
          <div className="container">
            <div className="reveal flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? '其他产品系列' : 'Other Product Series'}</h2>
              <Button variant="ghost-cyan" size="sm" asChild className="gap-1"><Link to="/products">{isZh ? '查看全部' : 'View All'} <ArrowRight className="w-4 h-4" /></Link></Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((rp, i) => (
                <Link key={rp.id} to={`/products/${rp.id}`} className="reveal group block rounded-2xl p-6 transition-all duration-300" style={{ background: '#0B1629', border: '1px solid #1E2D4A', transitionDelay: `${i * 0.07}s` }}>
                  <Badge className="mb-3 font-bold text-xs" style={{ background: `${rp.color}15`, color: rp.color, border: `1px solid ${rp.color}30` }}>{rp.label}</Badge>
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#00D4FF] transition-colors" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{rp.name}</h3>
                  <p className="text-sm mb-3" style={{ color: '#6B7AA1' }}>{isZh ? rp.taglineZh : rp.tagline}</p>
                  <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: rp.color }}>{isZh ? '查看详情' : 'View Details'} <ArrowRight className="w-3 h-3" /></div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16" style={{ background: '#0B1629', borderTop: '1px solid #1E2D4A' }}>
          <div className="container text-center">
            <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? '需要定制方案？' : 'Need a Custom Solution?'}</h2>
            <p className="text-base mb-6" style={{ color: '#8B9CC4' }}>{isZh ? '我们的工程师可以根据您的具体需求定制电压、电流、通道数等参数。' : 'Our engineers can customize voltage, current, channel count, and more to your exact requirements.'}</p>
            <Button variant="primary" size="lg" className="gap-2 font-bold" asChild><Link to="/contact">{isZh ? '与工程师对话' : 'Talk to an Engineer'} <ArrowRight className="w-5 h-5" /></Link></Button>
          </div>
        </section>
      </main>
    </>
  );
}
