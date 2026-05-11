import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Cpu, Battery, Shield, Globe, MapPin, ArrowRight } from 'lucide-react';
import { productSeries } from '../data/neware';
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
    targets.forEach((t, i) => { t.style.transitionDelay = `${Math.min(i * 0.05, 0.3)}s`; obs.observe(t); });
    return () => obs.disconnect();
  }, []);
  return ref;
}

const appCategories = [
  {
    id: 'rd-lab',
    icon: Cpu,
    title: 'Research & Development',
    titleZh: '研发与实验室',
    color: '#00D4FF',
    products: ['bts9000', 'bts4000', 'igbt'],
    description: isZh => isZh
      ? '纽汶测试仪是全球顶尖研究机构的信赖之选。从材料表征到电芯设计，我们的设备支持从微观到宏观的全方位电化学研究，覆盖充放电、循环寿命、倍率性能、DCIR、脉冲测试等全部测试类型。'
      : 'Neware testers are the trusted choice of top research institutions worldwide. From materials characterization to cell design, our equipment supports full-range electrochemical research, from micro to macro scale — covering charge/discharge, cycle life, rate performance, DCIR, pulse testing, and more.',
    clients: ['MIT', 'Stanford', 'Dalhousie Univ. (Prof. Jeff Dahn)', 'Tsinghua University'],
  },
  {
    id: 'ev-manufacturing',
    icon: Battery,
    title: 'EV Battery Manufacturing',
    titleZh: '动力电池制造',
    color: '#00FF88',
    products: ['bts4000', 'bts9000', 'bts8000'],
    description: isZh => isZh
      ? '从电芯到电池包，从研发到量产测试，纽汶提供全套动力电池测试解决方案。我们的设备被全球领先的电动车和电池制造商广泛采用，支持大批量、高精度、高可靠性的生产测试需求。'
      : 'From cell to pack, R&D to production testing — Neware provides complete EV battery testing solutions. Our equipment is widely adopted by leading global EV and battery manufacturers, supporting high-volume, high-precision, high-reliability production testing needs.',
    clients: ['CATL', 'BYD', 'Samsung SDI', 'LG Energy Solution'],
  },
  {
    id: 'energy-storage',
    icon: Globe,
    title: 'Energy Storage Systems (ESS)',
    titleZh: '储能系统 (ESS)',
    color: '#FF6B35',
    products: ['bts8000', 'bts4000', 'igbt'],
    description: isZh => isZh
      ? '储能市场的快速增长对电池测试提出了更高要求。纽汶的大功率设备支持从电网级储能到户用储能的全面测试需求，支持长循环、高功率脉冲和宽温度范围测试。'
      : 'The rapid growth of the energy storage market demands higher battery testing requirements. Neware high-power equipment supports comprehensive testing needs from grid-scale to residential ESS, supporting long cycling, high-power pulses, and wide temperature range testing.',
    clients: ['Tesla', 'Envision', 'Sungrow'],
  },
  {
    id: 'consumer-electronics',
    icon: Shield,
    title: 'Consumer Electronics',
    titleZh: '消费电子',
    color: '#A78BFA',
    products: ['bts4000', 'ce6000'],
    description: isZh => isZh
      ? '手机、平板、笔记本电脑、电动工具——消费电子产品的电池测试对精度和效率有极高要求。纽汶BTS4000和CE6000系列提供从扣式电池到大容量电芯的全面测试能力。'
      : 'Smartphones, tablets, laptops, power tools — consumer electronics battery testing demands extremely high precision and efficiency. Neware BTS4000 and CE6000 series provide comprehensive testing capability from coin cells to large-format cells.',
    clients: ['Apple', 'Samsung', 'Dell', 'Dyson'],
  },
];

