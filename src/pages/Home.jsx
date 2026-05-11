import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight, ChevronDown, Cpu, Shield, Globe, Award,
  Phone, Mail, MapPin, Battery, CheckCircle2,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import SEO from '../components/seo/SEO';
import { productSeries, clientLogos, companyInfo, testimonials } from '../data/neware';

/* ================================================================
   HOOKS
   ================================================================ */
function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    targets.forEach((t, i) => {
      t.style.transitionDelay = `${Math.min(i * 0.05, 0.3)}s`;
      observer.observe(t);
    });
    return () => observer.disconnect();
  }, []);
  return ref;
}

function useCounter(target, suffix = '', duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const numeric = parseInt(String(target).replace(/\D/g, ''), 10);
          const prefix = String(target).replace(/[\d,]/g, '');
          const startTime = performance.now();
          const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * numeric);
            el.textContent = prefix + current.toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix, duration]);
  return ref;
}

/* ================================================================
   CSS HERO ANIMATION (replaces Canvas)
   ================================================================ */
function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      {/* Glow orbs */}
      <div
        className="absolute rounded-full"
        style={{
          width: '700px', height: '700px',
          background: 'radial-gradient(circle, rgba(0,212,255,0.07) 0%, transparent 70%)',
          top: '-250px', right: '-150px',
          animation: 'float-orb-1 12s ease-in-out infinite',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(0,255,136,0.05) 0%, transparent 70%)',
          bottom: '-100px', left: '5%',
          animation: 'float-orb-2 15s ease-in-out infinite',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '300px', height: '300px',
          background: 'radial-gradient(circle, rgba(255,107,53,0.05) 0%, transparent 70%)',
          top: '40%', left: '30%',
          animation: 'float-orb-3 10s ease-in-out infinite',
        }}
      />
      {/* Animated dot grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(0,212,255,0.3) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          animation: 'dot-drift 20s linear infinite',
        }}
      />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(145deg, rgba(6,13,31,0.5) 0%, transparent 50%, rgba(6,13,31,0.8) 100%)' }}
      />
    </div>
  );
}

/* ================================================================
   MARQUEE
   ================================================================ */
function ClientMarquee() {
  const logos = [...clientLogos, ...clientLogos];
  return (
    <div className="relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10" style={{ background: 'linear-gradient(90deg, #060D1F, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10" style={{ background: 'linear-gradient(270deg, #060D1F, transparent)' }} />
      <div className="flex animate-marquee gap-16 py-8">
        {logos.map((logo, i) => (
          <div
            key={i}
            className="flex-shrink-0 flex items-center justify-center h-10 px-6 rounded-lg"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(30,45,74,0.5)' }}
          >
            <span
              className="text-sm font-bold whitespace-nowrap"
              style={{ color: 'rgba(139,156,196,0.7)', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {logo.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================================================================
   WHY NEWARE CARD
   ================================================================ */
function WhyNewareCard({ icon: Icon, title, desc, color, delay }) {
  return (
    <div
      className="reveal group p-5 rounded-2xl transition-all duration-300 cursor-default"
      style={{
        background: '#0B1629',
        border: '1px solid #1E2D4A',
        transitionDelay: `${delay}s`,
      }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
        style={{ background: `${color}15` }}
      >
        <Icon className="w-6 h-6" style={{ color }} />
      </div>
      <h4
        className="text-white font-bold text-sm mb-2 group-hover:translate-x-1 transition-transform"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {title}
      </h4>
      <p className="text-sm leading-relaxed" style={{ color: '#8B9CC4' }}>
        {desc}
      </p>
    </div>
  );
}

/* ================================================================
   APPLICATION CARD
   ================================================================ */
const CARD_ICONS = [Cpu, Award, Globe, Battery, Shield, MapPin];

function ApplicationCard({ title, desc, color, delay, iconIdx = 0 }) {
  const Icon = CARD_ICONS[iconIdx % CARD_ICONS.length];
  return (
    <div
      className="reveal group relative rounded-2xl p-6 overflow-hidden transition-all duration-300 hover:scale-[1.02] cursor-default"
      style={{ background: '#0B1629', border: '1px solid #1E2D4A', transitionDelay: `${delay}s` }}
    >
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `radial-gradient(circle at 50% 0%, ${color}10, transparent 70%)` }}
      />
      <div className="relative z-10">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
          style={{ background: `${color}15`, border: `1px solid ${color}25` }}
        >
          <Icon className="w-7 h-7" style={{ color }} />
        </div>
        <h4 className="text-white font-bold text-base mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{title}</h4>
        <p className="text-sm leading-relaxed" style={{ color: '#8B9CC4' }}>{desc}</p>
      </div>
    </div>
  );
}

/* ================================================================
   WORLD MAP
   ================================================================ */
function WorldMap() {
  const offices = [
    { name: 'Shenzhen', x: 76, y: 40, color: '#00D4FF' },
    { name: 'California', x: 12, y: 38, color: '#FF6B35' },
    { name: 'New York', x: 24, y: 36, color: '#FF6B35' },
    { name: 'Chennai', x: 68, y: 46, color: '#00FF88' },
    { name: 'Korea', x: 80, y: 34, color: '#A78BFA' },
  ];
  return (
    <div className="relative w-full overflow-hidden rounded-2xl">
      <svg viewBox="0 0 100 60" className="w-full" xmlns="http://www.w3.org/2000/svg" aria-label="Global office locations">
        <rect width="100" height="60" fill="#0B1629" rx="2" />
        <g fill="#101F3C" stroke="#1E2D4A" strokeWidth="0.3">
          <path d="M 5,14 Q 12,8 20,12 L 26,18 L 30,24 Q 34,28 30,34 L 24,38 Q 18,42 16,38 L 12,36 Q 8,38 6,34 L 4,28 Q 2,22 5,14Z" />
          <path d="M 22,50 Q 26,46 30,50 L 32,56 Q 30,64 26,68 L 22,66 Q 18,68 16,64 L 18,58 Q 16,52 22,50Z" />
          <path d="M 44,14 Q 50,10 56,14 L 58,20 Q 56,24 52,26 L 46,24 Q 42,20 44,14Z" />
          <path d="M 46,38 Q 52,34 58,38 L 60,48 Q 58,56 52,58 L 48,54 Q 44,56 42,52 L 44,46 Q 42,40 46,38Z" />
          <path d="M 58,24 Q 64,20 70,24 L 74,32 Q 72,38 68,40 L 62,38 Q 56,36 58,28Z" />
          <path d="M 72,40 Q 78,38 82,42 L 84,48 Q 80,52 76,50 L 72,46 Q 70,42 72,40Z" />
          <path d="M 70,22 Q 78,16 86,20 L 90,28 Q 86,34 80,36 L 72,32 Q 68,26 70,22Z" />
          <path d="M 78,54 Q 84,52 88,56 L 90,62 Q 86,66 82,64 L 78,60 Q 76,56 78,54Z" />
        </g>
        {offices.map((office) => (
          <g key={office.name}>
            <circle cx={office.x} cy={office.y} r="2.5" fill={office.color} opacity="0.3">
              <animate attributeName="r" values="2.5;4;2.5" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.3;0;0.3" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle cx={office.x} cy={office.y} r="1.5" fill={office.color} />
            <text x={office.x + 2} y={office.y - 1.5} fontSize="2" fill={office.color} fontFamily="sans-serif" fontWeight="600">{office.name}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ================================================================
   STAT ITEM
   ================================================================ */
function StatItem({ value, suffix, label }) {
  const numRef = useCounter(value, suffix);
  return (
    <div className="text-center px-6 py-3">
      <div className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-1 tabular-nums" style={{ fontFamily: "'Space Grotesk', sans-serif" }} ref={numRef}>{value}{suffix}</div>
      <div className="text-sm font-medium" style={{ color: '#8B9CC4' }}>{label}</div>
    </div>
  );
}

/* ================================================================
   HOME PAGE
   ================================================================ */
export default function Home() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';
  const containerRef = useScrollReveal();

  const stats = [
    { value: '28',  suffix: '', label: t('home.stats.years') },
    { value: '150', suffix: '+', label: t('home.stats.countries') },
    { value: '30', suffix: 'K+', label: t('home.stats.customers') },
    { value: '500', suffix: '+', label: t('home.stats.models') },
    { value: '400', suffix: 'K+', label: t('home.stats.units') },
  ];

  const whyNewareItems = [
    { icon: Shield, title: t('home.whyNeware.item1'), desc: t('home.whyNeware.item1Desc'), color: '#00D4FF' },
    { icon: Globe, title: t('home.whyNeware.item2'), desc: t('home.whyNeware.item2Desc'), color: '#00FF88' },
    { icon: Award, title: t('home.whyNeware.item3'), desc: t('home.whyNeware.item3Desc'), color: '#FF6B35' },
    { icon: MapPin, title: t('home.whyNeware.item4'), desc: t('home.whyNeware.item4Desc'), color: '#A78BFA' },
    { icon: Battery, title: t('home.whyNeware.item5'), desc: t('home.whyNeware.item5Desc'), color: '#60A5FA' },
    { icon: CheckCircle2, title: t('home.whyNeware.item6'), desc: t('home.whyNeware.item6Desc'), color: '#F59E0B' },
  ];

  const apps = [
    { title: t('home.applications.rd'),       desc: t('home.applications.rdDesc'),       color: '#00D4FF', iconIdx: 0 },
    { title: t('home.applications.mfg'),       desc: t('home.applications.mfgDesc'),       color: '#00FF88', iconIdx: 1 },
    { title: t('home.applications.ev'),        desc: t('home.applications.evDesc'),        color: '#FF6B35', iconIdx: 2 },
    { title: t('home.applications.ess'),       desc: t('home.applications.essDesc'),       color: '#A78BFA', iconIdx: 3 },
    { title: t('home.applications.consumer'), desc: t('home.applications.consumerDesc'), color: '#60A5FA', iconIdx: 4 },
    { title: t('home.applications.supercap'), desc: t('home.applications.supercapDesc'), color: '#00FF88', iconIdx: 5 },
  ];

  return (
    <>
      <SEO
        title="Precision Battery Testing Equipment | Since 1998"
        description="World-class battery testing equipment since 1998. BTS4000, BTS9000, IGBT, BTS8000 series. 500+ models, 150+ countries. Trusted by MIT, Stanford, Tesla, LG, Samsung SDI."
        canonical="https://newarebattery.com"
      />
      <main ref={containerRef} className="flex-1">
        {/* ====== HERO ====== */}
        <section
          className="relative overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, #060D1F 0%, #0B1629 50%, #060D1F 100%)',
            minHeight: 'clamp(600px, 85vh, 800px)',
          }}
        >
          <HeroBackground />

          <div className="container relative z-10 py-20 md:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left */}
              <div className="lg:col-span-7">
                <div
                  className="reveal-left inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
                  style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.25)' }}
                >
                  <div className="w-2 h-2 rounded-full" style={{ background: '#00D4FF', boxShadow: '0 0 8px rgba(0,212,255,0.6)', animation: 'pulse-glow 2s ease-in-out infinite' }} />
                  <span className="text-[#00D4FF] text-sm font-semibold tracking-wide">{t('home.hero.badge')}</span>
                </div>

                <h1
                  className="reveal-left text-white font-extrabold leading-tight tracking-tight mb-6"
                  style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4rem)', fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {t('home.hero.title')}
                  <br />
                  <span style={{ color: '#00D4FF' }}>{t('home.hero.titleLine2')}</span>
                </h1>

                <p className="reveal-left text-base md:text-lg leading-relaxed mb-8 max-w-xl" style={{ color: '#C8D0E8' }}>
                  {t('home.hero.subtitle')}
                </p>

                <div className="reveal-left flex flex-wrap gap-4 mb-10">
                  <Button size="xl" variant="primary" asChild className="gap-2 font-bold">
                    <Link to="/products">{t('home.hero.cta')} <ArrowRight className="w-5 h-5" /></Link>
                  </Button>
                  <Button size="xl" variant="ghost-cyan" asChild className="gap-2 font-semibold">
                    <Link to="/contact">{t('home.hero.ctaAlt')} <ChevronDown className="w-5 h-5" /></Link>
                  </Button>
                </div>

                <div className="reveal-left flex flex-wrap items-center gap-3">
                  {['ISO 9001', 'CE Certified', 'National High-tech'].map((cert) => (
                    <div key={cert} className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(30,45,74,0.6)', color: '#8B9CC4' }}>
                      <CheckCircle2 className="w-3 h-3 text-[#00FF88]" />{cert}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Product card */}
              <div className="lg:col-span-5 hidden lg:block">
                <div className="relative" style={{ animation: 'float-card 6s ease-in-out infinite' }}>
                  <div className="rounded-3xl overflow-hidden p-8" style={{ background: 'rgba(11,22,41,0.8)', backdropFilter: 'blur(24px)', border: '1px solid rgba(30,45,74,0.6)', boxShadow: '0 0 60px rgba(0,0,0,0.5), 0 0 30px rgba(0,212,255,0.1)' }}>
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 mx-auto" style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(0,212,255,0.05))', border: '1px solid rgba(0,212,255,0.3)' }}>
                        <Cpu className="w-8 h-8 text-[#00D4FF]" />
                      </div>
                      <h3 className="text-white font-bold text-xl mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>BTS4000 Series</h3>
                      <p className="text-[#00D4FF] text-sm font-medium">{t('home.heroCard.tagline')}</p>
                    </div>
                    <div className="space-y-3">
                      {[
                        { label: t('home.heroCard.accuracy'), val: '0.05% FS' },
                        { label: t('home.heroCard.voltage'), val: '5V – 100V' },
                        { label: t('home.heroCard.current'), val: '1mA – 3000A' },
                        { label: t('home.heroCard.channels'), val: '8 – 96' },
                        { label: t('home.heroCard.dataFreq'), val: '10 Hz' },
                      ].map((item) => (
                        <div key={item.label} className="flex justify-between items-center py-2 border-b border-[#1E2D4A] last:border-0">
                          <span className="text-sm" style={{ color: '#6B7AA1' }}>{item.label}</span>
                          <span className="text-sm font-bold text-white font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{item.val}</span>
                        </div>
                      ))}
                    </div>
                    <Button size="sm" variant="primary" className="w-full mt-6 gap-2 font-bold" asChild>
                      <Link to="/products/bts4000">{t('home.heroCard.learnMore')} <ArrowRight className="w-4 h-4" /></Link>
                    </Button>
                  </div>
                  <div className="absolute -top-3 -right-3 px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-lg" style={{ background: 'linear-gradient(135deg, #00D4FF, #0099CC)' }}>500+ {t('home.heroCard.modelsBadge')}</div>
                  <div className="absolute -bottom-3 -left-3 px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-lg" style={{ background: 'linear-gradient(135deg, #00FF88, #00CC6A)' }}>28 {t('home.heroCard.yearsBadge')}</div>
                </div>
              </div>
            </div>

            {/* Stats bar */}
            <div className="reveal mt-16 rounded-2xl p-6" style={{ background: 'rgba(11,22,41,0.6)', backdropFilter: 'blur(16px)', border: '1px solid rgba(30,45,74,0.5)' }}>
              <div className="grid grid-cols-2 md:grid-cols-5 divide-x" style={{ divideColor: 'rgba(30,45,74,0.5)' }}>
                {stats.map((s, i) => <StatItem key={i} value={s.value} suffix={s.suffix} label={s.label} />)}
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none" style={{ background: 'linear-gradient(to bottom, transparent, #060D1F)' }} />
        </section>

        {/* ====== TRUSTED BY ====== */}
        <section style={{ background: '#0B1629', borderTop: '1px solid #1E2D4A', borderBottom: '1px solid #1E2D4A' }}>
          <div className="container py-4">
            <p className="text-center text-xs font-semibold mb-4 tracking-widest uppercase" style={{ color: '#6B7AA1' }}>
              {isZh ? '受全球领先实验室和企业信赖' : 'Trusted by Leading Labs & Manufacturers Worldwide'}
            </p>
          </div>
          <ClientMarquee />
        </section>

        {/* ====== PRODUCT SERIES ====== */}
        <section className="py-20" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="text-center mb-14 reveal">
              <Badge variant="cyan" className="mb-4 font-semibold">{isZh ? '核心产品系列' : 'Product Series'}</Badge>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('home.products.title')}</h2>
              <p className="text-base max-w-2xl mx-auto" style={{ color: '#8B9CC4' }}>{t('home.products.subtitle')}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productSeries.slice(0, 4).map((product, i) => (
                <div key={product.id} className="reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
                  <ProductCard product={product} isZh={isZh} />
                </div>
              ))}
            </div>
            <div className="text-center mt-10 reveal">
              <Button variant="ghost-cyan" size="lg" asChild className="gap-2 font-semibold">
                <Link to="/products">{t('home.products.viewAll')} <ArrowRight className="w-5 h-5" /></Link>
              </Button>
            </div>
          </div>
        </section>

        {/* ====== WHY NEWARE ====== */}
        <section className="py-20" style={{ background: 'linear-gradient(180deg, #060D1F 0%, #0B1629 100%)' }}>
          <div className="container">
            <div className="text-center mb-14 reveal">
              <Badge variant="green" className="mb-4 font-semibold">{isZh ? '为什么选择纽汶' : 'Why Neware'}</Badge>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('home.whyNeware.title')}</h2>
              <p className="text-base max-w-2xl mx-auto" style={{ color: '#8B9CC4' }}>{t('home.whyNeware.subtitle')}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {whyNewareItems.map((item, i) => (
                <WhyNewareCard key={item.title} icon={item.icon} title={item.title} desc={item.desc} color={item.color} delay={i * 0.07} />
              ))}
            </div>
          </div>
        </section>

        {/* ====== APPLICATIONS ====== */}
        <section className="py-20" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="text-center mb-14 reveal">
              <Badge variant="purple" className="mb-4 font-semibold">{isZh ? '应用领域' : 'Applications'}</Badge>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('home.applications.title')}</h2>
              <p className="text-base max-w-2xl mx-auto" style={{ color: '#8B9CC4' }}>{t('home.applications.subtitle')}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {apps.map((app, i) => (
                <ApplicationCard key={app.title} {...app} delay={i * 0.07} />
              ))}
            </div>
          </div>
        </section>

        {/* ====== TESTIMONIALS ====== */}
        <section className="py-20 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #060D1F 0%, #0B1629 100%)' }}>
          <div className="absolute rounded-full pointer-events-none" style={{ width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
          <div className="container relative z-10">
            <div className="text-center mb-14 reveal">
              <Badge variant="outline" className="mb-4 font-semibold border-[rgba(0,212,255,0.3)] text-[#00D4FF]">{isZh ? '客户心声' : 'Testimonials'}</Badge>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('home.testimonials.title')}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {testimonials.map((t, i) => (
                <div key={t.id} className="reveal rounded-2xl p-8" style={{ background: '#0B1629', border: '1px solid #1E2D4A', transitionDelay: `${i * 0.1}s` }}>
                  <div className="text-6xl font-black mb-4 leading-none" style={{ color: '#00D4FF', opacity: 0.2, fontFamily: "'Space Grotesk', sans-serif" }}>&ldquo;</div>
                  <p className="text-base leading-relaxed mb-6" style={{ color: '#C8D0E8' }}>{isZh ? t.quoteZh : t.quote}</p>
                  <div>
                    <div className="font-bold text-white text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t.author}</div>
                    <div className="text-sm mt-0.5" style={{ color: '#6B7AA1' }}>{t.title}<br />{t.affiliation}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====== GLOBAL REACH ====== */}
        <section className="py-20" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
              <div className="lg:col-span-2 reveal-left">
                <Badge variant="orange" className="mb-4 font-semibold"><MapPin className="w-3 h-3 mr-1" />{isZh ? '全球布局' : 'Global Presence'}</Badge>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? '150+国家 · 4大洲布局' : '150+ Countries · 4 Continents'}</h2>
                <p className="text-base leading-relaxed mb-6" style={{ color: '#8B9CC4' }}>
                  {isZh ? '从深圳总部到美国东西海岸、印度金奈、韩国首尔，纽汶在全球主要市场设有本地服务团队，快速响应客户需求。' : 'From Shenzhen HQ to US East & West Coast, Chennai, and Seoul — Neware has local service teams in every major market, ready to respond quickly.'}
                </p>
                <div className="space-y-3">
                  {[
                    { region: isZh ? '中国深圳（总部）' : 'Shenzhen, China (HQ)', color: '#00D4FF' },
                    { region: isZh ? '美国（东西海岸）' : 'USA (East & West Coast)', color: '#FF6B35' },
                    { region: isZh ? '印度金奈' : 'Chennai, India', color: '#00FF88' },
                    { region: isZh ? '韩国首尔' : 'Seoul, Korea', color: '#A78BFA' },
                  ].map((item) => (
                    <div key={item.region} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
                      <span className="text-sm font-medium text-white">{item.region}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-3 reveal-right">
                <WorldMap />
              </div>
            </div>
          </div>
        </section>

        {/* ====== CTA ====== */}
        <section className="py-20 relative overflow-hidden" style={{ background: 'linear-gradient(145deg, #0B1629 0%, #060D1F 100%)' }}>
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          <div className="absolute rounded-full pointer-events-none" style={{ width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
          <div className="container relative z-10">
            <div className="reveal rounded-3xl p-12 md:p-16 text-center max-w-3xl mx-auto" style={{ background: 'rgba(11,22,41,0.6)', backdropFilter: 'blur(20px)', border: '1px solid rgba(30,45,74,0.6)', boxShadow: '0 0 60px rgba(0,212,255,0.05)' }}>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 mx-auto" style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)' }}>
                <Battery className="w-8 h-8 text-[#00D4FF]" />
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('home.cta.title')}</h2>
              <p className="text-base max-w-xl mx-auto mb-8 leading-relaxed" style={{ color: '#8B9CC4' }}>{t('home.cta.subtitle')}</p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <Button size="xl" variant="primary" asChild className="gap-2 font-bold shadow-lg">
                  <Link to="/contact">{t('home.cta.button')} <ArrowRight className="w-5 h-5" /></Link>
                </Button>
                <Button size="xl" variant="ghost-cyan" asChild className="gap-2 font-semibold">
                  <Link to="/products">{t('home.hero.cta')} <ArrowRight className="w-5 h-5" /></Link>
                </Button>
              </div>
              <div className="flex flex-wrap justify-center gap-6">
                <a href={`mailto:${companyInfo.emails.sales}`} className="flex items-center gap-2 text-sm transition-colors hover:text-white" style={{ color: '#8B9CC4' }}>
                  <Mail className="w-4 h-4 text-[#00D4FF]" />{companyInfo.emails.sales}
                </a>
                <a href={`tel:${companyInfo.phones.china}`} className="flex items-center gap-2 text-sm transition-colors hover:text-white" style={{ color: '#8B9CC4' }}>
                  <Phone className="w-4 h-4 text-[#00D4FF]" />{companyInfo.phones.china}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
