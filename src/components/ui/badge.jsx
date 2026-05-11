import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: [
          'border-[rgba(0,212,255,0.3)] bg-[rgba(0,212,255,0.1)] text-[#00D4FF]',
        ].join(' '),
        cyan: [
          'border-[rgba(0,212,255,0.4)] bg-[rgba(0,212,255,0.15)] text-[#00D4FF]',
          'shadow-[0_0_8px_rgba(0,212,255,0.15)]',
        ].join(' '),
        green: [
          'border-[rgba(0,255,136,0.3)] bg-[rgba(0,255,136,0.1)] text-[#00FF88]',
        ].join(' '),
        orange: [
          'border-[rgba(255,107,53,0.3)] bg-[rgba(255,107,53,0.1)] text-[#FF6B35]',
        ].join(' '),
        purple: [
          'border-[rgba(167,139,250,0.3)] bg-[rgba(167,139,250,0.1)] text-[#A78BFA]',
        ].join(' '),
        outline: [
          'border-[#1E2D4A] bg-transparent text-[#8B9CC4]',
          'hover:border-[rgba(0,212,255,0.4)] hover:text-[#00D4FF]',
        ].join(' '),
        solid: [
          'border-0 bg-[#101F3C] text-[#8B9CC4]',
        ].join(' '),
        // For light backgrounds (e.g. inside cards)
        light: [
          'border-[rgba(30,58,95,0.3)] bg-[rgba(30,58,95,0.08)] text-[#1E3A5F]',
        ].join(' '),
      },
      size: {
        sm: 'px-2 py-0 text-[10px]',
        default: 'px-2.5 py-0.5 text-xs',
        lg: 'px-3 py-1 text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

function Badge({ className, variant, size, ...props }) {
  return (
    <div className={cn(badgeVariants({ variant, size, className }))} {...props} />
  );
}

export { Badge, badgeVariants };
