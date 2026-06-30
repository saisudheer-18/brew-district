export default function Card({ children, className = '', ...props }) {
  return (
    <div className={`rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-card ${className}`} {...props}>
      {children}
    </div>
  );
}
