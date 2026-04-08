interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = ({ label, error, className, ...props }: InputProps) => (
  <div className="flex flex-col gap-1 w-full">
    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</label>
    <input 
      className={`p-2.5 border rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${error ? 'border-red-500' : 'border-slate-200'} ${className}`}
      {...props}
    />
    {error && <span className="text-red-500 text-xs italic">{error}</span>}
  </div>
);