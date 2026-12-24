import EmployerLanding from "@/components/EmployerLanding";
import { employersPage } from "@/lib/content/employers-page";
import { spokeMetadata, SpokeSchema } from "@/components/spokes/SpokeSeo";

export const metadata = spokeMetadata(employersPage);

export default function Page() {
  return (
    <>
      <SpokeSchema page={employersPage} />
      <EmployerLanding />
    </>
  );
}
