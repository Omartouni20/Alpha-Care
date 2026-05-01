import useTrackSectionView from '../hooks/useTrackSectionView';

export default function SectionTracker({ page, section, children, className = '' }) {
  const ref = useTrackSectionView({ page, section });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
