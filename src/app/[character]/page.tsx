import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AizenLayout } from "@/components/layouts/AizenLayout";
import { AyanokojiLayout } from "@/components/layouts/AyanokojiLayout";
import { ComingSoonLayout } from "@/components/layouts/ComingSoonLayout";
import { MakiLayout } from "@/components/layouts/MakiLayout";
import { MegumiLayout } from "@/components/layouts/MegumiLayout";
import { characterIds, getTheme } from "@/content/themes";

type Params = { character: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return characterIds.map((character) => ({ character }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const theme = getTheme((await params).character);
  return { title: theme ? theme.name : "Not found" };
}

/**
 * One route per character. To ship a new experience, build its layout component
 * and swap it in here in place of <ComingSoonLayout />.
 */
export default async function CharacterPage({ params }: { params: Promise<Params> }) {
  const theme = getTheme((await params).character);
  if (!theme) notFound();

  // Page background lives on <html> so the particle layer stays visible behind
  // the content. Rendered on the server too, so there is no flash before hydration.
  const pageBackground = (
    <style>{`html{background-color:${theme.palette.bg};color-scheme:${theme.scheme}}`}</style>
  );

  switch (theme.id) {
    case "ayanokoji":
      return (
        <>
          {pageBackground}
          <AyanokojiLayout />
        </>
      );
    case "megumi":
      return (
        <>
          {pageBackground}
          <MegumiLayout />
        </>
      );
    case "aizen":
      return (
        <>
          {pageBackground}
          <AizenLayout />
        </>
      );
    case "maki":
      return (
        <>
          {pageBackground}
          <MakiLayout />
        </>
      );
    default:
      return (
        <>
          {pageBackground}
          <ComingSoonLayout theme={theme} />
        </>
      );
  }
}
