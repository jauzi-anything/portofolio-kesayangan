import { DatabaseNotice, PageHeader } from "@/components/admin/page-parts";
import { PublicationsForm } from "@/components/admin/publications-form";
import { Fresh } from "@/components/admin/fresh";
import { adminGate } from "@/lib/admin";
import { readSettings } from "@/lib/content";

export default async function PublicationsPage() {
  const problem = await adminGate();
  return (
    <>
      <PageHeader title="Publications" description="Papers, HKI, thesis and certificates, shown together in one section on the home page." />
      {problem ? <DatabaseNotice problem={problem} /> : <Fresh><PublicationsForm initial={(await readSettings()).publications} /></Fresh>}
    </>
  );
}
