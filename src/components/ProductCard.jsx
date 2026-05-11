import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

export default function ProductCard({ product, isZh }) {
  const { t } = useTranslation();
  const {
    id,
    name,
    tagline,
    taglineZh,
    label,
    labelColor,
    color,
    description,
    descriptionZh,
    specs,
    tags,
  } = product;

  return (
    <Link
      to={`/products/${id}`}
      className="group block rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        background: '#0B1629',
        border: '1px solid #1E2D4A',
        boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
      }}
    >
      {/* Accent bar */}
      <div
        className="h-1 w-full transition-all duration-300 group-hover:h-1.5"
        style={{ background: color || '#00D4FF' }}
      />

      <div className="p-6">
        {/* Label */}
        {label && (
          <Badge
            variant="default"
            className="mb-4 text-[10px] font-bold tracking-wider"
            style={{
              background: `${labelColor || '#00D4FF'}15`,
              color: labelColor || '#00D4FF',
              border: `1px solid ${labelColor || '#00D4FF'}30`,
            }}
          >
            {label}
          </Badge>
        )}

        {/* Name & Tagline */}
        <div className="mb-4">
          <h3
            className="text-white font-bold text-xl mb-1 group-hover:text-[#00D4FF] transition-colors"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {name}
          </h3>
          <p
            className="text-sm font-medium"
            style={{ color: color || '#00D4FF' }}
          >
            {isZh ? taglineZh : tagline}
          </p>
        </div>

        {/* Description */}
        <p
          className="text-sm leading-relaxed mb-5 line-clamp-3"
          style={{ color: 'rgba(139,156,196,0.85)' }}
        >
          {isZh ? (descriptionZh || description) : description}
        </p>

        {/* Key Specs */}
        {specs && (
          <div className="grid grid-cols-2 gap-2 mb-5">
            {Object.entries(specs).slice(0, 4).map(([key, val]) => (
              <div key={key} className="flex flex-col">
                <span className="text-[10px] uppercase tracking-wider mb-0.5" style={{ color: '#4A5A7A' }}>
                  {key === 'accuracy' ? t('home.heroCard.accuracy') :
                   key === 'voltage' ? t('home.heroCard.voltage') :
                   key === 'current' ? t('home.heroCard.current') :
                   key === 'channels' ? t('home.heroCard.channels') :
                   key === 'dataFrequency' ? t('home.heroCard.dataFreq') :
                   key === 'ranges' ? t('home.heroCard.ranges', 'Ranges') : key}
                </span>
                <span className="text-xs font-semibold text-white font-mono" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {val}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                style={{
                  background: 'rgba(30,45,74,0.5)',
                  color: '#8B9CC4',
                  border: '1px solid #1E2D4A',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <div
          className="flex items-center gap-1.5 text-sm font-semibold group-hover:gap-2.5 transition-all duration-200"
          style={{ color: color || '#00D4FF' }}
        >
          <span>{t('home.heroCard.learnMore')}</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}
