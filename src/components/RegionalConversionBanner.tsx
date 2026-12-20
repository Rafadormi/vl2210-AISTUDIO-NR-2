import React, { useState } from 'react';
import { ArrowRight, MapPin, Wrench, ShieldCheck, Ruler, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../domain/companyData';
import { CtaMicroLegend } from './TechnicalDirectiveNotice';

interface RegionalConversionBannerProps {
  backgroundImageUrl?: string;
  onPreQuoteClick: () => void;
  whatsappContext?: string;
  containerClassName?: string;
}

const REGIONAL_PILLARS = [
  {
    icon: MapPin,
    title: 'Umuarama, Porto Camargo e Região',
    description: 'Atendimento especializado em obras residenciais e veraneio no Rio Paraná',
  },
  {
    icon: Wrench,
    title: 'Corte e Montagem Própria',
    description: 'Perfis industriais de até 12 m adaptados ao vão exato',
  },
  {
    icon: ShieldCheck,
    title: 'Conformidade ABNT NBR 7199:2025',
    description: 'Segurança para grandes vãos, vento e áreas de desnível',
  },
  {
    icon: Ruler,
    title: 'Medição Técnica In Loco',
    description: 'Conferência presencial antes da produção',
  },
];

export const RegionalConversionBanner: React.FC<RegionalConversionBannerProps> = ({
  backgroundImageUrl,
  onPreQuoteClick,
  whatsappContext,
  containerClassName = 'max-w-6xl',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const whatsappText = encodeURIComponent(
    whatsappContext
      ? `Olá equipe Vidraçaria Liderança! Gostaria de falar com um especialista sobre ${whatsappContext} (Umuarama / Porto Camargo e região).`
      : 'Olá equipe Vidraçaria Liderança! Estou construindo ou reformando em Umuarama, Porto Camargo ou região e gostaria de falar com um especialista.'
  );

  return (
    <section className="relative bg-[#123B60] text-[#FFFFFF] overflow-hidden border-t border-[#45B8E8]/35">
      {backgroundImageUrl && !imgFailed && (
        <div className="absolute inset-0 z-0">
          <img
            src={backgroundImageUrl}
            alt=""
            aria-hidden="true"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-right opacity-30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,59,96,0.94)_0%,rgba(18,59,96,0.90)_100%)] md:bg-[linear-gradient(90deg,rgba(18,59,96,0.98)_0%,rgba(18,59,96,0.92)_58%,rgba(18,59,96,0.72)_100%)]"
          />
        </div>
      )}

      <div
        className={`relative z-10 ${containerClassName} mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8`}
      >
        <div className="max-w-3xl space-y-3">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#45B8E8]">
            Atendimento Regional · Umuarama, Porto Camargo (Icaraíma - PR) &amp; Rio Paraná
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#FFFFFF] leading-tight text-balance">
            Construindo ou reformando em Umuarama, Porto Camargo ou região?
          </h2>
          <p className="text-sm sm:text-base text-[#F5F8FA]/90 leading-relaxed">
            Atendemos residências, obras comerciais e casas de veraneio às margens do Rio Paraná
            (Porto Camargo — distrito de Icaraíma/PR), com corte e montagem própria de esquadrias,
            vidros de segurança e medição técnica presencial.
          </p>
        </div>

        {/* 4 Pilares Horizontais Limpos com mesma altura */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {REGIONAL_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="h-full bg-white/6 border border-[#ADB8C2]/25 rounded-sm p-4 sm:p-5 flex flex-col justify-start gap-2"
              >
                <div className="flex items-start gap-2.5 text-[#45B8E8]">
                  <Icon className="w-4 h-4 shrink-0 mt-0.5" />
                  <h3 className="text-xs sm:text-[13px] font-bold text-[#FFFFFF] leading-snug">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-xs text-[#ADB8C2] leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTAs + Micro-legenda de 1 linha */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp.number}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#45B8E8] hover:bg-[#FFFFFF] text-[#123B60] font-bold text-sm rounded-sm transition-colors shadow-md cursor-pointer whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Falar com Especialista no WhatsApp*</span>
            </a>

            <button
              type="button"
              onClick={onPreQuoteClick}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/55 bg-[#123B60]/60 hover:bg-white/10 text-[#FFFFFF] font-semibold text-sm rounded-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Montar Pré-Orçamento</span>
              <ArrowRight className="w-4 h-4 text-[#45B8E8] shrink-0" />
            </button>
          </div>

          <CtaMicroLegend variant="dark" />
        </div>
      </div>
    </section>
  );
};
