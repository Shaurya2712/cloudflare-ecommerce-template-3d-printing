import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CustomPrintingFAB } from "@/components/ui/CustomPrintingFAB";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="pointer-events-auto mx-auto w-full max-w-[1920px]">
        {children}
      </main>
      <Footer />
      <CustomPrintingFAB />
    </>
  );
}
