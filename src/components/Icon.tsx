import type { SVGProps } from 'react';

/** Icon ids available in /public/icons.svg. */
export type IconName =
  | 'mail'
  | 'lock'
  | 'user'
  | 'phone'
  | 'eye'
  | 'eye-off'
  | 'arrow-left'
  | 'arrow-right'
  | 'check'
  | 'check-circle'
  | 'sparkles'
  | 'brush'
  | 'globe'
  | 'search'
  | 'heart'
  | 'heart-filled'
  | 'cart'
  | 'home'
  | 'grid'
  | 'star'
  | 'star-filled'
  | 'plus'
  | 'minus'
  | 'filter'
  | 'chevron-down'
  | 'chevron-right'
  | 'settings'
  | 'bell'
  | 'map-pin'
  | 'trash'
  | 'upload'
  | 'camera'
  | 'x'
  | 'menu'
  | 'edit'
  | 'logout'
  | 'store'
  | 'package';

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  /** Square size in px. */
  size?: number;
}

/**
 * Renders an icon from the SVG sprite. Color and stroke are inherited via
 * `currentColor`, so set the icon's color through CSS on a parent.
 */
export function Icon({ name, size = 20, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} aria-hidden="true" focusable="false" {...rest}>
      <use href={`/icons.svg#${name}`} />
    </svg>
  );
}
