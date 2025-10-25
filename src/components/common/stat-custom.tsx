type TStat = {
  label: string;
  value: string | number;
};

type TStatsGridProps = {
  stats: TStat[];
  className?: string;
};

export default function StatCustom({ stats, className }: TStatsGridProps) {
  return (
    <div
      className={`flex justify-around text-center text-sm mt-3 ${className}`}
    >
      {stats.map((stat, idx) => (
        <div key={idx}>
          <p className="font-bold">{stat.value}</p>
          <p className="text-gray-500 ">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
