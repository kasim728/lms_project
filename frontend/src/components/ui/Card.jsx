export default function Card({ children, small = false, className = "" }) {
  return (
    <div className={`card ${small ? "card-sm" : ""} ${className}`.trim()}>
      {children}
    </div>
  );
}