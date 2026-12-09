/**
 * Animasi alur ala n8n: node tersambung garis, titik cahaya mengalir antar node.
 * SVG murni (tanpa JS) — horizontal di layar lebar, vertikal di HP.
 */

const nodes = [
  { icon: "⚡", title: "Pemicu", sub: "Jadwal / pesan" },
  { icon: "✦", title: "AI Agent", sub: "Memahami & menulis", hot: true },
  { icon: "▤", title: "Data", sub: "Supabase / Sheet" },
  { icon: "➤", title: "Aksi", sub: "Telegram · WA · IG" },
];

function Node({
  x,
  y,
  w,
  h,
  n,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  n: (typeof nodes)[number];
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={18}
        fill="#15100c"
        stroke={n.hot ? "#ff7a2f" : "#3a2c23"}
        strokeWidth={n.hot ? 2 : 1.5}
      />
      {n.hot && (
        <rect x={x} y={y} width={w} height={h} rx={18} fill="none" stroke="#ff7a2f" strokeOpacity={0.35} strokeWidth={8}>
          <animate attributeName="stroke-opacity" values="0.1;0.4;0.1" dur="2.4s" repeatCount="indefinite" />
        </rect>
      )}
      <circle cx={x + 32} cy={y + h / 2} r={17} fill={n.hot ? "#ff7a2f" : "#241a14"} />
      <text
        x={x + 32}
        y={y + h / 2 + 6}
        textAnchor="middle"
        fontSize={17}
        fill={n.hot ? "#0a0706" : "#ffb547"}
      >
        {n.icon}
      </text>
      <text x={x + 60} y={y + h / 2 - 4} fontSize={16} fontWeight={700} fill="#f6efe9" fontFamily="var(--font-grotesk)">
        {n.title}
      </text>
      <text x={x + 60} y={y + h / 2 + 16} fontSize={11} fill="#a89a8f" fontFamily="var(--font-jetbrains)">
        {n.sub}
      </text>
    </g>
  );
}

function Wire({ d, delay }: { d: string; delay: number }) {
  return (
    <g>
      <path d={d} fill="none" stroke="#3a2c23" strokeWidth={2} />
      <path d={d} fill="none" stroke="#ff7a2f" strokeOpacity={0.55} strokeWidth={2} className="dash-flow" />
      <g className="motion-reduce:hidden">
        <circle r={5} fill="#ffd08a">
          <animateMotion dur="1.6s" begin={`${delay}s`} repeatCount="indefinite" path={d} />
        </circle>
        <circle r={10} fill="#ff7a2f" opacity={0.25}>
          <animateMotion dur="1.6s" begin={`${delay}s`} repeatCount="indefinite" path={d} />
        </circle>
      </g>
    </g>
  );
}

export default function N8nFlow() {
  // Horizontal (desktop)
  const W = 190;
  const H = 96;
  const gap = 52;
  const hx = (i: number) => 10 + i * (W + gap);
  const hy = 40;

  // Vertikal (HP)
  const VW = 240;
  const VH = 84;
  const vgap = 48;
  const vy = (i: number) => 10 + i * (VH + vgap);

  return (
    <figure className="relative">
      <svg
        viewBox={`0 0 ${hx(3) + W + 10} ${hy * 2 + H}`}
        className="hidden w-full sm:block"
        role="img"
        aria-label="Alur otomasi: Pemicu, AI Agent, Data, lalu Aksi ke Telegram, WhatsApp, atau Instagram"
      >
        {nodes.slice(0, -1).map((_, i) => {
          const x1 = hx(i) + W;
          const x2 = hx(i + 1);
          const y = hy + H / 2;
          return <Wire key={i} d={`M${x1} ${y} C${x1 + 26} ${y} ${x2 - 26} ${y} ${x2} ${y}`} delay={i * 0.5} />;
        })}
        {nodes.map((n, i) => (
          <Node key={n.title} x={hx(i)} y={hy} w={W} h={H} n={n} />
        ))}
      </svg>

      <svg
        viewBox={`0 0 260 ${vy(3) + VH + 10}`}
        className="mx-auto block w-full max-w-[300px] sm:hidden"
        role="img"
        aria-label="Alur otomasi: Pemicu, AI Agent, Data, lalu Aksi ke Telegram, WhatsApp, atau Instagram"
      >
        {nodes.slice(0, -1).map((_, i) => {
          const y1 = vy(i) + VH;
          const y2 = vy(i + 1);
          return <Wire key={i} d={`M130 ${y1} L130 ${y2}`} delay={i * 0.5} />;
        })}
        {nodes.map((n, i) => (
          <Node key={n.title} x={10} y={vy(i)} w={VW} h={VH} n={n} />
        ))}
      </svg>
    </figure>
  );
}
