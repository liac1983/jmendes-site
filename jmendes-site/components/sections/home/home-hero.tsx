import { useTranslations } from "next-intl";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import HeroMedia from "./hero-media";

type Props = {
  locale: string;
};

export default function HomeHero({ locale }: Props) {
  const t = useTranslations("Home.hero");

  return (
    <section className="relative min-h-[860px] overflow-hidden border-b border-[var(--border)]">
      <HeroMedia />

      <Container className="relative z-10 flex min-h-[860px] items-center">
        <div className="max-w-[720px] pt-16">
          {/* Animação em CSS (não espera pelo JavaScript): no telemóvel o título
              aparecia só depois de a página carregar o JS, 1 a 2 s depois. */}
          <h1 className="max-w-[680px] text-6xl leading-[0.92] text-[var(--foreground)] md:text-7xl lg:text-[92px]">
            {[
              t("titleLine1"),
              t("titleLine2"),
              t("titleLine3"),
              <span key="highlight" className="text-gold-gradient">
                {t("titleHighlight")}
              </span>,
            ].map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.1em]">
                <span className="hero-line block" style={{ animationDelay: `${i * 0.06}s` }}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div className="hero-fade" style={{ animationDelay: "0.2s" }}>
            <p className="mt-8 max-w-[760px] text-xl leading-9 text-white/90 md:text-[20px]">
              {t("description")}
            </p>
          </div>

          <div className="hero-fade" style={{ animationDelay: "0.3s" }}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={`/${locale}/projetos-destaque`} className="min-w-[190px]">
                {t("ctaPrimary")}
              </Button>

              <Button
                href={`/${locale}/orcamento`}
                variant="secondary"
                className="min-w-[210px]"
              >
                {t("ctaSecondary")}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