export default function Solutions() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';
  const containerRef = useScrollReveal();

  return (
    <>
      <SEO
        title="Battery Testing Solutions — EV, ESS, Consumer Electronics, R&D"
        description="Neware battery testing solutions for every application: EV battery manufacturing, energy storage systems (ESS), consumer electronics, research & development labs. Trusted by CATL, Tesla, LG, Samsung SDI, MIT, Stanford."
        canonical="https://newarebattery.com/solutions"
      />
      <main ref={containerRef} className="flex-1" style={{ background: '#060D1F' }}>
        {/* Hero */}
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(145deg, #0B1629 0%, #060D1F 100%)' }}>
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(0,212,255,0.05), transparent 60%)' }} />
          <div className="container relative z-10 text-center">
            <Badge variant="cyan" className="mb-4 font-semibold">{isZh ? '解决方案' : 'Solutions'}</Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('solutions.title')}</h1>
            <p className="text-base max-w-2xl mx-auto" style={{ color: '#8B9CC4' }}>{t('solutions.subtitle')}</p>
          </div>
        </section>

        {/* Applications */}
        {appCategories.map((app, appIdx) => {
          const Icon = app.icon;
          const relatedProducts = productSeries.filter(p => app.products.includes(p.id));
          return (
            <section key={app.id} className={`py-16 ${appIdx % 2 === 1 ? '' : ''}`}
              style={{ background: appIdx % 2 === 0 ? '#060D1F' : 'linear-gradient(180deg, #0B1629 0%, #060D1F 100%)' }}>
              <div className="container">
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-start ${appIdx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={`lg:col-span-5 ${appIdx % 2 === 1 ? 'lg:col-start-8' : ''}`}>
                    <div className="reveal-left sticky top-24">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ background: `${app.color}15`, border: `1px solid ${app.color}25` }}>
                        <Icon className="w-7 h-7" style={{ color: app.color }} />
                      </div>
                      <Badge className="mb-3 font-bold text-xs" style={{ background: `${app.color}15`, color: app.color, border: `1px solid ${app.color}25` }}>
                        {appIdx + 1} / {appCategories.length}
                      </Badge>
                      <h2 className="text-2xl font-extrabold text-white mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? app.titleZh : app.title}</h2>
                      <p className="text-sm leading-relaxed mb-5" style={{ color: '#8B9CC4' }}>{app.description(isZh)}</p>

                      {/* Clients */}
                      <div className="mb-5">
                        <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#6B7AA1' }}>{isZh ? '代表性客户' : 'Key Clients'}</p>
                        <div className="flex flex-wrap gap-2">
                          {app.clients.map((c) => (
                            <span key={c} className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(30,45,74,0.6)', color: '#8892B4' }}>{c}</span>
                          ))}
                        </div>
                      </div>

                      {/* Recommended products */}
                      <div className="mb-5">
                        <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#6B7AA1' }}>{isZh ? '推荐产品' : 'Recommended'}</p>
                        <div className="space-y-2">
                          {relatedProducts.map((p) => (
                            <Link key={p.id} to={`/products/${p.id}`} className="flex items-center justify-between p-3 rounded-xl transition-all duration-200 hover:border-[rgba(0,212,255,0.3)]"
                              style={{ background: 'rgba(11,22,41,0.6)', border: '1px solid #1E2D4A' }}>
                              <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.color }} />
                                <span className="text-sm font-semibold text-white">{p.name}</span>
                              </div>
                              <span className="text-xs" style={{ color: '#6B7AA1' }}>{isZh ? p.taglineZh : p.tagline}</span>
                            </Link>
                          ))}
                        </div>
                      </div>

                      <Button variant="primary" size="sm" asChild className="gap-2 font-bold">
                        <Link to="/contact">{isZh ? '获取方案' : 'Get a Solution'} <ArrowRight className="w-4 h-4" /></Link>
                      </Button>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${appIdx % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <div className="reveal-right rounded-2xl p-8" style={{ background: `${app.color}05`, border: `1px solid ${app.color}15`, minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div className="text-center">
                        <Icon className="w-20 h-20 mx-auto mb-4" style={{ color: app.color, opacity: 0.3 }} />
                        <p className="text-sm font-semibold" style={{ color: app.color }}>{isZh ? app.titleZh : app.title}</p>
                        <p className="text-xs mt-2" style={{ color: '#6B7AA1' }}>{isZh ? '纽汶官方解决方案' : 'Neware Official Solution'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        {/* CTA */}
        <section className="py-16" style={{ background: '#0B1629', borderTop: '1px solid #1E2D4A' }}>
          <div className="container text-center">
            <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {isZh ? '需要定制测试方案？' : 'Need a Custom Testing Solution?'}
            </h2>
            <p className="text-base mb-6 max-w-xl mx-auto" style={{ color: '#8B9CC4' }}>
              {isZh ? '我们的应用工程师可以根据您的具体需求，从产品选型到测试程序设计，为您提供全套定制方案。' : 'Our application engineers can provide a complete custom solution tailored to your specific needs — from product selection to test procedure design.'}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button variant="primary" size="lg" asChild className="gap-2 font-bold">
                <Link to="/contact">{isZh ? '与工程师对话' : 'Talk to an Engineer'} <ArrowRight className="w-5 h-5" /></Link>
              </Button>
              <Button variant="ghost-cyan" size="lg" asChild className="gap-2">
                <Link to="/products">{isZh ? '浏览产品目录' : 'Browse Product Catalog'}</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
