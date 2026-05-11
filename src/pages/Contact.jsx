import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MessageCircle, Send, CheckCircle2, ArrowRight } from 'lucide-react';
import { companyInfo } from '../data/neware';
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

export default function Contact() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';
  const containerRef = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', company: '', country: '', products: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', company: '', country: '', products: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const offices = [
    { region: 'chinaHQ', phone: companyInfo.phones.china, color: '#00D4FF' },
    { region: 'usaCanada', phone: companyInfo.phones.usaCanada, color: '#FF6B35' },
    { region: 'india', phone: companyInfo.phones.india, color: '#00FF88' },
    { region: 'korea', phone: companyInfo.phones.korea, color: '#A78BFA' },
  ];

  return (
    <>
      <SEO
        title="Contact Neware — Get a Quote"
        description="Contact Neware Technology Limited. Talk to our application engineers about BTS4000, BTS9000, IGBT, BTS8000 battery testers. Sales: chris@batterycyclers.com. Global offices in China, USA, India, Korea."
        canonical="https://newarebattery.com/contact"
      />
      <main ref={containerRef} className="flex-1" style={{ background: '#060D1F' }}>
        {/* Hero */}
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(145deg, #0B1629 0%, #060D1F 100%)' }}>
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(0,212,255,0.06), transparent 60%)' }} />
          <div className="container relative z-10 text-center">
            <Badge variant="cyan" className="mb-4 font-semibold">{isZh ? '联系我们' : 'Contact'}</Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('contact.title')}</h1>
            <p className="text-base max-w-2xl mx-auto" style={{ color: '#8B9CC4' }}>{t('contact.subtitle')}</p>
          </div>
        </section>

        {/* Contact */}
        <section className="py-16" style={{ background: '#060D1F' }}>
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              {/* Form */}
              <div className="lg:col-span-3">
                <div className="reveal rounded-2xl p-8" style={{ background: '#0B1629', border: '1px solid #1E2D4A' }}>
                  <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? '发送消息' : 'Send a Message'}</h2>
                  {status === 'success' ? (
                    <div className="text-center py-12">
                      <CheckCircle2 className="w-16 h-16 text-[#00FF88] mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-white mb-2">{isZh ? '消息已发送！' : 'Message Sent!'}</h3>
                      <p className="text-base" style={{ color: '#8B9CC4' }}>{isZh ? '我们的团队将在24小时内回复您。' : "We'll respond within 24 hours."}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-1.5 block" style={{ color: '#8B9CC4' }}>{t('contact.form.name')} *</label>
                          <Input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder={isZh ? '张三' : 'John Smith'} />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1.5 block" style={{ color: '#8B9CC4' }}>{t('contact.form.email')} *</label>
                          <Input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="john@company.com" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-1.5 block" style={{ color: '#8B9CC4' }}>{t('contact.form.company')}</label>
                          <Input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder={isZh ? 'ABC公司' : 'ABC Corp'} />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-1.5 block" style={{ color: '#8B9CC4' }}>{t('contact.form.country')}</label>
                          <Input value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} placeholder={isZh ? '中国' : 'United States'} />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block" style={{ color: '#8B9CC4' }}>{t('contact.form.products')}</label>
                        <Input value={form.products} onChange={e => setForm({ ...form, products: e.target.value })} placeholder={isZh ? 'BTS4000, BTS9000...' : 'BTS4000, BTS9000...'} />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block" style={{ color: '#8B9CC4' }}>{t('contact.form.message')} *</label>
                        <Textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder={isZh ? '请描述您的测试需求...' : 'Please describe your testing requirements...'} />
                      </div>
                      {status === 'error' && (
                        <p className="text-sm" style={{ color: '#FF4444' }}>{isZh ? '发送失败，请重试或直接发邮件。' : 'Failed to send. Please try again or email us directly.'}</p>
                      )}
                      <Button type="submit" variant="primary" size="lg" className="w-full gap-2 font-bold" disabled={status === 'sending'}>
                        <Send className="w-5 h-5" />
                        {status === 'sending' ? (isZh ? '发送中...' : 'Sending...') : t('contact.form.submit')}
                      </Button>
                    </form>
                  )}
                </div>
              </div>

              {/* Offices */}
              <div className="lg:col-span-2">
                <div className="reveal">
                  <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{t('contact.offices')}</h2>
                  <div className="space-y-4 mb-6">
                    {offices.map((office) => (
                      <div key={office.region} className="rounded-xl p-4" style={{ background: '#0B1629', border: `1px solid ${office.color}20` }}>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 rounded-full" style={{ background: office.color }} />
                          <span className="text-sm font-bold text-white">{t(`contact.${office.region}`)}</span>
                        </div>
                        <a href={`tel:${office.phone}`} className="flex items-center gap-2 text-sm transition-colors hover:text-white pl-4" style={{ color: '#8B9CC4' }}>
                          <Phone className="w-3 h-3" style={{ color: office.color }} />{office.phone}
                        </a>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3">
                    <a href={`mailto:${companyInfo.emails.sales}`} className="flex items-center gap-3 p-4 rounded-xl transition-all duration-200" style={{ background: '#0B1629', border: '1px solid #1E2D4A' }}>
                      <Mail className="w-5 h-5 text-[#00D4FF]" />
                      <div>
                        <div className="text-xs font-semibold text-white">{isZh ? '销售咨询' : 'Sales'}</div>
                        <div className="text-xs" style={{ color: '#6B7AA1' }}>{companyInfo.emails.sales}</div>
                      </div>
                    </a>
                    <a href={`mailto:${companyInfo.emails.support}`} className="flex items-center gap-3 p-4 rounded-xl transition-all duration-200" style={{ background: '#0B1629', border: '1px solid #1E2D4A' }}>
                      <MessageCircle className="w-5 h-5 text-[#00FF88]" />
                      <div>
                        <div className="text-xs font-semibold text-white">{isZh ? '技术支持' : 'Tech Support'}</div>
                        <div className="text-xs" style={{ color: '#6B7AA1' }}>{companyInfo.emails.support}</div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
