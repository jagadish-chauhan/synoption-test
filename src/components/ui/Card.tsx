export const Card = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <div className={`bg-white border border-slate-200 rounded-xl shadow-sm p-6 ${className}`}>
        {children}
    </div>
);