import { cloneElement, isValidElement } from 'react';
import { cva } from 'class-variance-authority';
import { slotClone } from '@/lib/slot';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        primary: [
          'bg-[#00D4FF] text-[#060D1F] hover:bg-[#00BCE0] active:bg-[#00A8CC]',
          'shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)]',
        ].join(' '),
        'ghost-cyan': [
          'bg-transparent text-[#00D4FF] border border-[rgba(0,212,255,0.4)]',
          'hover:bg-[rgba(0,212,255,0.1)] hover:border-[#00D4FF]',
        ].join(' '),
        outline: [
          'bg-transparent text-[#F0F4FF] border border-[#1E2D4A]',
          'hover:border-[rgba(0,212,255,0.5)] hover:bg-[rgba(255,255,255,0.04)]',
        ].join(' '),
        green: [
          'bg-[#00FF88] text-[#060D1F] hover:bg-[#00E077] active:bg-[#00CC6A]',
          'shadow-[0_0_20px_rgba(0,255,136,0.25)]',
        ].join(' '),
        surface: [
          'bg-[#101F3C] text-[#8B9CC4] border border-[#1E2D4A]',
          'hover:bg-[#1E2D4A] hover:text-[#F0F4FF] hover:border-[rgba(0,212,255,0.3)]',
        ].join(' '),
        orange: [
          'bg-[#FF6B35] text-white hover:bg-[#E85A27] active:bg-[#D14E1C]',
        ].join(' '),
        ghost: [
          'bg-transparent text-[#8B9CC4] hover:text-[#F0F4FF] hover:bg-[rgba(255,255,255,0.06)]',
        ].join(' '),
        link: [
          'text-[#00D4FF] underline-offset-4 hover:underline hover:opacity-85',
        ].join(' '),
        destructive: [
          'bg-[#FF4444] text-white hover:bg-[#FF2222]',
        ].join(' '),
      },
      size: {
        sm: 'h-8 px-3 text-xs rounded-md',
        default: 'h-10 px-5 text-sm rounded-lg',
        lg: 'h-12 px-8 text-base rounded-xl',
        xl: 'h-14 px-10 text-lg rounded-xl',
        icon: 'h-10 w-10 rounded-lg',
        'icon-sm': 'h-8 w-8 rounded-md',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

function Button({ className, variant, size, asChild = false, children, ...props }) {
  const classes = buttonVariants({ variant, size, className });

  if (asChild && isValidElement(children)) {
    return slotClone(children, { className: classes, ...props });
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export { Button, buttonVariants };
