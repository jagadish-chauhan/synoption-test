interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'danger';
    fullWidth?: boolean;
}

export const Button = ({ variant = 'primary', fullWidth, className, children, ...props }: ButtonProps) => {
    const baseStyles = "px-4 py-2 rounded-lg font-semibold transition-all duration-200 text-sm disabled:opacity-50";

    const variants = {
        primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm",
        secondary: "bg-slate-100 text-slate-700 hover:bg-slate-200",
        outline: "border-2 border-slate-200 text-slate-600 hover:border-indigo-600 hover:text-indigo-600",
        danger: "bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};