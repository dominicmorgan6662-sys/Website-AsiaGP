import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const separatorVariants = cva('', {
  variants: {
    orientation: {
      horizontal: 'h-px w-full',
      vertical: 'h-full w-px',
    },
    variant: {
      default: 'bg-[#1E2D4A]',
      subtle: 'bg-[rgba(30,45,74,0.4)]',
      cyan: 'bg-[rgba(0,212,255,0.2)]',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
    variant: 'default',
  },
});

function Separator({ className, orientation = 'horizontal', variant, ...props }) {
  return (
    <div
      role="separator"
      className={cn(separatorVariants({ orientation, variant }), className)}
      {...props}
    />
  );
}

export { Separator };
