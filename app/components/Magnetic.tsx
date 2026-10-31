'use client';

import type { ComponentPropsWithoutRef, ReactNode, Ref } from 'react';
import useMagnetic from './useMagnetic';

type TagName = 'a' | 'button' | 'div';

type MagneticProps<T extends TagName> = {
  as?: T;
  strength?: number;
  maxOffset?: number;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, 'children'>;

/**
 * Wraps a link/button/div with a subtle magnetic-hover pull toward the
 * cursor. No-ops on touch devices and when reduced motion is preferred
 * (see useMagnetic). Purely a hover affordance — never affects layout,
 * navigation or click behaviour.
 */
export default function Magnetic<T extends TagName = 'div'>({
  as,
  strength,
  maxOffset,
  children,
  ...rest
}: MagneticProps<T>) {
  const tag = as ?? 'div';
  const ref = useMagnetic<HTMLElement>(strength, maxOffset);

  if (tag === 'a') {
    return (
      <a ref={ref as unknown as Ref<HTMLAnchorElement>} {...(rest as ComponentPropsWithoutRef<'a'>)}>
        {children}
      </a>
    );
  }

  if (tag === 'button') {
    return (
      <button ref={ref as unknown as Ref<HTMLButtonElement>} {...(rest as ComponentPropsWithoutRef<'button'>)}>
        {children}
      </button>
    );
  }

  return (
    <div ref={ref as unknown as Ref<HTMLDivElement>} {...(rest as ComponentPropsWithoutRef<'div'>)}>
      {children}
    </div>
  );
}
