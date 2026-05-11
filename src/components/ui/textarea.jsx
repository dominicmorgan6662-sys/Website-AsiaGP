import { cn } from '@/lib/utils';

function Textarea({ className, ...props }) {
  return (
    <textarea
      className={cn(
        'flex min-h-[120px] w-full rounded-lg border border-[#1E2D4A] bg-[#0B1629]',
        'px-4 py-3 text-sm text-[#F0F4FF] placeholder:text-[#4A5A7A]',
        'transition-colors duration-200 resize-y',
        'focus:outline-none focus:ring-2 focus:ring-[#00D4FF] focus:border-[#00D4FF]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
