import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/seo/SEO';

const articles = [
  {
    slug: 'how-to-connect-chamber-with-bts4000',
    title: 'How to Connect Environment Test Chamber with Neware BTS4000',
    titleZh: '纽汶官方指南：如何连接温控箱与BTS4000',
    date: '2025-03-15',
    excerpt: 'Step-by-step guide to connecting Neware environment chambers to BTS4000 testers via RS485 or Ethernet. Includes wiring diagrams, communication settings, and BTS8.0 software configuration.',
    excerptZh: '通过RS485或以太网将纽汶环境试验箱连接到BTS4000测试仪的分步指南。包括接线图、通信设置和BTS8.0软件配置。',
    category: 'Integration Guide',
    categoryZh: '集成指南',
    readTime: '8 min',
  },
  {
    slug: 'how-to-start-use-bts4000',
    title: 'NEWARE Official Guide: How to Start to Use BTS4000 (With BTS8.0 Software)',
    titleZh: '纽汶官方指南：如何使用BTS4000（BTS8.0软件）',
    date: '2025-02-20',
    excerpt: 'Complete beginner guide to setting up and running your first battery test with the BTS4000 series and BTS8.0 software. Covers hardware connection, channel configuration, test procedure creation, and data export.',
    excerptZh: '使用BTS4000系列和BTS8.0软件设置和运行第一个电池测试的完整入门指南。涵盖硬件连接、通道配置、测试程序创建和数据导出。',
    category: 'Getting Started',
    categoryZh: '入门指南',
    readTime: '12 min',
  },
  {
    slug: 'how-to-perform-dcir-test-bts9',
    title: 'How to Perform DCIR Test in BTS9 Software',
    titleZh: '如何在BTS9软件中进行DCIR测试',
    date: '2025-01-10',
    excerpt: 'Detailed guide to measuring Direct Current Internal Resistance (DCIR) using the BTS9000 series and BTS9 software. Covers pulse current method, relaxation period settings, and data analysis.',
    excerptZh: '使用BTS9000系列和BTS9软件测量直流内阻（DCIR）的详细指南。涵盖脉冲电流法、弛豫时间设置和数据分析。',
    category: 'Testing Protocol',
    categoryZh: '测试协议',
    readTime: '10 min',
  },
  {
    slug: 'ce6000-series-user-guide',
    title: 'NEWARE Official Guide: How to Use CE6000 Series Battery Tester',
    titleZh: '纽汶官方指南：如何使用CE6000系列电池测试仪',
    date: '2024-12-05',
    excerpt: 'Comprehensive guide to the CE6000 series: installation, software setup, channel calibration, test procedures, and maintenance. CE certification compliance included.',
    excerptZh: 'CE6000系列综合指南：安装、软件设置、通道校准、测试程序和维护。包含CE认证合规说明。',
    category: 'Product Guide',
    categoryZh: '产品指南',
    readTime: '15 min',
  },
  {
    slug: 'cylindrical-holder-usage',
    title: 'Use Neware Cylindrical Holder Correctly',
    titleZh: '正确使用纽汶圆柱电池夹具',
    date: '2024-11-18',
    excerpt: 'Best practices for using Neware cylindrical cell holders: proper insertion depth, contact cleaning, thermal management during high-current tests, and troubleshooting common connection issues.',
    excerptZh: '使用纽汶圆柱电池夹具的最佳实践：大电流测试期间的适当插入深度、触点清洁、热管理和常见连接问题的故障排除。',
    category: 'Accessories',
    categoryZh: '配件使用',
    readTime: '6 min',
  },
  {
    slug: 'hardware-connection-guide',
    title: 'Neware Testers Hardware Connection',
    titleZh: '纽汶测试仪硬件连接指南',
    date: '2024-10-30',
    excerpt: 'Complete hardware connection reference for all Neware BTS series testers: power wiring, ground connections, communication cables, safety grounding, and EMC considerations.',
    excerptZh: '所有纽汶BTS系列测试仪的完整硬件连接参考：电源接线、接地连接、通信电缆、安全接地和EMC注意事项。',
    category: 'Hardware',
    categoryZh: '硬件',
    readTime: '9 min',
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

export default function News() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';
  const containerRef = useScrollReveal();

  return (
    <>
      <SEO
        title="News & Technical Articles — Battery Testing Guides"
        description="Neware battery testing articles, tutorials, and guides. Learn how to use BTS4000, BTS9000, IGBT, BTS8000 testers, DCIR testing, environment chamber integration, and more."
        canonical="https://newarebattery.com/news"
      />
      <main ref={containerRef} className="flex-1" style={{ background: '#060D1F' }}>
        {/* Hero */}
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(145deg, #0B1629 0%, #060D1F 100%)' }}>
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          <div className="container relative z-10 text-center">
            <Badge variant="cyan" className="mb-4 font-semibold">{isZh ? '新闻与教程' : 'News & Articles'}</Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {isZh ? '技术文章与指南' : 'Technical Articles & Guides'}
            </h1>
            <p className="text-base max-w-2xl mx-auto" style={{ color: '#8B9CC4' }}>
              {isZh ? '从入门指南到高级测试协议，助您充分利用纽汶测试设备。' : 'From getting-started guides to advanced testing protocols — help you get the most out of your Neware equipment.'}
            </p>
          </div>
        </section>

        {/* Articles */}
        <section className="py-16" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article, i) => (
                <Link key={article.slug} to={`/news/${article.slug}`} className="reveal group block rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02]"
                  style={{ background: '#0B1629', border: '1px solid #1E2D4A', transitionDelay: `${i * 0.06}s` }}>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs px-2.5 py-1 rounded-full font-semibold" style={{ background: 'rgba(0,212,255,0.1)', color: '#00D4FF' }}>
                        {isZh ? article.categoryZh : article.category}
                      </span>
                      <span className="text-xs" style={{ color: '#6B7AA1' }}>{article.readTime} read</span>
                    </div>
                    <h3 className="text-white font-bold text-base mb-2 leading-snug group-hover:text-[#00D4FF] transition-colors" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {isZh ? article.titleZh : article.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-4 line-clamp-3" style={{ color: '#8B9CC4' }}>
                      {isZh ? article.excerptZh : article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs" style={{ color: '#6B7AA1' }}>{article.date}</span>
                      <span className="text-xs font-semibold flex items-center gap-1" style={{ color: '#00D4FF' }}>
                        {isZh ? '阅读全文' : 'Read Article'} <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
