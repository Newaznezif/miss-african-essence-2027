import { AdminView } from "@/features/demo/admin";
export default async function Page({ params }: { params: Promise<{ section: string[] }> }) {
  return <AdminView section={(await params).section} />;
}
