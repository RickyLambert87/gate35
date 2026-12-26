import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-8 px-4 py-12">
      <Link href="/" aria-label="Gate 35 Home">
        <BrandLogo />
      </Link>
      {children}
    </div>
  );
};

export default Layout;
