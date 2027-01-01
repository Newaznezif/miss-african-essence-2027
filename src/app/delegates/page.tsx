import { ContentPage } from "@/components/content-page";
import { publicPages } from "@/features/public-content/pages";
export const metadata = { title: publicPages.delegates.title };
export default function Page() {
  return <ContentPage label="Public information" {...publicPages.delegates} />;
}
