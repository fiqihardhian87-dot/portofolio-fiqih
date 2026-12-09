import Reveal from "./Reveal";
import { CheckIcon, ClockIcon, KeyIcon, SearchIcon, SendIcon, TapIcon } from "./Icons";

export type FlowStep = {
  Icon: (p: React.SVGProps<SVGSVGElement>) => React.ReactElement;
  title: string;
  desc: string;
};

const presensiSteps: FlowStep[] = [
  { Icon: ClockIcon, title: "Jadwal", desc: "Tiap 5 menit di jam kuliah" },
  { Icon: KeyIcon, title: "Login SIMEKAR", desc: "Masuk lewat SSO kampus" },
  { Icon: SearchIcon, title: "Cek SPADA", desc: "Presensi sudah dibuka dosen?" },
  { Icon: SendIcon, title: "Notif Telegram", desc: "Bot kirim tombol ✅ Hadir" },
  { Icon: TapIcon, title: "Tap Hadir", desc: "Kamu yang memutuskan" },
  { Icon: CheckIcon, title: "Present ✅", desc: "Form terisi & konfirmasi dikirim" },
];

/** Alur bergambar: vertikal di HP, grid 3 kolom di layar lebar. */
export default function FlowDiagram({ steps = presensiSteps }: { steps?: FlowStep[] }) {
  return (
    <ol className="grid gap-0 sm:grid-cols-3 sm:gap-4">
      {steps.map(({ Icon, title, desc }, i) => {
        const last = i === steps.length - 1;
        return (
          <Reveal as="li" key={title} delay={i * 0.08} className="relative flex gap-4 sm:block">
            <div className="flex flex-col items-center sm:hidden">
              <StepIcon Icon={Icon} final={last} />
              {!last && <span className="flow-line my-1 w-0.5 flex-1 opacity-60" aria-hidden />}
            </div>
            <div className="pb-6 sm:h-full sm:rounded-2xl sm:border sm:border-line sm:bg-surface/70 sm:p-5">
              <div className="hidden sm:block">
                <StepIcon Icon={Icon} final={last} />
              </div>
              <p className="font-mono text-[11px] text-muted sm:mt-4">LANGKAH {i + 1}</p>
              <h3 className="text-base font-semibold">{title}</h3>
              <p className="text-sm text-muted">{desc}</p>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}

function StepIcon({
  Icon,
  final,
}: {
  Icon: (p: React.SVGProps<SVGSVGElement>) => React.ReactElement;
  final: boolean;
}) {
  return (
    <span
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border ${
        final
          ? "border-neon bg-neon text-bg shadow-[0_0_20px_rgb(255_122_47/0.5)]"
          : "border-neon/40 bg-neon/10 text-neon"
      }`}
    >
      <Icon width={22} height={22} />
    </span>
  );
}
