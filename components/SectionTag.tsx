export function SectionTag({
  text,
  variant = "light",
}: {
  text: string;
  variant?: "light" | "dark";
}) {
  const borderColor =
    variant === "dark" ? "border-[#1e2f59]" : "border-white";
  const textColor =
    variant === "dark" ? "text-[#1e2f59]" : "text-white";

  return (
    <div
      className={`flex items-start px-4 py-2 md:px-[14px] md:py-[10px] rounded-full border-2 ${borderColor} shrink-0`}
    >
      <p
        className={`font-bold text-xs md:text-sm ${textColor} uppercase whitespace-nowrap`}
      >
        {text}
      </p>
    </div>
  );
}
