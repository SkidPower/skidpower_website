"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";

const content = {
  pt: {
    section: "Sistema de vedação",
    title: "Dupla anilha. Vedação e suporte coordenados.",
    body: "A anilha frontal realiza a vedação; a traseira transmite o aperto e ajuda a sustentar o tubo sob vibração.",
    front: "Anilha frontal",
    frontBody: "Atua na vedação entre o tubo e o corpo da conexão.",
    back: "Anilha traseira",
    backBody: "Transmite o aperto e ajuda a oferecer suporte mecânico ao tubo.",
    benefitsTitle: "Vantagens da dupla anilha",
    sealingTag: "Vedação superior",
    benefits: [
      { title: "Vedação superior", detail: "A anilha frontal se conforma ao tubo e ao corpo para estabelecer a vedação." },
      { title: "Resistência à vibração", detail: "A anilha traseira ajuda a sustentar o tubo e distribuir o esforço de aperto." },
      { title: "Montagem controlada", detail: "Cada componente exerce uma função distinta durante o aperto da conexão." },
    ],
    assembly: "Sequência de montagem",
    video: "Dupla anilha em movimento",
    steps: [
      "Insira o tubo até o batente do corpo.",
      "Aperte a porca manualmente.",
      "Marque a posição inicial da porca.",
      "Conclua o aperto conforme a instrução técnica aplicável.",
    ],
  },
  en: {
    section: "Sealing system",
    title: "Double ferrule. Coordinated sealing and support.",
    body: "The front ferrule seals; the back ferrule transfers tightening force and helps support the tube under vibration.",
    front: "Front ferrule",
    frontBody: "Acts on the seal between the tube and the fitting body.",
    back: "Back ferrule",
    backBody: "Transfers tightening force and helps provide mechanical support to the tube.",
    benefitsTitle: "Double ferrule advantages",
    sealingTag: "Superior sealing",
    benefits: [
      { title: "Superior sealing", detail: "The front ferrule conforms to the tube and body to establish the seal." },
      { title: "Vibration resistance", detail: "The back ferrule helps support the tube and distribute tightening force." },
      { title: "Controlled assembly", detail: "Each component performs a distinct function as the fitting is tightened." },
    ],
    assembly: "Assembly sequence",
    video: "Double ferrule in motion",
    steps: [
      "Insert the tube until it rests against the body shoulder.",
      "Tighten the nut finger-tight.",
      "Mark the nut's starting position.",
      "Complete tightening according to the applicable technical instruction.",
    ],
  },
  es: {
    section: "Sistema de sellado",
    title: "Doble férula. Sellado y soporte coordinados.",
    body: "La férula frontal sella; la trasera transmite el apriete y ayuda a sostener el tubo bajo vibración.",
    front: "Férula frontal",
    frontBody: "Actúa en el sellado entre el tubo y el cuerpo de la conexión.",
    back: "Férula trasera",
    backBody: "Transmite el apriete y ayuda a proporcionar soporte mecánico al tubo.",
    benefitsTitle: "Ventajas de la doble férula",
    sealingTag: "Sellado superior",
    benefits: [
      { title: "Sellado superior", detail: "La férula frontal se adapta al tubo y al cuerpo para establecer el sellado." },
      { title: "Resistencia a la vibración", detail: "La férula trasera ayuda a sostener el tubo y distribuir el esfuerzo de apriete." },
      { title: "Montaje controlado", detail: "Cada componente cumple una función distinta durante el apriete de la conexión." },
    ],
    assembly: "Secuencia de montaje",
    video: "Doble férula en movimiento",
    steps: [
      "Inserte el tubo hasta el tope del cuerpo.",
      "Apriete la tuerca manualmente.",
      "Marque la posición inicial de la tuerca.",
      "Complete el apriete según la instrucción técnica aplicable.",
    ],
  },
} as const;

export default function DoubleFerrulePanel() {
  const { locale } = useLocale();
  const c = content[locale];

  return (
    <div className="soft-scroll grid h-full min-h-0 overflow-y-auto border border-line bg-surface-card lg:grid-cols-[0.9fr_0.95fr_1.15fr] lg:overflow-hidden" data-wheel-lock>
      <section className="flex min-h-[420px] min-w-0 flex-col p-4 sm:p-5 lg:min-h-0">
        <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-gold-deep">{c.section}</span>
        <h2 className="mt-2 max-w-[420px] text-2xl font-bold leading-[1.05] text-ink">{c.title}</h2>
        <p className="mt-2 max-w-[52ch] text-[11px] leading-relaxed text-ink-soft">{c.body}</p>

        <div className="mt-4 grid min-h-[270px] flex-1 grid-cols-2 gap-2.5">
          {[
            { image: "/assets/fittings/anilha_frente.png", title: c.front, detail: c.frontBody },
            { image: "/assets/fittings/anilha_back.png", title: c.back, detail: c.backBody },
          ].map((item) => (
            <figure key={item.title} className="grid min-h-0 min-w-0 grid-rows-[minmax(0,1fr)_100px] overflow-hidden bg-surface/45">
              <div className="relative min-h-[180px]">
                <Image src={item.image} alt={item.title} fill sizes="22vw" className="scale-[1.6] object-contain" />
              </div>
              <figcaption className="h-full border-t border-line bg-surface-card px-3 py-2.5">
                <strong className="block text-xs font-bold text-ink">{item.title}</strong>
                <span className="mt-1 block text-[9px] leading-relaxed text-ink-soft">{item.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="min-h-[420px] border-t border-line bg-surface/45 p-4 lg:min-h-0 lg:border-l lg:border-t-0">
        <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-gold-deep">{c.sealingTag}</span>
        <h3 className="mt-2 text-[22px] font-bold leading-tight text-ink">{c.benefitsTitle}</h3>
        <div className="mt-3 space-y-2">
          {c.benefits.map((benefit, index) => (
            <div key={benefit.title} className="grid grid-cols-[28px_1fr] gap-3 border-t border-line pt-2 first:border-t-0 first:pt-0">
              <span className="font-mono text-[11px] font-bold text-gold-deep">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <strong className="block text-[13px] font-bold text-ink">{benefit.title}</strong>
                <p className="mt-1 text-[10px] leading-normal text-ink-soft">{benefit.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 border-t border-line pt-3">
          <strong className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink">{c.assembly}</strong>
          <ol className="mt-2 grid grid-cols-2 gap-2">
            {c.steps.map((step, index) => (
              <li key={step} className="min-h-[58px] border border-line bg-surface-card p-2">
                <div className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center bg-strong font-mono text-[10px] font-bold text-gold-bright">{String(index + 1).padStart(2, "0")}</span>
                  {index < c.steps.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-gold-deep" strokeWidth={1.8} />}
                </div>
                <p className="mt-1.5 text-[9px] font-medium leading-snug text-ink-soft sm:text-[10px]">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative min-h-[360px] overflow-hidden border-t border-line bg-strong lg:min-h-0 lg:border-l lg:border-t-0">
        <video
          src="/assets/fittings/dupla_anilha_loop.mp4"
          aria-label={c.video}
          className="pointer-events-none h-full w-full select-none object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          tabIndex={-1}
        />
      </section>
    </div>
  );
}
