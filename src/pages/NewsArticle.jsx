import { useRef, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/seo/SEO';

const articles = {
  'how-to-connect-chamber-with-bts4000': {
    title: 'How to Connect Environment Test Chamber with Neware BTS4000',
    titleZh: '纽汶官方指南：如何连接温控箱与BTS4000',
    date: '2025-03-15',
    category: 'Integration Guide',
    categoryZh: '集成指南',
    author: 'Neware Technical Team',
    content: `This guide covers the complete process of connecting Neware environment test chambers to the BTS4000 series battery testers.

**1. Hardware Connection**

Connect the chamber to the BTS4000 tester using the RS485 communication cable (included with chamber purchase):

- Connect the RS485 terminals: A+ to A+, B- to B- (polarity matters)
- Connect the 24V DC power supply for the chamber interface module
- Ground both equipment to a common earth point

**2. Communication Settings**

Configure the communication parameters in BTS8.0 software:
- Baud rate: 9600 (default)
- Data bits: 8, Stop bits: 1, Parity: None
- Address: Set chamber address (1-16) using the rotary switch on the chamber interface

**3. Software Configuration**

In BTS8.0:
1. Go to Settings > Chamber Settings
2. Enable chamber control
3. Set temperature limits (safety)
4. Configure ramp rate and soak duration

**4. Creating Temperature Profiles**

Create combined test procedures that control both electrical cycling and temperature conditions:
- Temperature step programming
- Thermal ramp rates up to 5C/min
- Soak periods with tolerance settings
- Emergency shutdown conditions

**5. Safety Notes**

- Always set overtemperature limits before starting
- Ensure ventilation is adequate for chamber heat dissipation
- Perform regular calibration of temperature sensors`,
    contentZh: `本指南涵盖将纽汶环境试验箱连接到BTS4000系列电池测试仪的完整过程。

**1. 硬件连接**

使用RS485通信电缆（随箱购买）将试验箱连接到BTS4000测试仪：

- 连接RS485端子：A+接A+，B-接B-（极性很重要）
- 连接试验箱接口模块的24V直流电源
- 将两个设备接地到公共接地点

**2. 通信设置**

在BTS8.0软件中配置通信参数：
- 波特率：9600（默认）
- 数据位：8，停止位：1，奇偶校验：无
- 地址：使用试验箱接口上的旋转开关设置（1-16）

**3. 软件配置**

在BTS8.0中：
1. 进入设置 > 试验箱设置
2. 启用试验箱控制
3. 设置温度限制（安全）
4. 配置升降温速率和保温时间

**4. 创建温度程序**

创建同时控制电化学循环和温度条件的组合测试程序：
- 温度步进编程
- 升降温速率高达5C/分钟
- 带公差设置的保温时间
- 紧急关机条件

**5. 安全注意事项**

- 启动前始终设置过温限制
- 确保通风足以散热
- 定期校准温度传感器`,
  },
};

const defaultArticle = {
  title: 'Article Coming Soon',
  titleZh: '文章即将发布',
  date: '2025-01-01',
  category: 'Article',
  categoryZh: '文章',
  author: 'Neware Technical Team',
  content: 'This article is being prepared. Please check back soon or contact our technical team for immediate assistance.',
  contentZh: '本文正在准备中。请稍后再来，或联系我们的技术团队获取即时帮助。',
};

export default function NewsArticle() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const isZh = i18n.language === 'zh';
  const article = articles[slug] || { ...defaultArticle, slug };

  return (
    <>
      <SEO
        title={isZh ? article.titleZh : article.title}
        description={isZh ? article.titleZh : article.title}
        canonical={`https://newarebattery.com/news/${slug}`}
      />
      <main className="flex-1" style={{ background: '#060D1F' }}>
        <section className="py-16">
          <div className="container max-w-3xl">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-8 text-sm" style={{ color: '#6B7AA1' }}>
              <Link to="/" className="hover:text-[#00D4FF] transition-colors">{isZh ? '首页' : 'Home'}</Link>
              <span>/</span>
              <Link to="/news" className="hover:text-[#00D4FF] transition-colors">{isZh ? '新闻动态' : 'News'}</Link>
              <span>/</span>
              <span style={{ color: '#8B9CC4' }}>{isZh ? article.categoryZh : article.category}</span>
            </div>

            <Badge className="mb-4" style={{ background: 'rgba(0,212,255,0.1)', color: '#00D4FF', border: '1px solid rgba(0,212,255,0.2)' }}>
              {isZh ? article.categoryZh : article.category}
            </Badge>

            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {isZh ? article.titleZh : article.title}
            </h1>

            <div className="flex items-center gap-4 mb-8 text-sm" style={{ color: '#6B7AA1' }}>
              <span>{article.author}</span>
              <span>|</span>
              <span>{article.date}</span>
            </div>

            <div className="rounded-2xl p-8" style={{ background: '#0B1629', border: '1px solid #1E2D4A' }}>
              <div className="prose-custom">
                {(isZh ? article.contentZh : article.content).split('\n\n').map((para, i) => {
                  if (para.startsWith('**') && para.endsWith('**')) {
                    return <h2 key={i} className="text-xl font-bold text-white mt-6 mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{para.replace(/\*\*/g, '')}</h2>;
                  }
                  if (para.startsWith('**')) {
                    return <h3 key={i} className="text-lg font-bold text-white mt-4 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{para.replace(/\*\*/g, '')}</h3>;
                  }
                  if (para.match(/^\d+\./)) {
                    return <p key={i} className="text-base leading-relaxed mb-2" style={{ color: '#C8D0E8' }}>
                      {para.split('\n').map((line, j) => (
                        <span key={j}>
                          {line.match(/^\d+\./) ? <strong className="text-white">{line}</strong> : line}
                          {j < para.split('\n').length - 1 && <br />}
                        </span>
                      ))}
                    </p>;
                  }
                  return <p key={i} className="text-base leading-relaxed mb-4" style={{ color: '#8B9CC4' }}>{para}</p>;
                })}
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-sm mb-4" style={{ color: '#6B7AA1' }}>{isZh ? '还有其他问题？' : 'Have more questions?'}</p>
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all" style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)' }}>
                {isZh ? '联系技术支持' : 'Contact Technical Support'} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
