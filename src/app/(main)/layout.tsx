import { TopNavbar } from "@/components/layout/TopNavbar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#0a0a0f" }}>
      <TopNavbar />
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
