import { PortalView } from "@/features/demo/portal";
export default async function Page({ params }: { params: Promise<{ section: string[] }> }) {
  return <PortalView section={(await params).section} />;
}
