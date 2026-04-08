export const Badge = ({ children, type }: { children: string, type: 'Active' | 'Inactive' | string }) => {
  const styles = type === 'Active' 
    ? "bg-green-100 text-green-700" 
    : type === 'Inactive' 
      ? "bg-red-100 text-red-700" 
      : "bg-slate-100 text-slate-600";

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-tight ${styles}`}>
      {children}
    </span>
  );
};