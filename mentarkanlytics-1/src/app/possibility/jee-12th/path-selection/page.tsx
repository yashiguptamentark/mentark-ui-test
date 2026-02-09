import { redirect } from "next/navigation";

export default async function JEE12thPathSelectionPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const category = typeof params?.category === "string" ? params.category : "";
  const query = category ? `?category=${encodeURIComponent(category)}` : "";
  redirect(`/possibility/jee-12th/simulation-personalized${query}`);
}
