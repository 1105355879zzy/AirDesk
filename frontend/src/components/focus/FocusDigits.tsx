import { StarDigits } from '../StarField';
import type { FocusSceneId } from './types';

// The observatory lettering uses a 10 × 16 grid. Shared stems keep each
// digit the same width when the timer changes, including across an hour.
const glyphs: Record<string, string> = {
  '0': 'M2 0H8V1H9V2H10V14H9V15H8V16H2V15H1V14H0V2H1V1H2Z',
  '1': 'M1 3H3V2H4V1H5V0H6V16',
  '2': 'M0 3V2H1V1H2V0H8V1H9V2H10V6H9V7H8V8H7V9H5V10H4V11H3V12H2V13H1V14H0V16H10',
  '3': 'M0 0H10V1H9V2H8V3H7V4H6V5H5V6H4V7H8V8H9V9H10V14H9V15H8V16H2V15H1V14H0V13',
  '4': 'M8 16V0H7V1H6V3H5V4H4V6H3V7H2V9H1V10H0V11H10',
  '5': 'M10 0H0V7H8V8H9V9H10V14H9V15H8V16H2V15H1V14H0V13',
  '6': 'M8 0H5V1H3V2H2V3H1V5H0V14H1V15H2V16H8V15H9V14H10V9H9V8H8V7H2V8H1V9H0',
  '7': 'M0 0H10V2H9V4H8V6H7V8H6V10H5V12H4V14H3V16',
  '8': 'M2 8H1V7H0V2H1V1H2V0H8V1H9V2H10V7H9V8H2V9H1V10H0V14H1V15H2V16H8V15H9V14H10V10H9V9H8V8',
  '9': 'M2 16H5V15H7V14H8V13H9V11H10V2H9V1H8V0H2V1H1V2H0V7H1V8H2V9H8V8H9V7H10',
  ':': 'M0 5H.5 M0 11H.5',
};
export function PixelDigits({ value }: { value: string }) {
  let width = 0;
  const marks = Array.from(value, (ch, index) => {
    const x = width;
    width += ch === ':' ? 5 : 15;
    return <path key={index} d={glyphs[ch]} transform={`translate(${x})`} />;
  });
  return <>
    <span className="sr-only">{value}</span>
    <svg className="ad-pixel-type" aria-hidden shapeRendering="crispEdges" viewBox={`-1 -1 ${width - 3} 18`} fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="square">{marks}</svg>
  </>;
}
export default function FocusDigits({ value, scene, finished }: {
  value: string; scene: FocusSceneId; finished: boolean;
}) {
  const Digits = scene === 'eclipse' ? PixelDigits : StarDigits;
  const split = value.lastIndexOf(':');
  return <span className={`ad-focus-digits${finished ? ' ad-fd-settle' : ''}`}>
    <span className="sr-only">{value}</span>
    <span aria-hidden className="ad-focus-numbers" data-hours={split > 2} data-wide={split > 4}>
      <span><Digits value={value.slice(0, split)} /></span>
      <span className="ad-focus-seconds"><Digits value={value.slice(split)} /></span>
    </span>
  </span>;
}
