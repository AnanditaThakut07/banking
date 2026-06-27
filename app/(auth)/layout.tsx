

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen w-full items-start justify-start p-10">
      {children}
    </main>
  );
}