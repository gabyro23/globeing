"use client";

// Guía v2 building blocks shared by the Compare "Visual comparison" views
// and the country page "At human scale" cards: the mini country shape,
// the column header ("COUNTRY 1 · 🇧🇷 Brazil"), the flat personita poses,
// the US$ bag and the person-with-bags scene, the 10×10 workforce grid
// and the GDP coins. Shapes/poses are copied from the design artboards.
import { useMemo } from "react";
import * as d3 from "d3";
import { mainLandmassFeature } from "../lib/mainLandmass";

const INDIGO = "#20243A";
const ULTRAMAR = "#261993";
const BEIGE = "#E0D7CB";
const PARTIAL = "#E8E0D6";

// ---------- mini shape ----------
export function MiniShape({ feature, color, size = 44, width, height }) {
  const w = width ?? size;
  const h = height ?? size;
  const pathD = useMemo(() => {
    if (!feature) return null;
    const main = mainLandmassFeature(feature);
    const c = d3.geoCentroid(main);
    const projection = d3
      .geoAzimuthalEqualArea()
      .rotate([-c[0], -c[1]])
      .fitSize([w, h], main);
    return d3.geoPath(projection)(main);
  }, [feature, w, h]);
  if (!pathD) return <span className="vis-mini-shape" style={{ width: w, height: h }} aria-hidden="true" />;
  return (
    <svg className="vis-mini-shape" viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden="true">
      <path d={pathD} fill={color} />
    </svg>
  );
}

// ---------- "COUNTRY N" header ----------
export function CountryHead({ country, feature, color, label, shapeSize = 44, nameSize }) {
  return (
    <div className="vis-head">
      <MiniShape feature={feature} color={color} size={shapeSize} />
      <div className="vis-head__text">
        <span className="vis-head__label">{label}</span>
        <span className="vis-head__name" style={nameSize ? { fontSize: nameSize } : undefined}>
          {country.flag} {country.name}
        </span>
      </div>
    </div>
  );
}

// ---------- personitas (viewBox 0 0 60 120) ----------
function R(props) {
  return <rect {...props} />;
}

export function PersonBody({ pose = "stand", shirt = ULTRAMAR, ink = INDIGO }) {
  switch (pose) {
    case "wave":
      return (
        <>
          <R x="17" y="39" width="5.4" height="30" fill={shirt} rx="2.7" />
          <R x="37.6" y="20" width="5.4" height="28" fill={shirt} rx="2.7" transform="rotate(18 40.3 46)" />
          <R x="25.4" y="68" width="5.6" height="45" fill={ink} rx="2.8" transform="rotate(-7 28.2 70)" />
          <R x="30.4" y="68" width="5.6" height="45" fill={ink} rx="2.8" transform="rotate(6 33.2 70)" />
          <R x="21" y="36" width="18" height="34" fill={shirt} rx="6" />
          <R x="27" y="30" width="6" height="8" fill={ink} />
          <circle cx="29.4" cy="25" r="9" fill={ink} />
        </>
      );
    case "walk":
      return (
        <>
          <R x="25" y="68" width="5.6" height="45" fill={ink} rx="2.8" transform="rotate(13 27.8 70)" />
          <R x="29.4" y="68" width="5.6" height="45" fill={ink} rx="2.8" transform="rotate(-14 32.2 70)" />
          <R x="21.4" y="36" width="18" height="34" fill={shirt} rx="6" />
          <R x="17.4" y="39" width="5.4" height="29" fill={shirt} rx="2.7" transform="rotate(-16 20.1 41)" />
          <R x="38" y="39" width="5.4" height="29" fill={shirt} rx="2.7" transform="rotate(15 40.7 41)" />
          <R x="27.4" y="30" width="6" height="8" fill={ink} />
          <circle cx="30.4" cy="25" r="9" fill={ink} />
        </>
      );
    case "back":
      return (
        <>
          <R x="23.4" y="68" width="5.8" height="45" fill={ink} rx="2.9" />
          <R x="30.8" y="68" width="5.8" height="45" fill={ink} rx="2.9" />
          <R x="16.6" y="39" width="5.4" height="31" fill={shirt} rx="2.7" />
          <R x="38" y="39" width="5.4" height="31" fill={shirt} rx="2.7" />
          <R x="20.6" y="36" width="18.8" height="34" fill={shirt} rx="6" />
          <R x="27" y="30" width="6" height="8" fill={ink} />
          <circle cx="30" cy="25" r="9" fill={ink} />
        </>
      );
    default:
      return (
        <>
          <R x="17" y="39" width="5.4" height="30" fill={shirt} rx="2.7" />
          <R x="37.6" y="39" width="5.4" height="30" fill={shirt} rx="2.7" />
          <R x="24" y="68" width="5.6" height="45" fill={ink} rx="2.8" />
          <R x="30.4" y="68" width="5.6" height="45" fill={ink} rx="2.8" />
          <R x="21" y="36" width="18" height="34" fill={shirt} rx="6" />
          <R x="27" y="30" width="6" height="8" fill={ink} />
          <circle cx="30" cy="25" r="9" fill={ink} />
        </>
      );
  }
}

