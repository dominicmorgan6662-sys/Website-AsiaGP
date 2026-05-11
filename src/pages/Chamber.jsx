import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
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

export default function Chamber() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';
  const containerRef = useScrollReveal();

  const features = [
    isZh ? '温度范围：-40°C 至 +150°C' : 'Temperature Range: -40C to +150C',
    isZh ? '升降温速率：高达5°C/分钟' : 'Ramp Rate: up to 5C/min',
    isZh ? '独立通道数：1-16个独立温控区' : 'Independent Zones: 1-16 independent thermal zones',
    isZh ? '通信接口：RS485/以太网' : 'Communication: RS485 / Ethernet',
    isZh ? '软件集成：与BTS8.0/BTS9.0无缝对接' : 'Software: Seamless integration with BTS8.0/BTS9.0',
    isZh ? '安全保护：过温保护、门禁感应' : 'Safety: Overtemperature protection, door sensors',
  ];

  return (
    <>
      <SEO
        title="Environment Test Chambers — Temperature Cycling for Battery Testing"
        description="Neware environment test chambers integrated with battery testers. Temperature range -40C to +150C, ramp rate up to 5C/min. Seamless BTS software integration. For battery cycling under climatic conditions."
        canonical="https://newarebattery.com/chamber"
      />
      <main ref={containerRef} className="flex-1" style={{ background: '#060D1F' }}>
        {/* Hero */}
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(145deg, #0B1629 0%, #060D1F 100%)' }}>
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 30% 50%, rgba(96,165,250,0.06), transparent 60%)' }} />
          <div className="container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <Badge variant="cyan" className="mb-4 font-semibold">{isZh ? '温控箱' : 'Environment Chambers'}</Badge>
                <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {isZh ? '环境试验箱' : 'Environment Test Chambers'}
                </h1>
                <p className="text-lg font-semibold mb-4" style={{ color: '#60A5FA' }}>
                  {isZh ? '气候测试一体化解决方案' : 'Integrated Climatic Testing Solutions'}
                </p>
                <p className="text-base leading-relaxed mb-6" style={{ color: '#8B9CC4' }}>
                  {isZh ? '纽汶环境试验箱专为电池测试设计，与我们的BTS系列测试仪无缝集成。从电芯到电池包，在真实温度条件下进行循环测试，支持温度斜率、保温和快速温变协议。' : 'Neware environment chambers are purpose-built for battery testing, seamlessly integrated with our BTS series testers. From cell to pack — cycle under real-world temperature conditions with programmable ramp rates, soak periods, and thermal shock protocols.'}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary" size="lg" asChild className="gap-2 font-bold">
                    <Link to="/contact">{isZh ? '获取报价' : 'Request Quote'}</Link>
                  </Button>
                  <Button variant="ghost-cyan" size="lg" asChild className="gap-2">
                    <Link to="/products">{isZh ? '查看测试仪' : 'View Testers'}</Link>
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-2xl p-6" style={{ background: 'rgba(96,165,250,0.05)', border: '1px solid rgba(96,165,250,0.2)', backdropFilter: 'blur(16px)' }}>
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: '#6B7AA1' }}>{isZh ? '核心规格' : 'Key Specs'}</h3>
                  {features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-3 py-2.5 border-b border-[rgba(96,165,250,0.1)] last:border-0">
                      <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: '#60A5FA' }} />
                      <span className="text-sm" style={{ color: '#C8D0E8' }}>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="reveal text-center mb-10">
              <Badge variant="cyan" className="mb-4 font-semibold">{isZh ? '产品特点' : 'Features'}</Badge>
              <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? '为什么选择纽汶温控箱？' : 'Why Neware Chambers?'}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: isZh ? '无缝软件集成' : 'Seamless Software Integration', desc: isZh ? '温控箱与BTS8.0/BTS9.0软件完全集成，在同一界面控制温度和电化学测试，无需手动协调。' : 'Chamber and BTS software are fully integrated — control temperature and electrochemical testing from a single interface. No manual coordination needed.', color: '#60A5FA' },
                { title: isZh ? '宽温度范围' : 'Wide Temperature Range', desc: isZh ? '-40C至+150C的温度范围覆盖几乎所有电池测试场景，从寒冷地区户外存储到高温充放电。' : '-40C to +150C covers virtually all battery testing scenarios, from cold-climate outdoor storage to high-temperature charge/discharge.', color: '#00D4FF' },
                { title: isZh ? '多区独立控制' : 'Multi-Zone Independent Control', desc: isZh ? '最多16个独立温控区，允许同时对不同样品进行不同温度条件的测试，显著提高测试效率。' : 'Up to 16 independent thermal zones allow simultaneous testing of different samples under different temperature conditions, dramatically improving testing efficiency.', color: '#00FF88' },
              ].map((item, i) => (
                <div key={i} className="reveal rounded-2xl p-6" style={{ background: '#0B1629', border: `1px solid ${item.color}20`, transitionDelay: `${i * 0.07}s` }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: `${item.color}15` }}>
                    <ThermometerIcon color={item.color} />
                  </div>
                  <h3 className="text-white font-bold text-base mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#8B9CC4' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12" style={{ background: '#0B1629', borderTop: '1px solid #1E2D4A' }}>
          <div className="container text-center">
            <p className="text-base mb-4" style={{ color: '#8B9CC4' }}>{isZh ? '需要定制温控箱方案？我们的工程师帮您配置。' : 'Need a custom chamber solution? Our engineers will configure it for you.'}</p>
            <Button variant="primary" size="lg" asChild className="gap-2 font-bold">
              <Link to="/contact">{isZh ? '与工程师对话' : 'Talk to an Engineer'} <ArrowRight className="w-5 h-5" /></Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}

function ThermometerIcon({ color }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
    </svg>
  );
}
