import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "../_components/ui/PageHero";
import ConsultCTA from "../_components/ui/ConsultCTA";
import SectionTitle from "../_components/ui/SectionTitle";
import { categories } from "../_data/categories";
import { subTreatments } from "../_data/subTreatments";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.href.replace("/", "") }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = categories.find((c) => c.href === `/${categorySlug}`);
  if (!category) notFound();

  const items = subTreatments.filter((t) => t.category === category.key);

  return (
    <>
      <PageHero en={category.en} title={category.label} description={category.description} />

      <section className="py-20 md:py-32 px-6 bg-canvas">
        <div className="max-w-6xl mx-auto">
          <SectionTitle en="PROGRAMS" ko={`${category.label} 프로그램`} center />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {items.map((item) => (
              <Link
                key={item.slug}
                href={`${category.href}/${item.slug}`}
                className="group block border border-rule p-8 hover:border-primary transition-colors duration-300"
              >
                <h3 className="font-serif-ko text-ink text-xl font-light mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="font-sans-ko text-dim text-sm leading-relaxed">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConsultCTA
        title={`${category.label}, 지금 상담하세요`}
        subtitle={"교정 전문의와의 1:1 상담을 통해\n당신에게 꼭 맞는 방법을 설계해 드립니다."}
      />
    </>
  );
}
