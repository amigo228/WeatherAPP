import ClientCard from "@/app/city/[name]/ClientCard";

export default async function DynamicCardPage({ params }) {
  const resolvedParams =
    params && typeof params.then === "function" ? await params : params;
  const name = resolvedParams?.name
    ? decodeURIComponent(resolvedParams.name)
    : null;

  if (!name) return <div>City not found</div>;

  return <ClientCard name={name} />;
}
