import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import SEO from '../components/seo/SEO';

const tutorials = [
  {
    id: 'bts4000-basics',
    title: 'BTS4000 Getting Started — Hardware Setup',
    titleZh: 'BTS4000入门 — 硬件设置',
    duration: '12:34',
    thumbnail: '#1E3A5F',
    product: 'BTS4000',
    productColor: '#FF6B35',
    description: isZh => isZh ? 'BTS4000硬件连接、通道配置和首次测试的完整演示。' : 'Complete demo of BTS4000 hardware connection, channel setup, and running your first test.',
    category: 'Getting Started',
    categoryZh: '入门',
  },
  {
    id: 'bts9-dcir',
    title: 'DCIR Testing with BTS9000 — Pulse Method',
    titleZh: '使用BTS9000进行DCIR测试 — 脉冲法',
    duration: '18:22',
    thumbnail: '#0B3D3D',
    product: 'BTS9000',
    productColor: '#00D4FF',
    description: isZh => isZh ? '使用BTS9000和BTS9软件进行直流内阻测量的详细教程。' : 'Detailed tutorial on measuring DCIR using BTS9000 and BTS9 software — pulse current method.',
    category: 'Advanced Testing',
    categoryZh: '高级测试',
  },
  {
    id: 'chamber-integration',
    title: 'Environment Chamber Integration with BTS Software',
    titleZh: '温控箱与BTS软件集成',
    duration: '15:07',
    thumbnail: '#1A2D4A',
    product: 'Chamber',
    productColor: '#60A5FA',
    description: isZh => isZh ? '如何将温控箱与BTS测试仪连接、配置温度程序和运行气候测试。' : 'How to connect environment chambers to BTS testers, configure temperature programs, and run climatic tests.',
    category: 'Integration',
    categoryZh: '集成',
  },
  {
    id: 'bts8-workflow',
    title: 'BTS8.0 Test Procedure Builder — Complete Walkthrough',
    titleZh: 'BTS8.0测试程序构建器 — 完整演示',
    duration: '22:45',
    thumbnail: '#0D2B1F',
    product: 'BTS8.0',
    productColor: '#00FF88',
    description: isZh => isZh ? 'BTS8.0软件中创建复杂测试程序的完整演示，包含循环、脉冲和DCR协议。' : 'Complete walkthrough of creating complex test procedures in BTS8.0 software, including cycling, pulse, and DCIR protocols.',
    category: 'Software',
    categoryZh: '软件',
  },
  {
    id: 'igbt-energy-recovery',
    title: 'IGBT Series — Energy Recovery Mode Setup',
    titleZh: 'IGBT系列 — 能量回收模式设置',
    duration: '10:18',
    thumbnail: '#1A1A0D',
    product: 'IGBT',
    productColor: '#F59E0B',
    description: isZh => isZh ? 'IGBT系列能量回收模式的配置与优化，最大限度节约测试能耗。' : 'Configuring and optimizing energy recovery mode on IGBT series to maximize energy savings during testing.',
    category: 'Advanced',
    categoryZh: '高级',
  },
  {
    id: 'data-analysis',
    title: 'Battery Data Analysis — BTSDA Software Tutorial',
    titleZh: '电池数据分析 — BTSDA软件教程',
    duration: '16:33',
    thumbnail: '#1A0D2B',
    product: 'BTSDA',
    productColor: '#A78BFA',
    description: isZh => isZh ? '使用BTSDA软件导出、分析和可视化电池测试数据。' : 'Using BTSDA software to export, analyze, and visualize battery test data with charts and reports.',
    category: 'Data Analysis',
    categoryZh: '数据分析',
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
    targets.forEach((t, i) => { t.style.transitionDelay = `${Math.min(i * 0.05, 0.3)}s`; obs.observe(t); });
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function VideoTutorials() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';
  const containerRef = useScrollReveal();

  return (
    <>
      <SEO
        title="Video Tutorials — Battery Testing Guides"
        description="Neware battery testing video tutorials: BTS4000, BTS9000, IGBT, BTS8000 setup and operation. DCIR testing, environment chamber integration, and BTSDA data analysis software guides."
        canonical="https://newarebattery.com/video-tutorials"
      />
      <main ref={containerRef} className="flex-1" style={{ background: '#060D1F' }}>
        {/* Hero */}
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(145deg, #0B1629 0%, #060D1F 100%)' }}>
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          <div className="container relative z-10 text-center">
            <Badge variant="purple" className="mb-4 font-semibold">{isZh ? '视频教程' : 'Video Tutorials'}</Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {isZh ? '操作教程视频库' : 'Video Tutorial Library'}
            </h1>
            <p className="text-base max-w-2xl mx-auto" style={{ color: '#8B9CC4' }}>
              {isZh ? '从入门到精通——我们的工程师手把手演示每个功能。' : 'From beginner to advanced — our engineers demonstrate every feature step by step.'}
            </p>
          </div>
        </section>

        {/* Videos */}
        <section className="py-16" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tutorials.map((tut, i) => (
                <div key={tut.id} className="reveal group" style={{ transitionDelay: `${i * 0.06}s` }}>
                  {/* Video thumbnail placeholder */}
                  <div className="rounded-2xl overflow-hidden mb-4 relative cursor-pointer" style={{ background: tut.thumbnail }}>
                    <div className="aspect-video flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full flex items-center justify-center transition-transform group-hover:scale-110"
                        style={{ background: `${tut.productColor}20`, border: `2px solid ${tut.productColor}40` }}>
                        <Play className="w-6 h-6 ml-1" style={{ color: tut.productColor }} fill={tut.productColor} />
                      </div>
                    </div>
                    <div className="absolute bottom-3 right-3 text-xs font-mono px-2 py-1 rounded" style={{ background: 'rgba(0,0,0,0.7)', color: '#F0F4FF' }}>
                      {tut.duration}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: `${tut.productColor}15`, color: tut.productColor }}>
                      {tut.product}
                    </span>
                    <span className="text-xs" style={{ color: '#6B7AA1' }}>{isZh ? tut.categoryZh : tut.category}</span>
                  </div>
                  <h3 className="text-white font-bold text-base mb-2 leading-snug" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? tut.titleZh : tut.title}</h3>
                  <p className="text-sm" style={{ color: '#8B9CC4' }}>{tut.description(isZh)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12" style={{ background: '#0B1629', borderTop: '1px solid #1E2D4A' }}>
          <div className="container text-center">
            <p className="text-base mb-4" style={{ color: '#8B9CC4' }}>
              {isZh ? '需要更多帮助？观看软件视频教程或联系技术支持。' : 'Need more help? Subscribe for software tutorial videos or contact technical support.'}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button variant="primary" size="lg" asChild className="gap-2 font-bold">
                <Link to="/support">{isZh ? '查看软件手册' : 'View Software Guides'}</Link>
              </Button>
              <Button variant="ghost-cyan" size="lg" asChild className="gap-2">
                <Link to="/contact">{isZh ? '联系技术支持' : 'Contact Support'}</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
