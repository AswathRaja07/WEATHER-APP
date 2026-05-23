import { Separator } from '@/components/ui/separator';

export function Footer() {
  return (
    <footer className="mt-8 pb-2 text-sm text-slate-300/70">
      <Separator className="mb-4 bg-white/10" />
      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p>Built with React, Vite, Tailwind CSS, shadcn-style components, and OpenWeatherMap.</p>
        <p>Designed for responsive deployment on GitHub and Vercel.</p>
      </div>
    </footer>
  );
}
