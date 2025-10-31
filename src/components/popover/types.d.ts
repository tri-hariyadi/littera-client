import { ReactNode } from 'react';

export interface IPopoverCustomPosition {
  top: number;
  left: number;
  bottom: number;
  right: number;
  height: number;
  width: number;
}

export interface IPopoverProps {
  children?: ReactNode;
  content?: ReactNode | string;
  placement?: 'top' | 'right' | 'bottom' | 'left';
  className?: string;
  showOnClick?: boolean;
}

export interface IPopoverRef {
  toggle: (
    value: boolean | ((value: boolean) => boolean),
    position?: IPopoverCustomPosition,
    content?: ReactNode | string
  ) => void;
}
