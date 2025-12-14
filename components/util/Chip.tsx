interface Props {
  children: React.ReactNode;
}

export const Chip = ({ children }: Props) => {
  return (
    <span className="px-3 py-1.5 text-xs bg-zinc-700 text-zinc-50 rounded">
      {children}
    </span>
  );
};
