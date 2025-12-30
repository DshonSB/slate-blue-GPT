
export function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={
        "inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition " +
        className
      }
    >
      {children}
    </button>
  );
}

export function Card({ children, className = "" }) {
  return <div className={"rounded-2xl border " + className}>{children}</div>;
}

export function CardHeader({ children }) {
  return <div className="p-4 border-b border-slate-800">{children}</div>;
}

export function CardContent({ children, className = "" }) {
  return <div className={"p-4 " + className}>{children}</div>;
}

export function CardTitle({ children }) {
  return <h3 className="font-semibold">{children}</h3>;
}

export function Badge({ children, className = "" }) {
  return (
    <span className={"inline-flex items-center rounded-full px-3 py-1 text-xs " + className}>
      {children}
    </span>
  );
}
