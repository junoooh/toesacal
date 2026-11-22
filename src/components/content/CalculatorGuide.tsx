import Link from "next/link";
import Card from "@/components/ui/Card";
import { getArticlesByCategory, getCategory } from "@/lib/mock/articles";

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type GuideFaq = {
  q: string;
  a: string;
};

type CalculatorGuideProps = {
  /** 계산 방법·조건 등을 설명하는 본문 섹션 */
  sections: GuideSection[];
  /** 자주 묻는 질문 (FAQ 구조화 데이터로도 출력됩니다) */
  faqs: GuideFaq[];
  /** 관련 정보글을 가져올 카테고리 slug 목록 */
  relatedCategories: string[];
};

export default function CalculatorGuide({
  sections,
  faqs,
  relatedCategories,
}: CalculatorGuideProps) {
  const relatedArticles = relatedCategories.flatMap((categorySlug) => {
    const category = getCategory(categorySlug);
    return getArticlesByCategory(categorySlug).map((article) => ({
      ...article,
      categoryLabel: category?.label ?? "",
    }));
  });

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <div className="mx-auto mt-16 max-w-3xl">
      {faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {sections.map((section) => (
        <section key={section.heading} className="mt-12 first:mt-0">
          <h2 className="text-xl text-text sm:text-2xl">{section.heading}</h2>
          <div className="mt-4 flex flex-col gap-4 text-sm leading-relaxed text-text">
            {section.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          {section.bullets && section.bullets.length > 0 && (
            <ul className="mt-4 flex flex-col gap-2.5">
              {section.bullets.map((bullet, i) => (
                <li
                  key={i}
                  className="flex gap-2.5 text-sm leading-relaxed text-text"
                >
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {faqs.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl text-text sm:text-2xl">자주 묻는 질문</h2>
          <div className="mt-5 flex flex-col gap-3">
            {faqs.map((faq) => (
              <Card key={faq.q} className="p-5">
                <h3 className="text-base font-bold text-text">Q. {faq.q}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-sub">
                  {faq.a}
                </p>
              </Card>
            ))}
          </div>
        </section>
      )}

      {relatedArticles.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl text-text sm:text-2xl">더 자세히 알아보기</h2>
          <p className="mt-2 text-sm text-sub">
            궁금한 점이 더 있다면 아래 정보글에서 사례별로 자세히 확인해보세요.
          </p>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {relatedArticles.map((article) => (
              <Link
                key={`${article.category}/${article.slug}`}
                href={`/articles/${article.category}/${article.slug}`}
                className="group flex flex-col gap-1 rounded-2xl border border-border bg-surface p-4 transition hover:border-primary"
              >
                <span className="text-xs font-bold text-primary">
                  {article.categoryLabel}
                </span>
                <span className="text-sm font-bold text-text group-hover:text-primary">
                  {article.title}
                </span>
                <span className="text-xs leading-relaxed text-sub">
                  {article.excerpt}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
