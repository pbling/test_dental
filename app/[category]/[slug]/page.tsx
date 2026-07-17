import { notFound } from "next/navigation";
import SubTreatmentTemplate from "../../_components/sub/SubTreatmentTemplate";
import { categories } from "../../_data/categories";
import { subTreatments } from "../../_data/subTreatments";

export function generateStaticParams() {
  return subTreatments.map((t) => ({
    category: t.categoryHref.replace("/", ""),
    slug: t.slug,
  }));
}

export default async function SubTreatmentPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category: categorySlug, slug } = await params;
  const category = categories.find((c) => c.href === `/${categorySlug}`);
  if (!category) notFound();

  const item = subTreatments.find(
    (t) => t.category === category.key && t.slug === slug
  );
  if (!item) notFound();

  return <SubTreatmentTemplate {...item} />;
}
