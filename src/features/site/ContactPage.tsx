import { contactLinks, homeCopy } from "../../content/home";
import type { V2Locale } from "../../i18n/v2";
import ContactForm from "../home/ContactForm";
import { newTabLabel } from "./WorkCards";

type Props = { locale: V2Locale };

export default function ContactPage({ locale }: Props) {
  const t = homeCopy[locale];
  const newTab = newTabLabel(locale);

  return (
    <section className="section" id="contato" aria-labelledby="contato-h" data-enter>
      <div className="wrap grid grid--top">
        <div className="span-5 stack-6">
          <div className="section-head">
            <p className="t-label">{t.contact.eyebrow}</p>
            <h1 id="contato-h">{t.contact.title}</h1>
            <p className="t-lead">{t.contact.lead}</p>
          </div>
          <h2 className="sr-only">{t.contact.channels}</h2>
          <ul className="rows">
            <li><a className="rows__name live-link" href={`mailto:${contactLinks.email}`}>E-mail<small>{contactLinks.email}</small></a></li>
            <li><a className="rows__name live-link" href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<small>/in/jrvalerio</small><span className="sr-only"> ({newTab})</span></a></li>
            <li><a className="rows__name live-link" href={contactLinks.github} target="_blank" rel="noopener noreferrer">GitHub<small>JrValerio</small><span className="sr-only"> ({newTab})</span></a></li>
          </ul>
        </div>
        <div className="span-6 start-7">
          <ContactForm copy={t.contact.form} />
        </div>
      </div>
    </section>
  );
}
