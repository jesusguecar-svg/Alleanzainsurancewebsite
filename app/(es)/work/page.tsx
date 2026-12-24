import WorkPage from "@/components/WorkPage";
import { workPage } from "@/lib/content/work-page";
import { spokeMetadata, SpokeSchema } from "@/components/spokes/SpokeSeo";

export const metadata = spokeMetadata(workPage);

export default function Page() {
  return (
    <>
      <SpokeSchema page={workPage} />
      <WorkPage />
    </>
  );
}
