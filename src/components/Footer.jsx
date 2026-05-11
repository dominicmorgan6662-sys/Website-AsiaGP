import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, Phone } from 'lucide-react';
import { companyInfo } from '../data/neware';
import SEO from './seo/SEO';

export default function Footer() {
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';

  const footerLinks = {
    products: [
      { label: isZh ? 'BTS4000系列' : 'BTS4000 Series', to: '/products/bts4000' },
      { label: isZh ? 'BTS9000系列' : 'BTS9000 Series', to: '/products/bts9000' },
      { label: isZh ? 'IGBT系列' : 'IGBT Series', to: '/products/igbt' },
      { label: isZh ? 'BTS8000系列' : 'BTS8000 Series', to: '/products/bts8000' },
      { label: isZh ? 'CE6000系列' : 'CE6000 Series', to: '/products/ce6000' },
      { label: isZh ? '温控箱' : 'Chambers', to: '/chamber' },
      { label: isZh ? '配件夹具' : 'Accessories', to: '/accessories' },
      { label: isZh ? '全部产品' : 'All Products', to: '/products' },
    ],
    resources: [
      { label: isZh ? '软件下载' : 'Software Downloads', to: '/support' },
      { label: isZh ? '视频教程' : 'Video Tutorials', to: '/video-tutorials' },
      { label: isZh ? '新闻动态' : 'News & Articles', to: '/news' },
      { label: isZh ? '常见问题' : 'FAQ', to: '/support' },
    ],
    company: [
      { label: isZh ? '关于我们' : 'About', to: '/about' },
      { label: isZh ? '解决方案' : 'Solutions', to: '/solutions' },
      { label: isZh ? '联系我们' : 'Contact', to: '/contact' },
    ],
  };

  return (
    <>
      <SEO noIndex />
      <footer style={{ background: '#060D1F', borderTop: '1px solid #1E2D4A' }}>
        <div className="container py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm text-[#060D1F] flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #00D4FF 0%, #0099CC 100%)', boxShadow: '0 0 20px rgba(0,212,255,0.3)' }}>
                  NW
                </div>
                <div>
                  <div className="font-bold text-white text-lg leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>NEWARE</div>
                  <div className="text-[#6B7AA1] text-xs font-medium">{isZh ? '电池测试设备' : 'Battery Testers'}</div>
                </div>
              </div>
              <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: '#8892B4' }}>
                {isZh ? '自1998年以来，为全球研究人员、制造商和电动车企业提供可靠的电池测试解决方案。总部位于深圳。' : 'Since 1998, providing reliable battery testing solutions to researchers, manufacturers, and EV makers worldwide. HQ in Shenzhen.'}
              </p>
              <div className="space-y-2.5">
                <a href={`mailto:${companyInfo.emails.sales}`} className="flex items-center gap-2.5 text-sm transition-colors hover:text-white" style={{ color: '#8892B4' }}>
                  <Mail className="w-3.5 h-3.5 text-[#00D4FF] flex-shrink-0" />{companyInfo.emails.sales}
                </a>
                <a href={`tel:${companyInfo.phones.china}`} className="flex items-center gap-2.5 text-sm transition-colors hover:text-white" style={{ color: '#8892B4' }}>
                  <Phone className="w-3.5 h-3.5 text-[#00D4FF] flex-shrink-0" />{companyInfo.phones.china}
                </a>
              </div>
            </div>

            {/* Products */}
            <div>
              <h4 className="font-bold text-white text-sm mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? '产品中心' : 'Products'}</h4>
              <nav className="flex flex-col gap-2.5">
                {footerLinks.products.map((link) => (
                  <Link key={link.to} to={link.to} className="text-sm transition-colors hover:text-[#00D4FF]" style={{ color: '#8892B4' }}>{link.label}</Link>
                ))}
              </nav>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-bold text-white text-sm mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? '资源下载' : 'Resources'}</h4>
              <nav className="flex flex-col gap-2.5">
                {footerLinks.resources.map((link) => (
                  <Link key={link.label} to={link.to} className="text-sm transition-colors hover:text-[#00D4FF]" style={{ color: '#8892B4' }}>{link.label}</Link>
                ))}
              </nav>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold text-white text-sm mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{isZh ? '公司' : 'Company'}</h4>
              <nav className="flex flex-col gap-2.5">
                {footerLinks.company.map((link) => (
                  <Link key={link.to} to={link.to} className="text-sm transition-colors hover:text-[#00D4FF]" style={{ color: '#8892B4' }}>{link.label}</Link>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t" style={{ borderColor: 'rgba(30,45,74,0.6)' }}>
          <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-xs" style={{ color: '#6B7AA1' }}>
              <span>&copy; {new Date().getFullYear()} Neware Technology Limited</span>
              <span>|</span>
              <span>{isZh ? '版权所有' : 'All rights reserved'}</span>
            </div>
            <div className="flex items-center gap-4 text-xs" style={{ color: '#6B7AA1' }}>
              <span>{companyInfo.phones.china}</span>
              <span>|</span>
              <span>{companyInfo.phones.usaCanada}</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
