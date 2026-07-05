import type { LucideIcon } from "lucide-react"; 

type StatCardProps ={
    icon: LucideIcon;
    title: string;
    value: number;
}

export default function StatCard({
  icon: Icon,
  title,
  value,
}: StatCardProps) {
  return (
    <article className="stat-card">
      <div className="stat-icon">
        <Icon size={22} />
      </div>

      <div>
        <p className="stat-title">
          {title}
        </p>

        <strong className="stat-value">
          {value}
        </strong>
      </div>
    </article>
  );
}