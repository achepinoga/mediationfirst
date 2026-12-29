import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ServiceCard({ title, href }: { title: string; href?: string }) {
  const className = "group block rounded-2xl border border-green-deep/10 bg-white/75 p-5 transition hover:border-gold-muted/60 hover:bg-white";
  const content = (
    <>
      <div className="mb-8 h-px w-12 bg-gold-muted/70 transition group-hover:w-20" />
      <div className="flex items-end justify-between gap-4">
        <h3 className="font-serif text-xl text-green-forest">{title}</h3>
        {href && <ArrowUpRight className="h-4 w-4 shrink-0 text-gold-muted" aria-hidden />}
      </div>
    </>
  );
  return href ? <Link className={className + " focus-ring"} href={href}>{content}</Link> : <div className={className}>{content}</div>;
}
