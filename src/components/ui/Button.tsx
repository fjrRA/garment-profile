type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "whatsapp" | "dark" | "outline";
  className?: string;
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const baseClass =
    "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold transition";

  const variants = {
    primary: "bg-orange-500 text-white hover:bg-orange-600",
    secondary:
      "border border-white/30 bg-white/10 text-white hover:bg-white/20",
    whatsapp: "bg-green-600 text-white hover:bg-green-700",
    dark: "bg-slate-950 text-white hover:bg-slate-800",
    outline:
      "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50",
  };

  const buttonClass = `${baseClass} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={buttonClass}>
        {children}
      </a>
    );
  }

  return <button className={buttonClass}>{children}</button>;
}