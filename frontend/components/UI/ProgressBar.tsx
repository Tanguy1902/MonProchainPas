
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function ProgressBar({ current, total, color = "bg-blue-500" }: { current: number; total: number; color?: string }) {
  const percentage = Math.min(100, (current / total) * 100);

  return (
    <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden border-2 border-slate-300">
      <div 
        className={cn("h-full transition-all duration-500 ease-out rounded-full", color)}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
