import { twMerge } from "tailwind-merge";

interface Props {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const OutlineButton = ({ children, className, onClick }: Props) => {
  return (
    <button
      onClick={onClick}
      className={twMerge(
        "px-4 py-2 rounded border border-zinc-700 text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer",
        className
      )}
    >
      {children}
    </button>
  );
};
