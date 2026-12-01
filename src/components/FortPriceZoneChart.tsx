import { useId, useMemo, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export interface PricePoint {
  label: string;
  price: number;
}

interface FortPriceZoneChartProps {
  title?: string;
  badgeText?: string;
  series: PricePoint[];
  entryZone: { min: number; max: number; label: string };
  targetRange: { min: number; max: number; label: string };
}

/**
 * Exact FORT Research Report "Price chart with entry and target zones" visualization:
 * - Clean subtle horizontal grid lines
 * - Top dashed amber shaded Target range band with inside top-left label
 * - Middle dashed emerald shaded Entry zone band with inside top-left label
 * - Crisp multi-point realistic teal price line + soft vertical teal area fill
 * - Solid teal terminal dot marker + smooth hover/touch inspection crosshair
 */
export default function FortPriceZoneChart({
  title = 'Price chart with entry and target zones',
  badgeText = 'HYPOTHETICAL DATA',
  series,
  entryZone,
  targetRange,
}: FortPriceZoneChartProps) {
  const { isDark } = useTheme();
  const uid = useId().replace(/:/g, '');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const W = 540;
  const H = 265;
  const padX = 10;
  const padTop = 18;
  const padBottom = 18;
  const plotW = W - padX * 2;
  const plotH = H - padTop - padBottom;

  const { minY, maxY, coords, linePath, areaPath, targetBox, entryBox, gridYs } = useMemo(() => {
    const prices = series.map((d) => d.price);
    const rawMin = Math.min(...prices, entryZone.min);
    const rawMax = Math.max(...prices, targetRange.max);
    const span = Math.max(10, rawMax - rawMin);
    const minVal = rawMin - span * 0.24;
    const maxVal = rawMax + span * 0.14;

    const toY = (val: number) => padTop + ((maxVal - val) / (maxVal - minVal)) * plotH;
    const toX = (i: number) =>
      padX + (series.length > 1 ? (i / (series.length - 1)) * plotW : plotW / 2);

    const pts = series.map((d, i) => ({
      x: toX(i),
      y: toY(d.price),
      label: d.label,
      price: d.price,
    }));

    const lPath = pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');

    const baselineY = padTop + plotH;
    const aPath =
      pts.length > 1
        ? `${lPath} L ${pts[pts.length - 1].x.toFixed(1)} ${baselineY.toFixed(1)} L ${pts[0].x.toFixed(1)} ${baselineY.toFixed(1)} Z`
        : '';

    const tTop = toY(targetRange.max);
    const tBot = toY(targetRange.min);
    const eTop = toY(entryZone.max);
    const eBot = toY(entryZone.min);

    const gYs = [0.22, 0.48, 0.72, 0.92].map((f) => padTop + f * plotH);

    return {
      minY: minVal,
      maxY: maxVal,
      coords: pts,
      linePath: lPath,
      areaPath: aPath,
      targetBox: { y: tTop, h: Math.max(24, tBot - tTop) },
      entryBox: { y: eTop, h: Math.max(20, eBot - eTop) },
      gridYs: gYs,
    };
  }, [series, entryZone.min, entryZone.max, targetRange.min, targetRange.max, plotH, plotW]);

  void minY;
  void maxY;

  const activePoint = hoverIdx !== null ? coords[hoverIdx] : null;
  const lastPoint = coords[coords.length - 1];

  const handlePointer = (clientX: number, rect: DOMRect) => {
    if (!coords.length || rect.width <= 0) return;
    const rel = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const idx = Math.round(rel * (coords.length - 1));
    setHoverIdx(idx);
  };

  return (
    <div className="arham-glass-sub flex h-full flex-col justify-between rounded-xl border border-[#DCE6F0] p-4 sm:p-5 dark:border-[#1B4558]">
      {/* Exact Header Row: Title on Left, Amber Pill Badge on Right */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-heading text-[13.5px] font-bold tracking-[-0.015em] text-[#0D2236] sm:text-[15px] dark:text-[#F4F9FA]">
          {title}
        </h4>
        <span className="inline-flex items-center rounded-full border border-[#F0D999] bg-[#FFF6DC]/85 px-2.5 py-0.5 font-sans text-[10px] font-bold tracking-[0.06em] text-[#9A6E00] uppercase dark:border-[#F5B800]/40 dark:bg-[#F5B800]/15 dark:text-[#FACC15]">
          {badgeText}
        </span>
      </div>

      {/* Exact Price Zone SVG Canvas */}
      <div className="relative mt-3 w-full flex-1 select-none">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-[220px] w-full overflow-visible sm:h-[250px]"
          role="img"
          aria-label={`${title}: Target range ${targetRange.label}, Entry zone ${entryZone.label}`}
          onMouseMove={(e) => handlePointer(e.clientX, e.currentTarget.getBoundingClientRect())}
          onMouseLeave={() => setHoverIdx(null)}
          onTouchMove={(e) => {
            const touch = e.touches[0];
            if (touch) handlePointer(touch.clientX, e.currentTarget.getBoundingClientRect());
          }}
          onTouchEnd={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id={`fortTealArea-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={isDark ? '#2DD4BF' : '#0F8C9B'}
                stopOpacity={isDark ? '0.26' : '0.2'}
              />
              <stop
                offset="88%"
                stopColor={isDark ? '#2DD4BF' : '#0F8C9B'}
                stopOpacity="0.01"
              />
              <stop
                offset="100%"
                stopColor={isDark ? '#2DD4BF' : '#0F8C9B'}
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          {/* Subtle Horizontal Grid Lines */}
          {gridYs.map((gy, idx) => (
            <line
              key={idx}
              x1={padX}
              x2={W - padX}
              y1={gy}
              y2={gy}
              stroke={isDark ? 'rgba(255,255,255,0.08)' : '#E7EEF5'}
              strokeWidth="1"
            />
          ))}

          {/* Target Range Shaded Dashed Amber Band */}
          <g>
            <rect
              x={padX}
              y={targetBox.y}
              width={plotW}
              height={targetBox.h}
              rx="3"
              fill={isDark ? 'rgba(245, 184, 0, 0.14)' : 'rgba(252, 224, 134, 0.28)'}
              stroke={isDark ? 'rgba(250, 204, 21, 0.55)' : '#E5B84B'}
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <text
              x={padX + 10}
              y={targetBox.y + 16}
              fill={isDark ? '#FACC15' : '#966800'}
              fontSize="11"
              fontWeight="700"
              fontFamily='"Montserrat", system-ui, sans-serif'
            >
              Target range {targetRange.label}
            </text>
          </g>

          {/* Entry Zone Shaded Dashed Emerald Band */}
          <g>
            <rect
              x={padX}
              y={entryBox.y}
              width={plotW}
              height={entryBox.h}
              rx="3"
              fill={isDark ? 'rgba(99, 182, 49, 0.16)' : 'rgba(134, 216, 158, 0.22)'}
              stroke={isDark ? 'rgba(124, 214, 73, 0.55)' : '#54AE72'}
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <text
              x={padX + 10}
              y={entryBox.y + 14.5}
              fill={isDark ? '#86EFAC' : '#157A42'}
              fontSize="11"
              fontWeight="700"
              fontFamily='"Montserrat", system-ui, sans-serif'
            >
              Entry zone {entryZone.label}
            </text>
          </g>

          {/* Soft Teal Gradient Fill Beneath Price Line */}
          {areaPath && <path d={areaPath} fill={`url(#fortTealArea-${uid})`} />}

          {/* Realistic Jagged Equity Price Line */}
          {linePath && (
            <path
              d={linePath}
              fill="none"
              stroke={isDark ? '#2DD4BF' : '#0F8C9B'}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Terminal Latest Price Dot Marker */}
          {lastPoint && (
            <g>
              <circle
                cx={lastPoint.x}
                cy={lastPoint.y}
                r="7.5"
                fill={isDark ? '#2DD4BF' : '#0F8C9B'}
                fillOpacity="0.2"
              />
              <circle
                cx={lastPoint.x}
                cy={lastPoint.y}
                r="4"
                fill={isDark ? '#2DD4BF' : '#0F8C9B'}
                stroke={isDark ? '#031018' : '#FFFFFF'}
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* Interactive Hover / Touch Crosshair */}
          {activePoint && (
            <g>
              <line
                x1={activePoint.x}
                x2={activePoint.x}
                y1={padTop}
                y2={padTop + plotH}
                stroke={isDark ? 'rgba(245,184,0,0.55)' : 'rgba(10,58,107,0.35)'}
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={activePoint.x}
                cy={activePoint.y}
                r="5"
                fill={isDark ? '#F5B800' : '#0A3A6B'}
                stroke={isDark ? '#031018' : '#FFFFFF'}
                strokeWidth="2"
              />
            </g>
          )}
        </svg>

        {/* Floating Minimalist Price Tooltip on Hover/Touch */}
        {activePoint && (
          <div
            style={{
              left: `${Math.min(78, Math.max(8, (activePoint.x / W) * 100))}%`,
              top: '6px',
            }}
            className="pointer-events-none absolute -translate-x-1/2 rounded-md border border-[#CBD9E6] bg-white/95 px-2.5 py-1.5 shadow-md backdrop-blur-sm dark:border-[#245A70] dark:bg-[#04141F]/95"
          >
            <p className="font-mono text-[10px] text-[#62748A] dark:text-[#8EAAB7]">
              {activePoint.label}
            </p>
            <p className="font-mono text-xs font-bold text-[#0D2236] tabular-nums dark:text-white">
              ₹{activePoint.price.toLocaleString('en-IN')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
