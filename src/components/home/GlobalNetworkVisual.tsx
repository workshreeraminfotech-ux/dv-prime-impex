import { Globe2, TrendingUp } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

const WORLD_DOT_ROWS: Array<{ y: number; ranges: Array<[number, number]> }> = [
  // North America + Eurasia top latitudes
  { y: 58, ranges: [[85, 165], [270, 315], [355, 485]] },
  { y: 74, ranges: [[75, 178], [260, 325], [340, 505]] },
  { y: 90, ranges: [[82, 170], [252, 330], [338, 512]] },
  { y: 106, ranges: [[95, 158], [250, 325], [340, 495]] },
  { y: 122, ranges: [[108, 148], [262, 310], [352, 478]] },
  // Middle East / India / Central America / North Africa
  { y: 138, ranges: [[118, 140], [255, 322], [358, 455]] },
  { y: 154, ranges: [[132, 152], [252, 328], [365, 442]] },
  // South America / Africa / Southeast Asia
  { y: 170, ranges: [[148, 192], [262, 322], [385, 428]] },
  { y: 186, ranges: [[154, 198], [272, 318], [418, 462]] },
  { y: 202, ranges: [[158, 192], [278, 314]] },
  // Southern Hemisphere (South America tip / Southern Africa / Oceania)
  { y: 218, ranges: [[160, 182], [282, 308], [452, 505]] },
  { y: 234, ranges: [[162, 174], [286, 302], [456, 510]] },
  { y: 250, ranges: [[164, 170], [468, 498]] },
];

const TRADE_HUBS = [
  { id: 'na', label: 'Americas', x: 138, y: 108, color: '#C99A19' },
  { id: 'eu', label: 'Europe', x: 288, y: 86, color: '#15952F' },
  { id: 'me', label: 'Middle East', x: 342, y: 134, color: '#C99A19' },
  { id: 'af', label: 'Africa', x: 294, y: 182, color: '#15952F' },
  { id: 'sea', label: 'Asia-Pacific', x: 454, y: 156, color: '#15952F' },
  { id: 'au', label: 'Oceania', x: 482, y: 226, color: '#C99A19' },
];

const ORIGIN_HUB = { x: 386, y: 144 };

export function GlobalNetworkVisual() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] bg-[#F7F8F5] px-6 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B2B63] text-white">
            <Globe2 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-display text-sm font-bold text-[#0B2B63]">
              Global Export Network
            </h3>
            <p className="text-[11px] text-[#4B5563]">
              Origin Hub: Junagadh, Gujarat, India
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15952F]/25 bg-white px-3 py-1 text-[11px] font-semibold text-[#15952F]">
          <TrendingUp className="h-3.5 w-3.5" />
          <span>{PRODUCTS.length} Export Listings</span>
        </span>
      </div>

      {/* Dot-Matrix World Trade Graph */}
      <div className="p-5 sm:p-6">
        <div className="relative overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#071E47] p-4">
          <svg
            viewBox="0 0 580 280"
            className="h-auto w-full"
            role="img"
            aria-label="Global Export Network trade corridors originating from Gujarat, India"
          >
            {/* Subtle Coordinate Grid */}
            <defs>
              <pattern id="net-grid" width="29" height="28" patternUnits="userSpaceOnUse">
                <path
                  d="M 29 0 L 0 0 0 28"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.06"
                  strokeWidth="0.75"
                />
              </pattern>
            </defs>
            <rect width="580" height="280" fill="url(#net-grid)" />

            {/* Precision Dot-Matrix Continents */}
            {WORLD_DOT_ROWS.map((row) =>
              row.ranges.flatMap(([start, end]) => {
                const dots = [];
                for (let x = start; x <= end; x += 12) {
                  dots.push(
                    <circle
                      key={`${row.y}-${x}`}
                      cx={x}
                      cy={row.y}
                      r="2.1"
                      fill="#FFFFFF"
                      fillOpacity="0.24"
                    />
                  );
                }
                return dots;
              })
            )}

            {/* Curved Trade Corridors from India Hub */}
            {TRADE_HUBS.map((hub) => {
              const midX = (ORIGIN_HUB.x + hub.x) / 2;
              const midY = Math.min(ORIGIN_HUB.y, hub.y) - 28;
              return (
                <g key={hub.id}>
                  <path
                    d={`M ${ORIGIN_HUB.x} ${ORIGIN_HUB.y} Q ${midX} ${midY} ${hub.x} ${hub.y}`}
                    fill="none"
                    stroke={hub.color}
                    strokeWidth="1.75"
                    strokeDasharray="4 3"
                    strokeOpacity="0.88"
                  />
                  <circle cx={hub.x} cy={hub.y} r="4.5" fill={hub.color} fillOpacity="0.25" />
                  <circle cx={hub.x} cy={hub.y} r="2.6" fill={hub.color} stroke="#FFFFFF" strokeWidth="1" />
                  <text
                    x={hub.x}
                    y={hub.y - 10}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fillOpacity="0.92"
                    fontSize="10"
                    fontWeight="600"
                  >
                    {hub.label}
                  </text>
                </g>
              );
            })}

            {/* Gujarat, India Origin Pulse Node */}
            <circle cx={ORIGIN_HUB.x} cy={ORIGIN_HUB.y} r="15" fill="#15952F" fillOpacity="0.22" />
            <circle cx={ORIGIN_HUB.x} cy={ORIGIN_HUB.y} r="8" fill="#15952F" fillOpacity="0.45" />
            <circle
              cx={ORIGIN_HUB.x}
              cy={ORIGIN_HUB.y}
              r="4.5"
              fill="#15952F"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />
            <rect x={ORIGIN_HUB.x - 44} y={ORIGIN_HUB.y + 11} width="88" height="20" rx="4" fill="#FFFFFF" />
            <text
              x={ORIGIN_HUB.x}
              y={ORIGIN_HUB.y + 24.5}
              textAnchor="middle"
              fill="#0B2B63"
              fontSize="10"
              fontWeight="800"
            >
              Gujarat, India
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
