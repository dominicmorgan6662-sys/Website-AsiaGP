import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Download, HelpCircle, Shield, CheckCircle2 } from 'lucide-react';
import { softwareDownloads, faqItems, supportInfo } from '../data/neware';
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

export default function Support() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';
  const containerRef = useScrollReveal();

  return (
    <>
      <SEO
        title="Support & Downloads — Software, Manuals, FAQ"
        description="Neware battery tester software downloads (BTS8.0, BTS9.0, BTSDA), user manuals, video tutorials, FAQ, and compliance guides. Technical support: support@batterycyclers.com."
        canonical="https://newarebattery.com/support"
      />
      <main ref={containerRef} className="flex-1" style={{ background: '#060D1F' }}>
        {/* Hero */}
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(145deg, #0B1629 0%, #060D1F 100%)' }}>
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          <div className="container relative z-10 text-center">
            <Badge variant="outline" className="mb-4 font-semibold border-[rgba(0,212,255,0.3)] text-[#00D4FF]">{isZh ? '技术支持' : 'Support'}</Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('support.title')}</h1>
            <p className="text-base max-w-2xl mx-auto" style={{ color: '#8B9CC4' }}>{t('support.subtitle')}</p>
          </div>
        </section>

        {/* Software Downloads */}
        <section className="py-16" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="reveal mb-8">
              <div className="flex items-center gap-3 mb-2">
                <Download className="w-5 h-5 text-[#00D4FF]" />
                <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('support.software')}</h2>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {softwareDownloads.map((sw, i) => (
                <div key={sw.id} className="reveal rounded-2xl p-6" style={{ background: '#0B1629', border: '1px solid #1E2D4A', transitionDelay: `${i * 0.07}s` }}>
                  <h3 className="text-white font-bold text-base mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{sw.name}</h3>
                  <p className="text-sm mb-4" style={{ color: '#6B7AA1' }}>{isZh ? sw.descriptionZh : sw.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: 'rgba(30,45,74,0.5)', color: '#8B9CC4' }}>v{sw.version}</span>
                    <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: 'rgba(30,45,74,0.5)', color: '#8B9CC4' }}>{sw.os}</span>
                    <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: 'rgba(30,45,74,0.5)', color: '#8B9CC4' }}>{sw.size}</span>
                  </div>
                  <Button variant="primary" size="sm" className="w-full gap-2 font-bold">
                    <Download className="w-4 h-4" />{isZh ? '下载' : 'Download'}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Resources nav */}
        <section className="py-8" style={{ background: '#0B1629', borderTop: '1px solid #1E2D4A', borderBottom: '1px solid #1E2D4A' }}>
          <div className="container">
            <div className="flex flex-wrap gap-4 justify-center">
              {[
                { icon: HelpCircle, label: isZh ? '常见问题' : 'FAQ', to: '#faq', color: '#00FF88' },
                { icon: Download, label: isZh ? '用户手册' : 'User Manuals', to: '/support', color: '#00D4FF' },
                { icon: Download, label: isZh ? '视频教程' : 'Video Tutorials', to: '/video-tutorials', color: '#A78BFA' },
                { icon: Shield, label: isZh ? '合规指南' : 'Compliance Guides', to: '/support', color: '#FF6B35' },
              ].map((item) => (
                <Link key={item.label} to={item.to} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all" style={{ background: '#060D1F', border: '1px solid #1E2D4A', color: '#8B9CC4' }}>
                  <item.icon className="w-4 h-4" style={{ color: item.color }} />{item.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16" id="faq" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="reveal mb-8">
              <div className="flex items-center gap-3 mb-2">
                <HelpCircle className="w-5 h-5 text-[#00FF88]" />
                <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('support.faq')}</h2>
              </div>
            </div>
            <div className="space-y-3 max-w-3xl">
              {faqItems.map((faq, i) => (
                <details key={faq.id} className="reveal group rounded-xl overflow-hidden" style={{ background: '#0B1629', border: '1px solid #1E2D4A', transitionDelay: `${i * 0.05}s` }}>
                  <summary className="flex items-center justify-between px-6 py-4 cursor-pointer list-none select-none">
                    <span className="text-sm font-semibold" style={{ color: '#C8D0E8' }}>{isZh ? faq.questionZh : faq.question}</span>
                    <span className="text-[#00D4FF] ml-4 flex-shrink-0 group-open:rotate-45 transition-transform duration-200 text-lg">+</span>
                  </summary>
                  <div className="px-6 pb-5">
                    <p className="text-sm leading-relaxed" style={{ color: '#8B9CC4' }}>{isZh ? faq.answerZh : faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Support contact */}
        <section className="py-16" style={{ background: '#0B1629', borderTop: '1px solid #1E2D4A' }}>
          <div className="container">
            <div className="reveal rounded-2xl p-8 text-center max-w-2xl mx-auto" style={{ background: 'rgba(11,22,41,0.8)', border: '1px solid #1E2D4A', backdropFilter: 'blur(16px)' }}>
              <CheckCircle2 className="w-10 h-10 text-[#00D4FF] mx-auto mb-4" />
              <h2 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? '技术支持团队' : 'Technical Support Team'}</h2>
              <p className="text-sm mb-4" style={{ color: '#8B9CC4' }}>{isZh ? supportInfo.hoursZh : supportInfo.hours} | {isZh ? '响应时间' : 'Response'}: {isZh ? supportInfo.responseTimeZh : supportInfo.responseTime}</p>
              <Button variant="primary" size="lg" asChild className="gap-2 font-bold">
                <Link to="/contact">{isZh ? '联系技术支持' : 'Contact Tech Support'}</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
