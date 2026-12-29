import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ContactCTA } from "@/components/ContactCTA";
import { LanguageText } from "@/components/LanguageText";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { relatedLegacyPages, servicePages, type ServicePage } from "@/data/services";

export function ServiceLinks({ slugs }: { slugs: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {slugs.map((slug) => {
        const service = servicePages[slug] ?? relatedLegacyPages[slug];
        return (
          <Link
            key={slug}
            href={"/" + slug}
            className="focus-ring group flex h-full flex-col rounded-2xl border border-green-deep/10 bg-white/80 p-6 transition hover:border-gold-muted/60 hover:bg-white"
          >
            <div className="mb-5 h-px w-12 bg-gold-muted/70 transition group-hover:w-20" />
            <h3 className="flex items-start justify-between gap-3 font-serif text-2xl font-semibold leading-snug text-green-forest">
              <span><LanguageText {...service.title} /></span>
              <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-gold-muted" aria-hidden />
            </h3>
            <p className="mt-3 text-left leading-7 text-muted"><LanguageText {...service.cardDescription} /></p>
          </Link>
        );
      })}
    </div>
  );
}

export function ServiceLanding({ service }: { service: ServicePage }) {
  const overview = service === servicePages["sluzby-pre-firmy"];
  return (
    <>
      <section className="border-b border-green-deep/10 py-12 sm:py-16">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <h1 className="font-serif text-4xl font-semibold leading-tight text-green-forest sm:text-5xl">
                <LanguageText {...service.title} />
              </h1>
              <p className="mt-5 max-w-2xl text-left text-xl leading-8 text-green-deep">
                <LanguageText {...service.intro} />
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/kontakt"><LanguageText sk="Dohodnite si konzultáciu" en="Arrange a consultation" /></Button>
                {overview ? null : service === servicePages["rodinna-mediacia"] ? (
                  <Button href="/ako-prebieha-mediacia" variant="secondary"><LanguageText sk="Ako prebieha mediácia" en="Mediation process" /></Button>
                ) : (
                  <Button href="/sluzby-pre-firmy" variant="secondary"><LanguageText sk="Služby pre firmy" en="Services for companies" /></Button>
                )}
              </div>
            </div>
            <div className="relative min-h-[220px] overflow-hidden rounded-2xl border border-green-deep/10 sm:min-h-[300px] lg:min-h-[340px]">
              <Image src={service.image} alt={service.imageAlt.sk} fill priority sizes="(max-width: 1023px) 100vw, 48vw" className="object-cover" />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl leading-tight text-green-forest sm:text-4xl">
                <LanguageText sk="Pre koho je služba určená" en="Who the service is for" />
              </h2>
              <p className="mt-5 text-left text-lg leading-8 text-muted"><LanguageText {...service.audience} /></p>
            </div>
            <div className="paper-panel rounded-2xl border border-green-deep/10 p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-green-forest sm:text-3xl">
                <LanguageText {...service.situationsTitle} />
              </h2>
              <ul className="mt-5 space-y-4">
                {service.situations.map((item) => (
                  <li key={item.sk} className="flex items-start gap-3 text-lg leading-7 text-muted">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-gold-muted" aria-hidden />
                    <span><LanguageText {...item} /></span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-green-deep/10 bg-white/60 py-14 sm:py-20">
        <Container>
          <SectionHeading
            title={overview ? <LanguageText sk="Naše služby pre firmy" en="Our services for companies" /> : <LanguageText sk="Súvisiace služby a informácie" en="Related services and information" />}
          />
          <div className="mt-8">
            <ServiceLinks slugs={service.related} />
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-3xl leading-tight text-green-forest sm:text-4xl">
              <LanguageText sk="Ako postupujeme" en="Our approach" />
            </h2>
            <p className="mt-5 text-left text-lg leading-8 text-muted"><LanguageText {...service.approach} /></p>
            <Button href="/kontakt" className="mt-7"><LanguageText sk="Dohodnite si konzultáciu" en="Arrange a consultation" /></Button>
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
