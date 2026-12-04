import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getContent } from "@/lib/content";

/** Shell for the public pages: navbar and footer. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await getContent();
  return (
    <>
      <Navbar brand={profile.shortName.toLowerCase()} />
      <main>{children}</main>
      <Footer name={profile.name} />
    </>
  );
}
