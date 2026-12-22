import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  Features,
  OfferGrid,
  FAQ,
  ContactPanel,
} from "../components/Common";
import { ContactButton } from "../components/Contact";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero friendly-hero">
        <div className="wrap hero-inner">
          <HeroCopy eyebrow="Banho e tosa no Vista Alegre" />
          <Photo />
        </div>
      </section>
      <section className="wrap section">
        <div className="split-story">
          <div>
            <h2>O cuidado pode ser mais prático.</h2>
            <p>
              A tele-busca é divulgada pela loja. Consulte a disponibilidade, a
              cobertura e as condições de transporte.
            </p>
            <ContactButton subject="tele-busca">
              Consultar tele-busca
            </ContactButton>
          </div>
          <div className="pickup-flow">
            {business.steps.map(([title, desc]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <OfferGrid title="Cuidado de amigo, de verdade" />
      <Features />
      <FAQ />
      <ContactPanel />
    </>
  );
}
