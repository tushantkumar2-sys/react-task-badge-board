import './Badge.css';

export default function Badge({ variant, children }) {
  return (
    <span className={`badge ${variant}`} aria-label={children}>
      {children}
    </span>
  );
}

