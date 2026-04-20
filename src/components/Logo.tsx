import logo from "@/assets/logo.png";

interface LogoProps {
  size?: number;
  className?: string;
  showWordmark?: boolean;
}

export const Logo = ({ size = 40, className = "", showWordmark = true }: LogoProps) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <img
      src={logo}
      alt="Vitalis logo"
      width={size}
      height={size}
      className="object-contain"
      style={{ width: size, height: size }}
    />
    {showWordmark && (
      <div className="leading-none">
        <div className="font-display text-2xl font-semibold tracking-tight text-foreground">
          ULTRACAPS
        </div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1">
          Suplementos
        </div>
      </div>
    )}
  </div>
);
