import LifeLanding from "@/components/LifeLanding";
import { lifePage } from "@/lib/content/life-page";
import { spokeMetadata, SpokeSchema } from "@/components/spokes/SpokeSeo";

export const metadata = spokeMetadata(lifePage);

export default function Page() {
  return (
    <>
      <SpokeSchema page={lifePage} />
      <LifeLanding />
    </>
  );
}
