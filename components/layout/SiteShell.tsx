import Image from "next/image";
import RouteHeader from "@/components/layout/RouteHeader";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex h-dvh w-screen items-center justify-center overflow-hidden bg-page p-0 sm:p-3 lg:p-4">
      <div className="site-plate relative flex h-full w-full flex-col overflow-hidden bg-surface-card shadow-2xl shadow-black/40 sm:rounded-[28px]">
        <RouteHeader />
        <Image
          src="/marcadagua.png"
          alt=""
          aria-hidden
          width={520}
          height={360}
          priority
          className="pointer-events-none absolute bottom-0 left-0 z-0 w-[38vw] max-w-[390px] select-none opacity-[0.08]"
        />
        <div className="relative z-10 min-h-0 flex-1">{children}</div>
      </div>
    </main>
  );
}
