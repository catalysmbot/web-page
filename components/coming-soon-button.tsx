type ComingSoonButtonProps = {
  size?: "sm" | "md";
  className?: string;
};

const sizeStyles = {
  sm: "h-9 px-4 text-sm",
  md: "h-12 px-7 text-sm",
};

export function ComingSoonButton({
  size = "md",
  className = "",
}: ComingSoonButtonProps) {
  return (
    <span
      title="The Catalysm app is coming soon"
      className={`inline-flex cursor-default items-center rounded-full border border-white/10 bg-white/[0.04] font-medium text-zinc-400 ${sizeStyles[size]} ${className}`}
    >
      App · Coming soon
    </span>
  );
}
