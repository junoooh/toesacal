import Simulation from "@/components/content/Simulation";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import AdSlot from "@/components/ui/AdSlot";
import Disclaimer from "@/components/ui/Disclaimer";
import {
  ARTICLES,
  getArticle,
  getArticlesByCategory,
  getCategory,
} from "@/lib/mock/articles";
import { ARTICLE_EXTRAS } from "@/lib/mock/articleExtras";
import { getHumanize } from "@/lib/mock/articleHumanize";
import { SITE_NAME, SITE_URL } from "@/lib/site";

import IncludedWageCalculator from "@/components/calculators/IncludedWageCalculator";

type PageParams = { category: string; slug: string };

/** **굵게** 표기를 강조 태그로 바꿔 렌더링합니다. */
function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-bold text-text">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function generateStaticParams(): PageParams[] {
  return ARTICLES.map((article) => ({
    category: article.category,
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const article = getArticle(category, slug);
  return {
    title: article ? article.title : "정보글",
    description: article?.excerpt,
    alternates: { canonical: `/articles/${category}/${slug}` },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { category, slug } = await params;
  const categoryInfo = getCategory(category);
  const article = getArticle(category, slug);

  if (!categoryInfo || !article) {
    notFound();
  }

  const extra = ARTICLE_EXTRAS[slug] ?? {};
  const humanize = getHumanize(slug);
  const body = [...article.body, ...(extra.extraBody ?? [])];
  const relatedArticles = getArticlesByCategory(category).filter(
    (a) => a.slug !== slug
  );
  const midpoint = Math.ceil(body.length / 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        author: { "@type": "Organization", name: SITE_NAME },
        publisher: { "@type": "Organization", name: SITE_NAME },
        mainEntityOfPage: `${SITE_URL}/articles/${category}/${slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "정보글",
            item: `${SITE_URL}/articles`,
          },
          { "@type": "ListItem", position: 3, name: article.title },
        ],
      },
      ...(extra.faq && extra.faq.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: extra.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="mx-auto max-w-2xl px-5 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href={`/articles`}
        className="text-xs font-bold text-primary hover:underline"
      >
        ← 정보글 목록으로
      </Link>

      <p className="mt-4 text-sm font-bold text-primary">
        {categoryInfo.label}
      </p>
      <h1 className="mt-2 text-2xl text-text sm:text-3xl">{article.title}</h1>

      {humanize?.empathy && (
        <p className="mt-5 border-l-2 border-primary/40 pl-4 text-sm leading-relaxed text-sub">
          {humanize.empathy}
        </p>
      )}

      {category === "holiday-pay" && slug === "included-hourly-wage" && (
        <IncludedWageCalculator />
      )}

      <div className="mt-6 flex flex-col gap-4 text-sm leading-relaxed text-text">
        {body.slice(0, midpoint).map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}

        {article.study && <Simulation study={article.study} />}
        {!article.study && <AdSlot />}

        {body.slice(midpoint).map((paragraph, i) => (
          <p key={midpoint + i}>{paragraph}</p>
        ))}
      </div>

      {article.study && <AdSlot className="mt-8" />}
      {humanize?.scenario && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="border-b border-border bg-bg px-5 py-3">
            <p className="text-xs font-bold text-sub">이런 상황, 자주 있습니다</p>
            <p className="mt-0.5 font-bold text-text">{humanize.scenario.title}</p>
          </div>
          <div className="px-5 py-4">
            {humanize.scenario.story.map((p, i) => (
              <p
                key={i}
                className={`text-sm leading-relaxed text-sub ${i > 0 ? "mt-3" : ""}`}
              >
                {renderInline(p)}
              </p>
            ))}
            <div className="mt-4 rounded-xl bg-primary/5 px-4 py-3">
              <p className="text-sm leading-relaxed text-text">
                <span className="font-bold text-primary">여기서 갈립니다 · </span>
                {renderInline(humanize.scenario.point)}
              </p>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-sub">
              위 상황은 상담에서 자주 반복되는 유형을 이해하기 쉽게 재구성한 예시입니다.
              특정 개인의 사례가 아니며, 세부 조건에 따라 결과는 달라집니다.
            </p>
          </div>
        </div>
      )}

      {humanize?.mistakes && humanize.mistakes.length > 0 && (
        <section className="mt-8">
          <h2 className="text-lg text-text">많이들 여기서 실수합니다</h2>
          <div className="mt-4 flex flex-col gap-3">
            {humanize.mistakes.map((m, i) => (
              <Card key={i} className="p-5">
                <p className="flex items-start gap-2 text-sm font-bold text-text">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-warning-bg text-[11px] font-extrabold text-warning"
                  >
                    !
                  </span>
                  <span>{m.mistake}</span>
                </p>
                <p className="mt-2 pl-7 text-sm leading-relaxed text-sub">
                  {renderInline(m.why)}
                </p>
              </Card>
            ))}
          </div>
        </section>
      )}

      {extra.faq && extra.faq.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg text-text">자주 묻는 질문</h2>
          <div className="mt-4 flex flex-col gap-3">
            {extra.faq.map((f, i) => (
              <Card key={i} className="p-5">
                <p className="text-sm font-bold text-text">Q. {f.q}</p>
                <p className="mt-2 text-sm leading-relaxed text-sub">{f.a}</p>
              </Card>
            ))}
          </div>
        </section>
      )}

      <div className="mt-10">
        <Disclaimer />
      </div>

      {extra.sources && extra.sources.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-bold text-text">참고 자료</h2>
          <ul className="mt-2 flex flex-col gap-1.5">
            {extra.sources.map((s) => (
              <li key={s.url} className="text-sm">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {relatedArticles.length > 0 && (
        <div className="mt-10">
          {/* 같은 광고 단위를 한 페이지에 중복 노출할 수 없어 본문 중간 1회만 사용합니다. */}
          <Card className="p-6">
            <h2 className="text-base text-text">
              {categoryInfo.label} 관련 글 더 보기
            </h2>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {(article.study ? relatedArticles.filter(item => item.study?.link === article.study?.link) : relatedArticles).map((related) => (
                <Button
                  key={related.slug}
                  href={`/articles/${category}/${related.slug}`}
                  variant="outline"
                  className="justify-start text-left"
                >
                  {related.title}
                </Button>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
