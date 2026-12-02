import type { ProjectItem } from '@/data/profile';

export function ProjectMockup({ id }: { id: ProjectItem['id'] }) {
  switch (id) {
    case 'awaken':
      return (
        <div
          aria-hidden="true"
          className="relative h-44 w-full overflow-hidden rounded-xl border border-subtle bg-[#0B1120] p-3.5"
        >
          <div className="mb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="font-mono text-[10px] font-bold tracking-wider text-slate-200">
                AWAKEN SUITE
              </span>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-semibold text-emerald-400">
              AES-256 LAN SYNC
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2 rounded-lg border border-blue-500/30 bg-gradient-to-br from-blue-900/50 to-slate-900 p-2.5">
              <div className="text-[9px] text-slate-400">Total Saldo Offline</div>
              <div className="mt-1 font-mono text-sm font-extrabold text-white">
                Rp 12.450.000
              </div>
              <div className="mt-2 flex gap-1.5">
                <span className="rounded bg-blue-500/20 px-1.5 py-0.5 text-[8px] text-blue-300">
                  SQLite WAL
                </span>
                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[8px] text-emerald-300">
                  35 Tests Pass
                </span>
              </div>
            </div>
            <div className="rounded-lg border border-amber-500/30 bg-slate-900/90 p-2.5">
              <div className="text-[9px] text-amber-400">Next Alarm</div>
              <div className="mt-1 font-mono text-base font-black text-amber-300">
                05:30
              </div>
              <div className="mt-1 text-[8px] text-slate-400">HyperOS Exact</div>
            </div>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1.5">
            {['Matkul A', 'Habit 7d', 'Excel KRS', 'POCO F6'].map((chip) => (
              <div
                key={chip}
                className="truncate rounded border border-slate-800 bg-slate-900/80 px-2 py-1 text-center text-[8px] text-slate-300"
              >
                {chip}
              </div>
            ))}
          </div>
        </div>
      );

    case 'codepet':
      return (
        <div
          aria-hidden="true"
          className="relative h-44 w-full overflow-hidden rounded-xl border border-subtle bg-[#0D1117] p-3.5"
        >
          <div className="mb-2.5 flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-mono text-[10px] font-bold text-sky-400">
              VS CODE • EXPLORER / CODEPET
            </span>
            <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[9px] text-amber-300">
              LVL 14
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2.5">
            <div className="col-span-2 flex flex-col items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90 p-2">
              <svg viewBox="0 0 48 48" className="h-14 w-14">
                <circle cx="24" cy="26" r="14" fill="#F59E0B" fillOpacity="0.2" stroke="#F59E0B" strokeWidth="2" />
                <path d="M14 17L17 9L22 14M34 17L31 9L26 14" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <circle cx="19" cy="25" r="2" fill="#F8FAFC" />
                <circle cx="29" cy="25" r="2" fill="#F8FAFC" />
                <path d="M21 30C22.5 31.5 25.5 31.5 27 30" stroke="#F8FAFC" strokeWidth="1.8" strokeLinecap="round" fill="none" />
              </svg>
              <span className="mt-1 font-mono text-[9px] text-amber-300">Focus Mode</span>
            </div>
            <div className="col-span-3 space-y-2 rounded-lg border border-slate-800 bg-slate-900/60 p-2.5">
              <div>
                <div className="flex justify-between text-[9px] text-slate-300">
                  <span>XP Coding Streak</span>
                  <span>84%</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-slate-800">
                  <div className="h-1.5 w-4/5 rounded-full bg-amber-400" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[9px] text-slate-300">
                  <span>Energy</span>
                  <span>92%</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-slate-800">
                  <div className="h-1.5 w-11/12 rounded-full bg-emerald-400" />
                </div>
              </div>
              <div className="rounded bg-slate-950/80 px-2 py-1 font-mono text-[8px] text-slate-400">
                +25 XP • TypeScript commit
              </div>
            </div>
          </div>
        </div>
      );

    case 'furina':
      return (
        <div
          aria-hidden="true"
          className="relative h-44 w-full overflow-hidden rounded-xl border border-subtle bg-gradient-to-br from-[#0B1736] via-[#0F2452] to-[#0A1020] p-3.5"
        >
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold tracking-wider text-sky-200">
              GALERIE DE FURINA
            </span>
            <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 text-[8px] font-semibold text-amber-300">
              OUSIA / PNEUMA
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { title: 'Coverflow 3D', tone: 'from-sky-500/30 to-indigo-900/70' },
              { title: 'Split Slider', tone: 'from-amber-400/30 to-sky-900/70' },
              { title: 'Cinema Zoom', tone: 'from-cyan-400/25 to-slate-900/80' }
            ].map((card) => (
              <div
                key={card.title}
                className={`flex h-24 flex-col justify-between rounded-lg border border-sky-300/25 bg-gradient-to-b ${card.tone} p-2`}
              >
                <div className="h-1.5 w-8 rounded-full bg-sky-200/50" />
                <div className="text-[9px] font-bold text-white">{card.title}</div>
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[9px] text-sky-200/80">
            <span>Next.js 14 • Framer Motion</span>
            <span>Web Audio Synth</span>
          </div>
        </div>
      );

    case 'taskbar':
      return (
        <div
          aria-hidden="true"
          className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-subtle bg-[#090D16] p-3.5"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold text-amber-400">
              TASKBAR AI MONITOR HUD
            </span>
            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[8px] text-emerald-400">
              WIN32 NATIVE
            </span>
          </div>
          <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-900/90 p-2.5 font-mono text-[9px]">
            <div className="flex items-center justify-between text-slate-200">
              <span>Claude / Gemini Session</span>
              <span className="text-amber-300">Active</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Ponytail Mode</span>
              <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-amber-300">
                FULL
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-800">
              <div className="h-1.5 w-3/4 rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-md border border-slate-800 bg-black/60 px-2.5 py-1.5 font-mono text-[9px] text-slate-300">
            <span>Start • Taskbar HUD</span>
            <span className="text-amber-400">Quota 76% | WIB</span>
          </div>
        </div>
      );
  }
}
