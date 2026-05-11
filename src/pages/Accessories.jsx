import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import SEO from '../components/seo/SEO';

const accessories = [
  {
    id: 'cylindrical-holder',
    name: 'Cylindrical Cell Holder',
    nameZh: '圆柱电池夹具',
    desc: 'Secure holding solution for cylindrical battery cells (18650, 26650, 26700 etc.). Precision-machined contacts ensure reliable electrical connection during long-term cycling tests.',
    descZh: '用于圆柱电池（18650、26650、26700等）的安全夹持解决方案。精密加工的接触点确保长期循环测试中的可靠电气连接。',
    specs: { type: 'Cylindrical', size: 'Diameter 18-68mm', material: 'Nickel-plated brass', connection: '4mm banana plug' },
    color: '#00D4FF',
  },
  {
    id: 'prismatic-holder',
    name: 'Prismatic Cell Holder',
    nameZh: '方形电池夹具',
    desc: 'Versatile holder for prismatic and pouch cells. Adjustable electrode spacing accommodates various form factors. Integrated temperature measurement port.',
    descZh: '用于方形和软包电池的多功能夹具。可调电极间距适应各种规格。集成温度测量端口。',
    specs: { type: 'Prismatic / Pouch', size: 'Up to 200x100x20mm', material: 'Stainless steel', connection: 'M4 terminal' },
    color: '#00FF88',
  },
  {
    id: 'coin-cell-adapter',
    name: 'Coin Cell Adapter',
    nameZh: '扣式电池转接板',
    desc: 'Connect CR2032, CR2025, and other coin cells to standard 4mm banana terminals. Essential for R&D coin-cell formation and testing.',
    descZh: '将CR2032、CR2025和其他扣式电池连接到标准4mm香蕉插头。研发扣式电池成型和测试必备。',
    specs: { type: 'Coin Cell (CR/BR series)', size: 'Diameter 12-24mm', material: 'Gold-plated contacts', connection: '4mm banana plug' },
    color: '#FF6B35',
  },
  {
    id: 'clamps-large',
    name: 'Large Current Clamps',
    nameZh: '大电流夹子',
    desc: 'Heavy-duty alligator clips for high-current connections. Available in 100A, 200A, and 500A ratings. Essential for large-format battery testing.',
    descZh: '大电流连接用重型鳄鱼夹。提供100A、200A和500A额定值。大尺寸电池测试必备。',
    specs: { type: 'Alligator Clip', rating: '100A / 200A / 500A', material: 'Copper-nickel alloy', connection: 'M8 terminal' },
    color: '#A78BFA',
  },
  {
    id: 'thermal-chamber',
    name: 'Thermal Chamber Interface',
    nameZh: '温控箱接口',
    desc: 'Integrated communication interface between Neware testers and environmental test chambers. Supports temperature ramp profiling and soak testing protocols.',
    descZh: '纽汶测试仪与环境试验箱之间的集成通信接口。支持温度斜率配置和保温测试协议。',
    specs: { type: 'Chamber Interface', communication: 'RS485 / RS232', protocol: 'Modbus RTU', channels: 'Up to 16' },
    color: '#60A5FA',
  },
  {
    id: 'data-cable',
    name: 'Data Communication Cables',
    nameZh: '数据通信线缆',
    desc: 'High-quality shielded cables for tester-to-PC communication. Available in USB, RS232, and Ethernet configurations. Custom lengths available.',
    descZh: '测试仪与PC通信用高质量屏蔽电缆。提供USB、RS232和以太网配置。可定制长度。',
    specs: { type: 'Communication', options: 'USB / RS232 / Ethernet', length: '1m / 3m / 5m / 10m', shielding: 'Double shielded' },
    color: '#F59E0B',
  },
];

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

export default function Accessories() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';
  const containerRef = useScrollReveal();

  return (
    <>
      <SEO
        title="Battery Testing Accessories — Clamps, Holders, Cables"
        description="Neware battery testing accessories: cylindrical holders, prismatic holders, coin cell adapters, large current clamps, thermal chamber interfaces, and data cables. Compatible with all BTS series testers."
        canonical="https://newarebattery.com/accessories"
      />
      <main ref={containerRef} className="flex-1" style={{ background: '#060D1F' }}>
        {/* Hero */}
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(145deg, #0B1629 0%, #060D1F 100%)' }}>
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          <div className="container relative z-10 text-center">
            <Badge variant="cyan" className="mb-4 font-semibold">{isZh ? '配件与夹具' : 'Accessories'}</Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {isZh ? '测试配件与夹具' : 'Testing Accessories & Clamps'}
            </h1>
            <p className="text-base max-w-2xl mx-auto" style={{ color: '#8B9CC4' }}>
              {isZh ? '从扣式电池到EV电池包，从微安到千安——纽汶提供全系列测试配件，确保每次连接的可靠性和安全性。' : 'From coin cells to EV packs, from uA to kA — Neware offers a complete range of testing accessories ensuring reliability and safety in every connection.'}
            </p>
          </div>
        </section>

        {/* Grid */}
        <section className="py-16" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {accessories.map((acc, i) => (
                <div key={acc.id} className="reveal rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02]"
                  style={{ background: '#0B1629', border: '1px solid #1E2D4A', transitionDelay: `${i * 0.07}s` }}>
                  <div className="h-1 w-full" style={{ background: acc.color }} />
                  <div className="p-6">
                    <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? acc.nameZh : acc.name}</h3>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: '#8B9CC4' }}>{isZh ? acc.descZh : acc.desc}</p>
                    <div className="space-y-1.5 mb-4">
                      {Object.entries(acc.specs).map(([key, val]) => (
                        <div key={key} className="flex justify-between items-center py-1.5 border-b border-[#1E2D4A] last:border-0">
                          <span className="text-xs" style={{ color: '#6B7AA1' }}>{key}</span>
                          <span className="text-xs font-semibold text-white font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{val}</span>
                        </div>
                      ))}
                    </div>
                    <Button variant="ghost-cyan" size="sm" className="gap-1.5 text-xs w-full" asChild>
                      <Link to="/contact">{isZh ? '获取报价' : 'Request Quote'} <ArrowRight className="w-3.5 h-3.5" /></Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12" style={{ background: '#0B1629', borderTop: '1px solid #1E2D4A' }}>
          <div className="container text-center">
            <p className="text-base mb-4" style={{ color: '#8B9CC4' }}>
              {isZh ? '需要特殊夹具？我们的工程师可以为您定制。' : 'Need a custom fixture? Our engineers can design one for you.'}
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
