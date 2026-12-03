import Image from "next/image";
import Link from "next/link";
import { AvailabilityBadge, Button, SectionTitle, StatList } from "../../design-system";
import { heroStats, homeCopy, homeProjects } from "../../content/home";
import { toLocalePath, type V2Locale } from "../../i18n/v2";
import ProjectGrid from "../site/ProjectGrid";

type Props = { locale: V2Locale; prefixed: boolean };

const container = "mx-auto w-full max-w-[1280px] px-5 md:px-10";

/** Short home: who, what, three featured projects and one way to get in touch. */
export default function HomePage({ locale, prefixed }: Props) {
  const t = homeCopy[locale];
  const path = (p: string) => toLocalePath(p, locale, prefixed);
  const featured = homeProjects.filter((p) => p.featured);

  return (
    <>
      <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-[var(--jv-border)]">
        <div className={`${container} relative z-10 grid items-center gap-10 py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:py-24`}>
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <AvailabilityBadge>{t.hero.available}</AvailabilityBadge>
            </div>
            <p className="origin-left -rotate-3 font-[family-name:var(--jv-font-script)] text-3xl text-[var(--jv-accent)] md:text-4xl">{t.hero.hello}</p>
            <h1 id="hero-title" className="font-[family-name:var(--jv-font-display)] text-[clamp(3.25rem,9vw,7rem)] leading-[0.9] uppercase">
              <span className="block">Amaro</span>
              {/* Extra top room so the acute accent on the Ú clears the line above. */}
              <span className="block pt-[0.2em]">
                Júnior<span aria-hidden="true" className="text-[var(--jv-accent)]">.</span>
              </span>
            </h1>
            <p className="text-[15px] font-extrabold tracking-[0.1em] text-[var(--jv-accent)] uppercase">{t.hero.role}</p>
            <p className="max-w-[30rem] text-base leading-relaxed text-[var(--jv-muted)] md:text-lg">{t.hero.pitch}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
              <Button href={path("/v2/projetos")}>
                {t.hero.ctaProjects} <span aria-hidden="true">→</span>
              </Button>
              <Button href={path("/v2/sobre#processo")} variant="link">{t.hero.ctaAgent}</Button>
            </div>
            <div className="pt-4">
              <StatList
                layout="row"
                label={t.hero.statsLabel}
                items={[
                  { value: heroStats.yearsCoding, label: t.hero.stats.years },
                  { value: heroStats.productsLive, label: t.hero.stats.products },
                  { value: heroStats.agentPullRequests, label: t.hero.stats.prs },
                ]}
              />
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[420px] lg:max-w-[480px]">
            <Image
              src="/img/amaro-portrait.webp"
              alt={t.hero.portraitAlt}
              width={1200}
              height={1500}
              preload
              sizes="(min-width: 1024px) 480px, (min-width: 640px) 420px, 90vw"
              className="aspect-[4/5] h-auto w-full rounded-lg border border-[var(--jv-border)] object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="destaques-title" className="border-b border-[var(--jv-border)] py-16 md:py-24">
        <div className={`${container} flex flex-col gap-10`}>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionTitle id="destaques-title" eyebrow={t.home.featuredEyebrow}>{t.home.featuredTitle}</SectionTitle>
            <Link
              href={path("/v2/projetos")}
              className="inline-flex min-h-[44px] items-center gap-2 font-extrabold underline decoration-[var(--jv-accent)] underline-offset-4 hover:text-[var(--jv-accent)]"
            >
              {t.home.seeAllProjects} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ProjectGrid locale={locale} prefixed={prefixed} projects={featured} />
        </div>
      </section>

      <section aria-labelledby="cta-title" className="py-16 md:py-24">
        <div className={`${container} flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between`}>
          <div className="flex max-w-2xl flex-col gap-4">
            <h2 id="cta-title" className="font-[family-name:var(--jv-font-display)] text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] uppercase">
              {t.home.ctaTitle}
            </h2>
            <p className="text-lg leading-relaxed text-[var(--jv-muted)]">{t.home.ctaText}</p>
          </div>
          <Button href={path("/v2/contato")}>
            {t.home.ctaButton} <span aria-hidden="true">↗</span>
          </Button>
        </div>
      </section>
    </>
  );
}
