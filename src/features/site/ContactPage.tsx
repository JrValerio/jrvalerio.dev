import { SectionTitle, Tag } from "../../design-system";
import { contactLinks, homeCopy } from "../../content/home";
import type { V2Locale } from "../../i18n/v2";
import ContactForm from "../home/ContactForm";
import { newTabLabel } from "./ProjectGrid";

type Props = { locale: V2Locale };

const linkClass = "inline-flex min-h-[44px] items-center gap-3 font-bold hover:text-[var(--jv-accent)]";

export default function ContactPage({ locale }: Props) {
  const t = homeCopy[locale];
  const newTab = newTabLabel(locale);

  return (
    <div className="mx-auto grid w-full max-w-[1280px] gap-14 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <SectionTitle as="h1" eyebrow={t.contact.eyebrow}>{t.contact.title}</SectionTitle>
        <p className="max-w-md text-lg leading-relaxed text-[var(--jv-muted)]">{t.contact.lead}</p>
        <h2 className="sr-only">{t.contact.channels}</h2>
        <ul className="flex flex-col gap-3">
          <li><a className={linkClass} href={`mailto:${contactLinks.email}`}><Tag>E-mail</Tag>{contactLinks.email}</a></li>
          <li><a className={linkClass} href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer"><Tag>LinkedIn</Tag>/in/jrvalerio<span className="sr-only"> ({newTab})</span></a></li>
          <li><a className={linkClass} href={contactLinks.github} target="_blank" rel="noopener noreferrer"><Tag>GitHub</Tag>JrValerio<span className="sr-only"> ({newTab})</span></a></li>
        </ul>
      </div>
      <ContactForm copy={t.contact.form} />
    </div>
  );
}
