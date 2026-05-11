import { cn } from '@/lib/utils';

function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        'flex h-10 w-full rounded-lg border border-[#1E2D4A] bg-[#0B1629]',
        'px-4 py-2 text-sm text-[#F0F4FF] placeholder:text-[#4A5A7A]',
        'transition-colors duration-200',
        'focus:outline-none focus:ring-2 focus:ring-[#00D4FF] focus:border-[#00D4FF]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  );
}

export { Input };
