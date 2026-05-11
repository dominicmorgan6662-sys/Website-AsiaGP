import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronDown, HelpCircle, Mail, Phone, MessageCircle, Send, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { faqItems, companyInfo } from '../data/products';

export default function FAQ() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const quickLinks = [
    {
      icon: Mail,
      label: isZh ? '邮件咨询' : 'Email Us',
      href: `mailto:${companyInfo.email}`,
      color: '#1E3A5F'
    },
    {
      icon: Phone,
      label: isZh ? '电话咨询' : 'Call Us',
      href: `tel:${companyInfo.phone}`,
      color: '#2E7D32'
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      href: `https://wa.me/${companyInfo.whatsapp.replace(/\s/g, '').replace('+', '')}`,
      color: '#25D366'
    },
    {
      icon: Send,
      label: isZh ? '在线留言' : 'Online Form',
      href: '/contact',
      color: '#E87722'
    }
  ];

  return (
    <main className="bg-surface">
      {/* ===== PAGE HERO ===== */}
      <section
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #1E3A5F 0%, #0F1E30 100%)',
          paddingTop: '4rem',
          paddingBottom: '4rem'
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}
        />
        <div className="container relative text-center">
          <Badge className="mb-4 bg-white/10 text-white border-white/20 font-semibold">
            <HelpCircle className="w-3 h-3 mr-1" />
            FAQ
          </Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            {isZh ? '常见问题' : 'Frequently Asked Questions'}
          </h1>
          <p className="text-white/70 text-base max-w-2xl mx-auto">
            {isZh
              ? '关于产品、订单、付款方式等问题，您可能在这里找到答案'
              : 'Find answers about our products, orders, payment methods, certifications, and more'}
          </p>
        </div>
      </section>

      {/* ===== QUICK CONTACT LINKS ===== */}
      <section className="py-10 bg-white border-b border-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {quickLinks.map((link, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-auto py-5 flex-col gap-2 border-2 hover:shadow-md transition-all"
                style={{ borderColor: `${link.color}30` }}
                asChild
              >
                <a href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  <link.icon className="w-6 h-6" style={{ color: link.color }} />
                  <span className="text-sm font-semibold">{link.label}</span>
                </a>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ LIST ===== */}
      <section className="py-12">
        <div className="container">
          <div className="max-w-3xl mx-auto space-y-4">
            {faqItems.map((faq) => (
              <Card
                key={faq.id}
                className="border-0 shadow-card overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-surface/50 transition-colors"
                >
                  <span className="font-semibold text-foreground text-sm md:text-base">
                    {isZh ? faq.questionZh : faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground transition-transform duration-200 flex-shrink-0 ${
                      openId === faq.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openId === faq.id && (
                  <CardContent className="pt-0 pb-5 px-5">
                    <p className="text-muted-foreground text-sm leading-relaxed border-t border-border pt-4">
                      {isZh ? faq.answerZh : faq.answer}
                    </p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STILL HAVE QUESTIONS CTA ===== */}
      <section className="py-12 bg-white">
        <div className="container">
          <Card
            className="border-0 max-w-3xl mx-auto overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1E3A5F, #0F1E30)',
              boxShadow: '0 12px 40px rgba(30,58,95,0.2)'
            }}
          >
            <CardContent className="p-8 md:p-12 text-center">
              <HelpCircle className="w-12 h-12 text-accent mx-auto mb-4 opacity-90" />
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-3">
                {isZh ? '还有其他问题？' : 'Still Have Questions?'}
              </h2>
              <p className="text-white/70 mb-6 max-w-lg mx-auto">
                {isZh
                  ? '我们的团队随时为您解答任何关于产品、订单和技术规格的问题'
                  : 'Our team is ready to answer any questions about products, orders, and technical specifications'}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button
                  size="lg"
                  variant="accent"
                  asChild
                  className="gap-2 shadow-lg shadow-accent/15"
                >
                  <Link to="/contact">
                    {isZh ? '联系我们' : 'Contact Us'}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="accent-outline"
                  className="gap-2 border-white/20 text-white hover:bg-white/10"
                  asChild
                >
                  <a href={`mailto:${companyInfo.email}`}>
                    <Mail className="w-4 h-4" />
                    {companyInfo.email}
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
