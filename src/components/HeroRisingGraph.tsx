import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

/**
 * Ascending compounding curve plotted across a 1600×900 full-viewport canvas.
 * Curves smoothly from bottom-left up toward the top-right with realistic market cycles.
 */
const CURVE_POINTS: [number, number][] = [
  [-10, 828],
  [105, 804],
  [215, 764],
  [325, 774],
  [440, 712],
  [555, 686],
  [665, 616],
  [780, 628],
  [895, 534],
  [1005, 488],
  [1120, 404],
  [1230, 414],
  [1345, 306],
  [1455, 246],
  [1545, 162],
  [1615, 104],
];

const BENCHMARK_POINTS: [number, number][] = [
  [-10, 852],
  [210, 824],
  [440, 788],
  [680, 738],
  [920, 676],
  [1160, 608],
  [1400, 532],
  [1615, 462],
];

function buildSmoothPath(pts: [number, number][]): string {
  if (pts.length < 2) return '';
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

function sampleSmoothCurve(pts: [number, number][], t: number): { x: number; y: number } {
  const clamped = Math.max(0, Math.min(1, t));
  const segCount = pts.length - 1;
  const scaled = clamped * segCount;
  const idx = Math.min(segCount - 1, Math.floor(scaled));
  const localT = scaled - idx;

  const p0 = pts[Math.max(0, idx - 1)];
  const p1 = pts[idx];
  const p2 = pts[idx + 1];
  const p3 = pts[Math.min(segCount, idx + 2)];

  const t2 = localT * localT;
  const t3 = t2 * localT;

  const x =
    0.5 *
    (2 * p1[0] +
      (-p0[0] + p2[0]) * localT +
      (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
      (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
  const y =
    0.5 *
    (2 * p1[1] +
      (-p0[1] + p2[1]) * localT +
      (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
      (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);

  return { x, y };
}

const PRIMARY_PATH = buildSmoothPath(CURVE_POINTS);
const PRIMARY_AREA = `${PRIMARY_PATH} L 1615 920 L -10 920 Z`;
const BENCHMARK_PATH = buildSmoothPath(BENCHMARK_POINTS);

const KEYFRAME_COUNT = 25;
const START_T = 0.24;
const END_T = 0.985;
const SCROLL_STOPS: number[] = [];
const TIP_X_STOPS: number[] = [];
const TIP_Y_STOPS: number[] = [];
const TIP_X_PCT_STOPS: string[] = [];
const TIP_Y_PCT_STOPS: string[] = [];

for (let i = 0; i <= KEYFRAME_COUNT; i++) {
  const s = i / KEYFRAME_COUNT;
  const t = START_T + s * (END_T - START_T);
  const pt = sampleSmoothCurve(CURVE_POINTS, t);
  SCROLL_STOPS.push(s);
  TIP_X_STOPS.push(Number(pt.x.toFixed(1)));
  TIP_Y_STOPS.push(Number(pt.y.toFixed(1)));
  TIP_X_PCT_STOPS.push(`${((pt.x / 1600) * 100).toFixed(2)}%`);
  TIP_Y_PCT_STOPS.push(`${((pt.y / 900) * 100).toFixed(2)}%`);
}

const MILESTONES = [0.34, 0.56, 0.78, 0.94].map((t) => ({
  t,
  ...sampleSmoothCurve(CURVE_POINTS, t),
}));

/**
 * Zero-re-render, GPU-composited fixed compounding graph canvas.
 * Light Mode follows the Investo_research palette (#0A3A6B royal -> #3E9B45 green -> #A9CF38 lime + #F2B705 gold beacon on #F7F9FC).
 * Dark Mode renders the signature luminous gold compounding trajectory on deep petrol obsidian (#031018).
 */
export default function HeroRisingGraph() {
  const { isDark } = useTheme();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    mass: 0.45,
    restDelta: 0.0005,
  });

  const graphLiftY = useTransform(smooth, [0, 1], [54, -74]);
  const graphScaleY = useTransform(smooth, [0, 1], [0.95, 1.07]);
  const gridLiftY = useTransform(smooth, [0, 1], [0, -48]);
  const glowOpacity = useTransform(smooth, [0, 0.5, 1], [0.72, 0.95, 1]);

  const tipX = useTransform(smooth, SCROLL_STOPS, TIP_X_STOPS);
  const tipY = useTransform(smooth, SCROLL_STOPS, TIP_Y_STOPS);
  const clipWidth = useTransform(tipX, (v) => Math.max(40, v + 22));
  const auraLeft = useTransform(smooth, SCROLL_STOPS, TIP_X_PCT_STOPS);
  const auraTop = useTransform(smooth, SCROLL_STOPS, TIP_Y_PCT_STOPS);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F7F9FC] transition-colors duration-300 select-none dark:bg-[#031018]"
      aria-hidden="true"
    >
      {/* Ambient Atmospheric Blobs (Investo_research pastel lime/navy/gold in Light, deep petrol in Dark) */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(ellipse 70% 58% at 86% 12%, rgba(16, 78, 84, 0.52) 0%, rgba(3, 16, 24, 0) 70%), radial-gradient(ellipse 46% 42% at 10% 88%, rgba(99, 182, 49, 0.13) 0%, rgba(3, 16, 24, 0) 72%)'
            : 'radial-gradient(ellipse 58% 52% at 88% 8%, rgba(169, 207, 56, 0.24) 0%, rgba(247, 249, 252, 0) 68%), radial-gradient(ellipse 46% 42% at 8% 82%, rgba(10, 58, 107, 0.1) 0%, rgba(247, 249, 252, 0) 70%), radial-gradient(ellipse 34% 34% at 45% 22%, rgba(242, 183, 5, 0.14) 0%, rgba(247, 249, 252, 0) 72%)',
        }}
      />

      {/* Precision Architectural Grid Rising Gently With Scroll */}
      <motion.div
        style={{ y: gridLiftY }}
        className="bg-arham-grid absolute inset-[-64px] opacity-90 will-change-transform"
      />

      {/* Dynamic Warm Aura Tracking the Rising Curve Tip */}
      <motion.div
        style={{ left: auraLeft, top: auraTop, opacity: glowOpacity }}
        className="absolute h-[360px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl will-change-transform sm:h-[520px] sm:w-[600px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(245, 184, 0, 0.34) 0%, rgba(245, 184, 0, 0.1) 48%, transparent 72%)'
              : 'radial-gradient(circle, rgba(62, 155, 69, 0.24) 0%, rgba(242, 183, 5, 0.16) 46%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Full-Viewport Scroll-Climbing Compounding Graph */}
      <motion.div
        style={{
          y: graphLiftY,
          scaleY: graphScaleY,
          transformOrigin: '50% 100%',
        }}
        className="absolute inset-0 will-change-transform"
      >
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="fixedPrimaryStroke" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop
                offset="0%"
                stopColor={isDark ? '#F5B800' : '#0A3A6B'}
                stopOpacity={isDark ? '0.52' : '0.82'}
              />
              <stop
                offset="48%"
                stopColor={isDark ? '#F5B800' : '#3E9B45'}
                stopOpacity="0.98"
              />
              <stop
                offset="82%"
                stopColor={isDark ? '#FACC15' : '#65B832'}
                stopOpacity="1"
              />
              <stop
                offset="100%"
                stopColor={isDark ? '#FEF08A' : '#A9CF38'}
                stopOpacity="1"
              />
            </linearGradient>

            <linearGradient id="fixedPrimaryArea" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop
                offset="0%"
                stopColor={isDark ? '#F5B800' : '#4FA83F'}
                stopOpacity={isDark ? '0.36' : '0.28'}
              />
              <stop
                offset="52%"
                stopColor={isDark ? '#145A66' : '#0A3A6B'}
                stopOpacity={isDark ? '0.32' : '0.12'}
              />
              <stop
                offset="100%"
                stopColor={isDark ? '#031018' : '#F7F9FC'}
                stopOpacity="0"
              />
            </linearGradient>

            <linearGradient id="fixedBenchRef" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop
                offset="0%"
                stopColor={isDark ? '#2DD4BF' : '#0A3A6B'}
                stopOpacity={isDark ? '0.2' : '0.22'}
              />
              <stop
                offset="65%"
                stopColor={isDark ? '#63B631' : '#3E9B45'}
                stopOpacity={isDark ? '0.46' : '0.42'}
              />
              <stop
                offset="100%"
                stopColor={isDark ? '#63B631' : '#F2B705'}
                stopOpacity={isDark ? '0.68' : '0.62'}
              />
            </linearGradient>

            <filter id="fixedLineGlow" x="-15%" y="-30%" width="130%" height="160%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <clipPath id="risingGraphRevealClip">
              <motion.rect x="-20" y="-60" width={clipWidth} height="1020" />
            </clipPath>
          </defs>

          {/* Subtle Future Trajectory Preview Guide */}
          <path
            d={PRIMARY_PATH}
            fill="none"
            stroke={isDark ? '#F5B800' : '#0A3A6B'}
            strokeOpacity={isDark ? '0.22' : '0.2'}
            strokeWidth="1.6"
            strokeDasharray="6 9"
            vectorEffect="non-scaling-stroke"
          />

          {/* Revealed Area Fill + Climbing Curve Growing Live With Scroll */}
          <g clipPath="url(#risingGraphRevealClip)">
            <path d={PRIMARY_AREA} fill="url(#fixedPrimaryArea)" />

            <path
              d={BENCHMARK_PATH}
              fill="none"
              stroke="url(#fixedBenchRef)"
              strokeWidth="1.8"
              strokeDasharray="6 7"
              vectorEffect="non-scaling-stroke"
            />

            <path
              d={PRIMARY_PATH}
              fill="none"
              stroke={isDark ? '#F5B800' : '#3E9B45'}
              strokeOpacity={isDark ? '0.38' : '0.22'}
              strokeWidth="11"
              vectorEffect="non-scaling-stroke"
              filter="url(#fixedLineGlow)"
            />

            <path
              d={PRIMARY_PATH}
              fill="none"
              stroke="url(#fixedPrimaryStroke)"
              strokeWidth="3.6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              filter="url(#fixedLineGlow)"
            />

            {MILESTONES.map((m) => (
              <g key={m.t} transform={`translate(${m.x.toFixed(1)}, ${m.y.toFixed(1)})`}>
                <circle r="8" fill={isDark ? '#F5B800' : '#3E9B45'} fillOpacity="0.22" />
                <circle r="3.5" fill={isDark ? '#FACC15' : '#F2B705'} />
              </g>
            ))}
          </g>

          {/* Vertical Reference Sightline Dropping From Live Tip */}
          <motion.line
            x1={tipX}
            y1={tipY}
            x2={tipX}
            y2={920}
            stroke={isDark ? '#F5B800' : '#0A3A6B'}
            strokeOpacity={isDark ? '0.34' : '0.28'}
            strokeWidth="1.2"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
          />

          {/* Horizontal Elevation Line Tracking Current Upward Height */}
          <motion.line
            x1={0}
            y1={tipY}
            x2={tipX}
            y2={tipY}
            stroke={isDark ? '#F5B800' : '#3E9B45'}
            strokeOpacity={isDark ? '0.22' : '0.24'}
            strokeWidth="1"
            strokeDasharray="3 8"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Always-Circular Leading Gold Beacon Orb */}
        <motion.div
          style={{ left: auraLeft, top: auraTop }}
          className="absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
        >
          <span className="relative flex h-8 w-8 items-center justify-center sm:h-10 sm:w-10">
            <span className="absolute inset-0 rounded-full bg-[#F2B705]/25" />
            <span className="absolute inset-1.5 rounded-full bg-[#F2B705]/45" />
            <span className="h-3 w-3 rounded-full border-2 border-white bg-[#F2B705] shadow-[0_0_16px_rgba(242,183,5,0.9)] dark:border-[#031018] dark:bg-[#FEF08A]" />
          </span>
        </motion.div>
      </motion.div>

      {/* Ultra-light Top & Bottom Vignettes so the Graph Stays Vivid Everywhere */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F7F9FC]/22 via-transparent to-[#F7F9FC]/36 dark:from-[#031018]/24 dark:via-transparent dark:to-[#031018]/38" />
    </div>
  );
}
