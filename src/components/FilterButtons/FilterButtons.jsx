import './FilterButtons.css';

const FILTERS = [
  { key: 'ALL', label: 'All' },
  { key: 'COMPLETED', label: 'Completed' },
  { key: 'PENDING', label: 'Pending' },
  { key: 'HIGH', label: 'High Priority' },
  { key: 'MEDIUM', label: 'Medium Priority' },
  { key: 'LOW', label: 'Low Priority' }
];

export default function FilterButtons({ current, onChange }) {
  return (
    <div className="filterWrap" role="group" aria-label="Task filters">
      {FILTERS.map((f) => {
        const isActive = current === f.key;
        return (
          <button
            key={f.key}
            type="button"
            className={`filterBtn ${isActive ? 'active' : ''}`}
            onClick={() => onChange(f.key)}
            aria-pressed={isActive}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}

