interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  action?: React.ReactNode;
}

export default function SectionHeader({ eyebrow, title, action }: SectionHeaderProps) {
  return (
    <div className="section-head section-head-row">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {action}
    </div>
  );
}