export function Person({ pose, width = 44, height = 140, label = "One person", shirt, ink }) {
  return (
    <svg
      viewBox="14 14 32 102"
      width={width}
      height={height}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : "true"}
      className="vis-person"
    >
      <PersonBody pose={pose} shirt={shirt} ink={ink} />
    </svg>
  );
}

// ---------- money bag (viewBox 0 0 40 44) ----------
const BAG_PATH =
  "M14 4 h12 l-3 7 c9 4 15 13 15 21 c0 7 -6 10 -18 10 c-12 0 -18 -3 -18 -10 c0 -8 6 -17 15 -21 Z";

export function Bag({ color, ink = INDIGO, width = 36, height = 40, fraction = 1, id }) {
  const partial = fraction < 1;
  return (
    <svg viewBox="0 0 40 44" width={width} height={height} aria-hidden="true" className="vis-bag">
      {partial && (
        <>
          <defs>
            <clipPath id={id}>
              <rect x="0" y={44 - 40 * fraction} width="40" height={44} />
            </clipPath>
          </defs>
          <path d={BAG_PATH} fill={PARTIAL} />
        </>
      )}
      <path d={BAG_PATH} fill={color} clipPath={partial ? `url(#${id})` : undefined} />
      <rect x="15" y="9" width="10" height="3.5" rx="1.75" fill={INDIGO} />
      <text x="20" y="34" textAnchor="middle" fontSize="15" fontWeight="800" fill={ink}>
        $
      </text>
    </svg>
  );
}

// Bag unit for "GDP per capita": US$ 2,000 by default, bumped for very
// rich groups so a column never needs more than ~60 bags.
export function bagUnitFor(maxValue) {
  for (const unit of [2000, 5000, 10000, 25000]) {
    if (maxValue / unit <= 60) return unit;
  }
  return 50000;
}

export function BagScene({ value, unit = 2000, color, ink, pose = "wave", idPrefix, bagSize = 36 }) {
  const bags = Math.max(0, Number(value) || 0) / unit;
  const full = Math.floor(bags);
  const frac = bags - full;
  const items = Array.from({ length: full }, (_, i) => <Bag key={i} color={color} ink={ink} width={bagSize} height={bagSize * 1.1} />);
  if (frac >= 0.05) {
    items.push(
      <Bag
        key="partial"
        color={color}
        ink={ink}
        width={bagSize}
        height={bagSize * 1.1}
        fraction={frac}
        id={`${idPrefix}-partial`}
      />
    );
  }
  return (
    <div className="vis-scene vis-scene--bags">
      <Person pose={pose} />
      <div
        className="vis-scene__bags"
        role="img"
        aria-label={`${bags.toFixed(1)} bags of US$ ${unit.toLocaleString("en-US")}`}
      >
        {items}
      </div>
    </div>
  );
}

// ---------- unemployment: 100 people = the workforce ----------
export function WorkforceGrid({ rate, color, label }) {
  const looking = Math.max(0, Math.min(100, Math.round(Number(rate) || 0)));
  const cells = [];
  for (let i = 0; i < 100; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    const x = 1 + col * 26;
    const y = 1 + row * 46;
    const isLooking = i < looking;
    // A few employed figures face away, so the grid doesn't read as a
    // printed pattern — deterministic, so server and client agree.
    const pose = isLooking ? "walk" : (i * 7) % 5 === 0 ? "back" : "stand";
    cells.push(
      <g key={i} transform={`translate(${x} ${y}) scale(0.36)`}>
        <PersonBody pose={pose} shirt={isLooking ? color : BEIGE} ink={isLooking ? INDIGO : BEIGE} />
      </g>
    );
  }
  return (
    <svg viewBox="0 0 266 462" width="100%" role="img" aria-label={label} className="vis-workforce">
      {cells}
    </svg>
  );
}

