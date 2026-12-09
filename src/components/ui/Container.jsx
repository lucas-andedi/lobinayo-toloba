import { cn } from '@/lib/utils';

export function Container({ className, children, as: Comp = 'div', ...props }) {
  return (
    <Comp className={cn('container-x', className)} {...props}>
      {children}
    </Comp>
  );
}

export default Container;
