import { cloneElement, isValidElement } from 'react';

export function slotClone(element, { className, style, ...restProps }) {
  if (!isValidElement(element)) return null;
  return cloneElement(element, {
    className: [element.props.className, className].filter(Boolean).join(' ') || undefined,
    style: { ...(element.props.style || {}), ...(style || {}) },
    ...restProps,
  });
}
