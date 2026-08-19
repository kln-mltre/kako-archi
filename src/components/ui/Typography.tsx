import React from 'react';
import clsx from 'clsx';
import styles from './Typography.module.css';

type Variant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'small';
type Weight = 'regular' | 'medium' | 'semibold' | 'bold';
type Align = 'left' | 'center' | 'right';
type Color = 'primary' | 'secondary' | 'tertiary' | 'inherit';

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: Variant;
  weight?: Weight;
  align?: Align;
  color?: Color;
  children: React.ReactNode;
  as?: React.ElementType;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  weight = 'regular',
  align = 'left',
  color = 'primary',
  children,
  className,
  as,
  ...props
}) => {
  const Component = as || (variant.startsWith('h') ? variant : variant === 'small' ? 'small' : 'p') as React.ElementType;

  return (
    <Component
      className={clsx(
        styles.typography,
        styles[variant],
        styles[`weight-${weight}`],
        styles[`align-${align}`],
        styles[`color-${color}`],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};
