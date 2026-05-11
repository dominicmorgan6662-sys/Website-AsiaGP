import { useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Shield, CheckCircle2 } from 'lucide-react';
import { timeline, certifications, companyInfo, faqItems } from '../data/neware';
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
    targets.forEach((t, i) => { t.style.transitionDelay = `${Math.min(i * 0.04, 0.3)}s`; obs.observe(t); });
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function About() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';
  const containerRef = useScrollReveal();

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(faq => ({
      '@type': 'Question',
      name: isZh ? faq.questionZh : faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: isZh ? faq.answerZh : faq.answer,
      },
    })),
  };

  return (
    <>
      <SEO
        title="About Neware — Since 1998"
        description="Learn about Neware Technology Limited, founded in Shenzhen in 1998. World-class battery testing equipment manufacturer trusted by MIT, Stanford, Tesla, LG, Samsung SDI, BYD, CATL, and 30,000+ customers worldwide."
        canonical="https://newarebattery.com/about"
        jsonLd={faqJsonLd}
      />
      <main ref={containerRef} className="flex-1" style={{ background: '#060D1F' }}>
        {/* Hero */}
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(145deg, #0B1629 0%, #060D1F 100%)' }}>
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(0,212,255,0.06), transparent 60%)' }} />
          <div className="container relative z-10 text-center">
            <Badge variant="cyan" className="mb-4 font-semibold">{isZh ? '关于我们' : 'About Us'}</Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('about.title')}</h1>
            <p className="text-base max-w-2xl mx-auto" style={{ color: '#8B9CC4' }}>{t('about.subtitle')}</p>
          </div>
        </section>

        {/* Stats bar */}
        <section className="py-12" style={{ background: '#0B1629', borderBottom: '1px solid #1E2D4A' }}>
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x" style={{ divideColor: 'rgba(30,45,74,0.5)' }}>
              {[
                { val: '1998', label: isZh ? '成立年份' : 'Founded' },
                { val: '28+', label: isZh ? '年行业经验' : 'Years Experience' },
                { val: '150+', label: isZh ? '服务国家' : 'Countries' },
                { val: '30K+', label: isZh ? '全球客户' : 'Global Customers' },
              ].map((s, i) => (
                <div key={i} className="text-center px-6 py-4">
                  <div className="text-3xl font-extrabold text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{s.val}</div>
                  <div className="text-sm" style={{ color: '#6B7AA1' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-20" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div className="reveal-left">
                <Badge variant="cyan" className="mb-4 font-semibold">{isZh ? '我们的故事' : 'Our Story'}</Badge>
                <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('about.storyTitle')}</h2>
                <p className="text-base leading-relaxed mb-4" style={{ color: '#C8D0E8' }}>{t('about.story')}</p>
                <p className="text-base leading-relaxed" style={{ color: '#8B9CC4' }}>{isZh ? companyInfo.descriptionZh : companyInfo.description}</p>
              </div>
              <div className="reveal-right">
                <Badge variant="green" className="mb-4 font-semibold">{isZh ? '企业使命' : 'Mission'}</Badge>
                <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('about.missionTitle')}</h2>
                <p className="text-base leading-relaxed mb-6" style={{ color: '#C8D0E8' }}>{t('about.mission')}</p>
                <Badge variant="purple" className="mb-4 font-semibold">{isZh ? '企业愿景' : 'Vision'}</Badge>
                <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('about.visionTitle')}</h2>
                <p className="text-base leading-relaxed" style={{ color: '#8B9CC4' }}>{t('about.vision')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* CSR */}
        <section className="py-16" style={{ background: '#0B1629', borderTop: '1px solid #1E2D4A' }}>
          <div className="container">
            <div className="reveal max-w-3xl mx-auto text-center">
              <Badge variant="green" className="mb-4 font-semibold">{isZh ? '社会责任' : 'Corporate Social Responsibility'}</Badge>
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? '每年向高校捐赠1000台测试仪' : 'Donating 1,000 Testers to Universities Annually'}</h2>
              <p className="text-base leading-relaxed" style={{ color: '#C8D0E8' }}>
                {isZh ? '我们坚信企业社会责任是长期成功的关键。CATL-Neware 是一个重要项目。同时，我们每年向高等教育机构捐赠1000台电池测试仪，帮助下一代科学家开展研究。' : "We believe corporate social responsibility is key to long-term success. CATL-Neware is a major project. We donate 1,000 battery testers to higher education institutions annually, helping the next generation of scientists advance their research."}
              </p>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-16" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="text-center mb-10 reveal">
              <Badge variant="outline" className="mb-4 font-semibold border-[rgba(0,212,255,0.3)] text-[#00D4FF]">{t('about.certifications')}</Badge>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {certifications.map((cert, i) => (
                <div key={cert.id} className="reveal text-center p-5 rounded-2xl" style={{ background: '#0B1629', border: '1px solid #1E2D4A', transitionDelay: `${i * 0.07}s` }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}>
                    <Shield className="w-6 h-6 text-[#00D4FF]" />
                  </div>
                  <div className="text-sm font-bold text-white">{isZh ? cert.nameZh : cert.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="text-center mb-14 reveal">
              <Badge variant="orange" className="mb-4 font-semibold">{t('about.timeline')}</Badge>
              <h2 className="text-3xl font-extrabold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>1998 — 2026</h2>
            </div>
            <div className="relative max-w-3xl mx-auto">
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(180deg, #00D4FF, #1E2D4A, transparent)' }} />
              <div className="space-y-8">
                {timeline.map((item, i) => (
                  <div key={item.year} className={`reveal relative flex items-start gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full -translate-x-1/2 z-10 flex-shrink-0 mt-1.5"
                      style={{ background: item.milestone ? '#00D4FF' : '#1E2D4A', boxShadow: item.milestone ? '0 0 10px rgba(0,212,255,0.5)' : 'none' }} />
                    <div className={`ml-10 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-10 md:text-right' : 'md:pl-10 md:text-left'}`}>
                      <div className="inline-block text-xs font-bold px-2.5 py-1 rounded-full mb-2"
                        style={{ background: item.milestone ? 'rgba(0,212,255,0.1)' : 'rgba(30,45,74,0.5)', color: item.milestone ? '#00D4FF' : '#6B7AA1' }}>
                        {item.year}
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: item.milestone ? '#C8D0E8' : '#8B9CC4' }}>{isZh ? item.eventZh : item.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
