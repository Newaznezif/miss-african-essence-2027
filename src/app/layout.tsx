import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { parsePublicEnv } from "@/lib/config/public-env";
import { DemoProvider } from "@/features/demo/provider";
import "./globals.css";
import "./demo.css";
import "./refinement.css";
import "./scan-refinement.css";
import "./photography.css";
const environment = parsePublicEnv({
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
});
export const metadata: Metadata = {
  metadataBase: new URL(environment.NEXT_PUBLIC_APP_URL),
  title: { default: "Miss African Essence 2027", template: "%s | Miss African Essence 2027" },
  description:
    "The home of Miss African Essence 2027. Discover the vision and follow event updates.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <DemoProvider>
          <main id="main">{children}</main>
        </DemoProvider>
        <SiteFooter />
      </body>
    </html>
  );
}
