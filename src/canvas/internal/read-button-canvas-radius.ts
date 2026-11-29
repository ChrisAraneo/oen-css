import type { BrowserView } from '../types/browser-view.ts';
import { toButtonCanvasRadius } from './to-button-canvas-radius.ts';

export const readButtonCanvasRadius = (
  view: BrowserView,
  host: HTMLElement,
): number =>
  toButtonCanvasRadius(
    view.getComputedStyle(host).borderTopLeftRadius,
    host.clientWidth,
  );
