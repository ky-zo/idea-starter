import { ArrowDownRight, MoveRight } from "lucide-react";
import { CopyPrompt } from "@/components/copy-prompt";
import { StackStatus } from "@/components/stack-status";

const steps = [
  ["01", "Find the pain", "Name the person, their current workaround, and what hurts."],
  ["02", "Cut the scope", "Choose one complete journey that can prove the promise."],
  [
    "03",
    "Build the proof",
    "Configure the included accounts, data, worker, or native surface it actually needs.",
  ],
  [
    "04",
    "Put it in hands",
    "Deploy, watch someone use it, and let evidence choose what comes next.",
  ],
] as const;

const paths = [
  { label: "Web", detail: "Next.js · Vercel", active: true },
  { label: "Long work", detail: "Hono + Bun · Fly", active: true },
  { label: "Mobile", detail: "Expo · EAS", active: true },
  { label: "AI", detail: "AI SDK · Gateway", active: true },
] as const;

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[1480px] px-4 py-4 sm:px-7 sm:py-7">
      <header className="rise-in flex items-center justify-between border-b border-foreground/70 pb-3 text-[11px] font-bold uppercase tracking-[0.2em]">
        <div className="flex items-center gap-3">
          <span className="grid size-7 place-items-center bg-foreground text-background">I/01</span>
          <span>Idea Starter</span>
        </div>
        <StackStatus />
      </header>

      <section className="relative grid min-h-[76vh] border-b border-foreground/70 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.7fr)]">
        <div className="rise-in flex flex-col justify-between py-12 pr-0 [animation-delay:80ms] sm:py-16 lg:border-r lg:border-foreground/70 lg:pr-[clamp(3rem,7vw,8rem)]">
          <div>
            <p className="mb-5 flex items-center gap-2 font-serif text-lg italic text-primary">
              <ArrowDownRight className="size-4" aria-hidden="true" />A product workshop, guided by
              your agent.
            </p>
            <h1 className="max-w-5xl font-serif text-[clamp(4rem,10.5vw,10rem)] font-medium leading-[0.78] tracking-[-0.06em]">
              Start with <span className="block pl-[0.34em] italic text-primary">the problem.</span>
            </h1>
          </div>

          <div className="mt-16 grid items-end gap-8 sm:grid-cols-[minmax(0,30rem)_auto]">
            <p className="max-w-xl text-base font-medium leading-7 text-foreground/76 sm:text-lg">
              One strong default stack. Compact question rounds. Batteries ready, configured only
              when the product earns them.
            </p>
            <a
              href="#runway"
              className="group inline-flex items-center gap-3 justify-self-start text-xs font-bold uppercase tracking-[0.18em] sm:justify-self-end"
            >
              See the runway
              <span className="grid size-9 place-items-center border border-foreground transition-transform duration-300 group-hover:translate-x-1">
                <MoveRight className="size-4" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        <aside className="rise-in flex flex-col justify-between py-9 [animation-delay:160ms] lg:pl-9">
          <div className="border-t-4 border-primary bg-card p-5 paper-shadow sm:p-7">
            <p className="mb-8 text-[10px] font-bold uppercase tracking-[0.24em] text-muted-foreground">
              Your first move
            </p>
            <p className="font-serif text-3xl leading-tight tracking-[-0.02em] sm:text-4xl">
              Paste one prompt into your coding agent.
            </p>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              It brings in the repository, starts the interview, writes the product brief, and keeps
              going through build and deployment.
            </p>
            <CopyPrompt />
          </div>

          <div className="mt-12">
            <div className="mb-4 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em]">
              <span>Capability path</span>
              <span className="text-muted-foreground">Included baseline</span>
            </div>
            {paths.map((path) => (
              <div
                key={path.label}
                className="grid grid-cols-[1fr_auto] items-center border-t border-foreground/50 py-3 last:border-b"
              >
                <span className="flex items-center gap-3 text-sm font-bold">
                  <span
                    className={`size-2 rounded-full ${path.active ? "bg-primary" : "border border-foreground/45"}`}
                  />
                  {path.label}
                </span>
                <span className="text-xs text-muted-foreground">{path.detail}</span>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section id="runway" className="scroll-mt-5 py-16 sm:py-24">
        <div className="mb-12 grid gap-5 sm:grid-cols-[auto_1fr] sm:items-end">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">The runway</p>
          <h2 className="max-w-4xl font-serif text-[clamp(2.8rem,6vw,6rem)] leading-[0.9] tracking-[-0.045em] sm:justify-self-end sm:text-right">
            From loose thought to useful evidence.
          </h2>
        </div>

        <ol className="grid border-t border-foreground/70 md:grid-cols-2 xl:grid-cols-4">
          {steps.map(([number, title, description], index) => (
            <li
              key={number}
              className="group relative min-h-64 border-b border-foreground/70 p-5 transition-colors duration-300 hover:bg-secondary/70 md:border-r xl:min-h-80"
            >
              <div className="flex items-start justify-between">
                <span className="font-serif text-5xl italic text-primary">{number}</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  {index === 3 ? "Release" : "Decision"}
                </span>
              </div>
              <div className="absolute inset-x-5 bottom-6">
                <h3 className="font-serif text-3xl tracking-[-0.025em]">{title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <footer className="flex flex-col gap-3 border-t border-foreground/70 py-5 text-xs font-medium tracking-[0.04em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>Next.js · tRPC · Better Auth · Drizzle · AI SDK · shadcn/ui</span>
        <span>Small first. Real all the way through.</span>
      </footer>
    </main>
  );
}
