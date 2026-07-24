type Props = {
  children: React.ReactNode;
};

export default function ChatWindow({ children }: Props) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8">
        {children}
      </div>
    </div>
  );
}