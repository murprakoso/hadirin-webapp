interface MobileContainerProps {
  children: React.ReactNode;
}

export default function MobileContainer({
  children,
}: MobileContainerProps) {
  return (
    <main className="min-h-screen w-full bg-background flex justify-center">
      <div
        className="
          min-h-screen
          w-full
          max-w-md
          bg-card
          px-4
        "
      >
        {children}
      </div>
    </main>
  );
}