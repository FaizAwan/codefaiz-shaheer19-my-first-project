interface SkeletonProps {
  lines?: number;
}

export default function Skeleton({ lines = 3 }: SkeletonProps) {
  return (
    <div className="skeleton" aria-busy="true" aria-label="Loading">
      {Array.from({ length: lines }).map((_, i) => (
        <span key={i} className="skeleton-line" />
      ))}
    </div>
  );
}