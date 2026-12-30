import Link from "next/link";
import { tools } from "../tools";
import Compare from "../Compare";
import Talk from "../Talk";
import Documents from "../Documents";
import Check from "../Check";
import Poll from "../Poll";
import "../career.css";

const pages = {
  compare: Compare,
  talk: Talk,
  docs: Documents,
  check: Check,
  poll: Poll,
};
type Props = { params: Promise<{ tool: keyof typeof pages }> };
export const dynamicParams = false;
export const generateStaticParams = () => tools.map(([tool]) => ({ tool }));
export async function generateMetadata({ params }: Props) {
  const { tool } = await params;
  const [, title, description] = tools.find(([id]) => id === tool)!;
  return { title, description, alternates: { canonical: "/career/" + tool } };
}
export default async function Page({ params }: Props) {
  const { tool } = await params;
  const Component = pages[tool];
  const [, title, description] = tools.find(([id]) => id === tool)!;
  return (
    <div className="career mx-auto max-w-4xl px-4 pb-20 sm:px-6">
      <nav
        aria-label="퇴사·이직 도구"
        className="mb-8 flex flex-wrap gap-x-5 gap-y-2 border-b border-border py-4 text-sm"
      >
        {tools.map(([id, label]) => (
          <Link
            key={id}
            href={"/career/" + id}
            aria-current={id === tool ? "page" : undefined}
            className="py-1 hover:text-primary-dark aria-[current]:font-bold aria-[current]:text-primary-dark"
          >
            {label}
          </Link>
        ))}
      </nav>
      <h1 className="text-3xl tracking-tight text-slate-900">{title}</h1>
      <p className="mt-2 mb-6 text-slate-600">{description}</p>
      <Component />
    </div>
  );
}
