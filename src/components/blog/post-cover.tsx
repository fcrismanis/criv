/**
 * Capa editorial gerada em SVG puro, própria de cada artigo — sem imagem
 * externa, sem dependência nova. Cada slug gera uma composição determinística
 * de nós/conectores no espírito do símbolo Flow Graph da marca (ver BRAND.md),
 * variando posição e ênfase por artigo para não repetir a mesma capa duas vezes.
 */

function hashSlug(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash << 5) - hash + slug.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

const PALETTES = [
  ["var(--electric)", "var(--pulse)"],
  ["var(--pulse)", "var(--highlight)"],
  ["var(--highlight)", "var(--electric)"],
] as const;

export function PostCover({
  slug,
  pillar = false,
  className,
}: {
  slug: string;
  pillar?: boolean;
  className?: string;
}) {
  const h = hashSlug(slug);
  const [colorA, colorB] = PALETTES[h % PALETTES.length];
  const gradientId = `pc-grad-${slug}`;

  // Três nós em diagonal ascendente (linguagem visual do símbolo da marca),
  // com deslocamento determinístico por artigo para variar a composição.
  const jitterX = (h % 7) - 3;
  const jitterY = ((h >> 3) % 7) - 3;
  const n1 = { x: 40 + jitterX, y: 130 };
  const n2 = { x: 160 + jitterY, y: 78 };
  const n3 = { x: 300 - jitterX, y: 34 + jitterY };

  return (
    <svg
      viewBox="0 0 360 160"
      className={className}
      role="img"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={colorA} />
          <stop offset="100%" stopColor={colorB} />
        </linearGradient>
      </defs>

      <rect width="360" height="160" fill="var(--card)" />
      <rect
        width="360"
        height="160"
        fill="none"
        style={{ mixBlendMode: "screen" }}
      />

      {/* grid técnico sutil, ancorado à identidade do produto */}
      {Array.from({ length: 6 }).map((_, i) => (
        <line
          key={`v-${i}`}
          x1={i * 72}
          y1={0}
          x2={i * 72}
          y2={160}
          stroke="var(--border)"
          strokeWidth={1}
          opacity={0.35}
        />
      ))}

      <path
        d={`M${n1.x} ${n1.y} L${n2.x} ${n2.y} L${n3.x} ${n3.y}`}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth={pillar ? 2.4 : 1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.9}
      />
      <circle cx={n1.x} cy={n1.y} r={pillar ? 4.5 : 3.4} fill={colorA} />
      <circle cx={n2.x} cy={n2.y} r={pillar ? 7 : 5.4} fill={colorB} />
      <circle cx={n3.x} cy={n3.y} r={pillar ? 5.2 : 4} fill="var(--foreground)" />
    </svg>
  );
}