// ---------- GDP coins ----------
export function GdpCoins({ countries, colors, inks, smallest }) {
  const W = 760;
  const GROUND = 377;
  const GAP = 30;
  const values = countries.map((c) => Math.max(Number(c.gdp_usd) || 0, 0));
  const max = Math.max(...values, 1);
  let radii = values.map((v) => 170 * Math.sqrt(v / max));
  const total = radii.reduce((s, r) => s + 2 * r, 0) + GAP * (radii.length - 1);
  if (total > W - 40) {
    const k = (W - 40 - GAP * (radii.length - 1)) / (total - GAP * (radii.length - 1));
    radii = radii.map((r) => r * k);
  }
  const used = radii.reduce((s, r) => s + 2 * r, 0) + GAP * (radii.length - 1);
  const start = (W - used) / 2;
  const coins = radii.map((r, i) => {
    const before = radii.slice(0, i).reduce((s, rr) => s + 2 * rr + GAP, 0);
    const cx = start + before + r;
    return { cx, cy: GROUND - 7 - r, r, i };
  });
  const bigIdx = values.indexOf(max);
  const big = coins[bigIdx];
  const ratio = smallest && Number(smallest.gdp_usd) > 0 ? max / Number(smallest.gdp_usd) : 0;
  const showNote = countries.length > 1 && ratio >= 1.5 && big;
  const tx = big ? Math.min(big.cx + big.r * 0.55 + 110, W - 220) : 0;
  const ty = big ? Math.max(big.cy - big.r * 0.85, 40) : 0;

  return (
    <svg viewBox={`0 0 ${W} 400`} width="100%" role="img" aria-label="GDP drawn as coins whose area matches each economy" className="vis-coins">
      {coins.map(({ cx, cy, r, i }) => {
        const ink = inks[i];
        return (
          <g key={countries[i].iso3}>
            <circle cx={cx + 6} cy={cy + 6} r={r} fill={INDIGO} />
            <circle cx={cx} cy={cy} r={r} fill={colors[i]} />
            <circle
              cx={cx}
              cy={cy}
              r={r * 0.78}
              fill="none"
              stroke={ink}
              strokeWidth="2.5"
              strokeDasharray="2 7"
              strokeLinecap="round"
              opacity="0.55"
            />
            <text x={cx} y={cy + r * 0.22} textAnchor="middle" fontSize={Math.max(r * 0.62, 12)} fontWeight="800" fill={ink}>
              $
            </text>
          </g>
        );
      })}
      <line x1="10" y1={GROUND} x2={W - 10} y2={GROUND} stroke={PARTIAL} strokeWidth="2" />
      {showNote && (
        <>
          <path
            className="draw"
            d={`M${tx - 8} ${ty - 8} C ${tx - 48} ${ty - 18}, ${tx - 98} ${ty - 38}, ${tx - 128} ${ty + 2}`}
            stroke={INDIGO}
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d={`M${tx - 126} ${ty - 14} L${tx - 128} ${ty + 2} L${tx - 112} ${ty - 1}`}
            stroke={INDIGO}
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x={tx} y={ty} fontSize="32" fill="#DF2780" className="vis-hand" transform={`rotate(-5 ${tx + 52} ${ty - 8})`}>
            ≈ {Math.round(ratio).toLocaleString("en-US")} {smallest.name}
            {Math.round(ratio) === 1 ? "" : "s"}!
          </text>
        </>
      )}
    </svg>
  );
}

// "US$ 2.2 Trillion" / "US$ 82.3 Billion" — the long form the design
// uses for total GDP.
export function formatMoneyLong(value) {
  const v = Number(value) || 0;
  const units = [
    [1e12, "Trillion"],
    [1e9, "Billion"],
    [1e6, "Million"],
  ];
  for (const [n, word] of units) {
    if (v >= n) return `US$ ${(v / n).toFixed(1)} ${word}`;
  }
  return `US$ ${Math.round(v).toLocaleString("en-US")}`;
}
