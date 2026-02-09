import { redirect } from "next/navigation";

export default async function NEETRepeaterPathSelectionPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const category = typeof params?.category === "string" ? params.category : "";
  const query = category ? `?category=${encodeURIComponent(category)}` : "";
  redirect(`/possibility/neet-repeater/simulation-personalized${query}`);
}
