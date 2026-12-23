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
      <section className="section friendly-promise">
        <div className="wrap split-story">
          <div>
            <p className="eyebrow">Jeito Amigo Cão</p>
            <h2>Seu pet cuidado. Sua rotina mais leve.</h2>
            <p>
              Do banho e da tosa à possibilidade de tele-busca, converse com a
              equipe para encontrar a opção mais prática para vocês dois.
            </p>
          </div>
          <div className="info-stack">
            <div><h3>Você explica</h3><p>Conte o que seu pet precisa neste momento.</p></div>
            <div><h3>A equipe orienta</h3><p>Confirme serviço, horário e logística.</p></div>
            <div><h3>Vocês combinam</h3><p>O atendimento só é confirmado diretamente com a loja.</p></div>
          </div>
        </div>
      </section>
      <Features />
      <FAQ />
      <ContactPanel />
    </>
  );
}
