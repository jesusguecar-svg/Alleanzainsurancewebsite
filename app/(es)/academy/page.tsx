import SpokeExperience from "@/components/spokes/SpokeExperience";
import { academyPage } from "@/lib/content/academy-page";
import { spokeMetadata, SpokeSchema } from "@/components/spokes/SpokeSeo";

export const metadata = spokeMetadata(academyPage);

export default function Page() {
  return (
    <>
      <SpokeSchema page={academyPage} />
      <SpokeExperience page={academyPage} />
    </>
  );
}
