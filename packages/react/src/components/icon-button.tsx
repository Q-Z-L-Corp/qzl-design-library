"use client";

import React from 'react';
import { mergeClasses } from '@qzlcorp/core';

/** Supported icon button target sizes. */
export type IconButtonSize = 'md' | 'lg';

/** Props for {@link IconButton}, in addition to HTML button attributes. */
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name applied as the button's `aria-label`. */
  label: string;
  /**
   * Visual treatment of the button.
   * @default 'neutral'
   */
  variant?: 'neutral' | 'primary' | 'danger';
  /**
   * Target size of the icon button.
   * @default 'md'
   */
  size?: IconButtonSize;
}

/**
 * Renders a button whose accessible name is supplied separately from its content.
 * Its HTML `type` defaults to `button`.
 *
 * @example
 * ```tsx
 * <IconButton label="Close" onClick={close}>×</IconButton>
 * ```
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({
  label,
  variant = 'neutral',
  size = 'md',
  className,
  type = 'button',
  ...props
}: IconButtonProps, ref) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      className={mergeClasses('qzl-icon-button', `qzl-icon-button--${variant}`, `qzl-icon-button--${size}`, className)}
      {...props}
    />
  );
});
