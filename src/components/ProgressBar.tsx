interface Props {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: Props) {
  const percent = Math.min(100, Math.round((current / total) * 100));

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm font-semibold text-slate-500">
        <span>
          Question {current} / {total}
        </span>
        <span>{percent}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white shadow-inner">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand to-rose transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

