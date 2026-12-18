import React from 'react';
import { Phone } from 'lucide-react';
import { COMPANY_INFO } from '../domain/companyData';
import { SERVICES_CATALOG } from '../domain/catalogData';
import { ServiceSlug } from '../domain/types';
import { TechnicalDirectiveNotice } from './TechnicalDirectiveNotice';

interface FooterProps {
  currentRoute?: string;
  onNavigate: (route: string) => void;
  onOpenQuoteSection: (preselectSlug?: ServiceSlug) => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentRoute,
  onNavigate,
  onOpenQuoteSection,
}) => {
  const activeSpecialtySlug = currentRoute?.startsWith('/servicos/')
    ? currentRoute.replace('/servicos/', '').split('/')[0]
    : undefined;
  return (
    <footer id="contato" className="bg-[#123B60] text-[#FFFFFF] border-t-2 border-[#45B8E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Coluna 1: Identidade Oficial */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-[#FFFFFF] inline-block p-3 rounded-lg shadow-sm border border-[#ADB8C2]/40">
              <img
                src={COMPANY_INFO.logoHorizontal}
                alt="Vidraçaria Liderança - Transparência que Transforma"
                width={112}
                height={112}
                loading="lazy"
                className="h-24 w-auto object-contain"
              />
            </div>

            <p className="text-sm text-[#ADB8C2] leading-relaxed max-w-sm">
              Especialistas em projetos arquitetônicos em vidro, ACM e esquadrias de alumínio de
              alto padrão sob medida em Umuarama-PR.
            </p>

            <div className="text-xs text-[#ADB8C2]/90 space-y-1">
              <p className="font-semibold text-white">
                {COMPANY_INFO.historyMetric} · {COMPANY_INFO.regionServed}
              </p>
              <p>Rigoroso padrão de qualidade, segurança e acabamento (Padrão VL).</p>
            </div>
          </div>

          {/* Coluna 2: As 15 Páginas de Serviços */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-base font-bold text-[#FFFFFF] tracking-tight">
              15 Especialidades Sob Medida
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
              {SERVICES_CATALOG.map((service) => {
                const isAcm = service.slug === 'revestimento-acm';
                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => onNavigate(`/servicos/${service.slug}`)}
                    className={`text-left text-xs sm:text-sm transition-colors truncate py-0.5 cursor-pointer ${
                      isAcm
                        ? 'text-[#45B8E8] font-semibold hover:text-[#FFFFFF]'
                        : 'text-[#ADB8C2] hover:text-[#45B8E8]'
                    }`}
                  >
                    <span className="font-mono-tech text-[11px] text-[#45B8E8]/80 mr-1.5">
                      {service.indexNumber}.
                    </span>
                    {service.shortName}
                    {isAcm ? ' · Destaque' : ''}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Coluna 3: Endereço, Horário e Triagem */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-base font-bold text-[#FFFFFF] tracking-tight">
              Atendimento e Localização
            </h2>

            <div className="text-sm text-[#ADB8C2] space-y-1">
              <p className="font-semibold text-white">Endereço em Umuarama - PR:</p>
              <p>{COMPANY_INFO.address.street} - {COMPANY_INFO.address.neighborhood}</p>
              <p>{COMPANY_INFO.address.city} - {COMPANY_INFO.address.state}, CEP {COMPANY_INFO.address.zipCode}</p>
            </div>

            <div className="text-sm text-[#ADB8C2] space-y-1.5 pt-1">
              <p className="font-semibold text-white">Central de Triagem e Orçamentos:</p>
              <button
                type="button"
                onClick={() => onOpenQuoteSection('revestimento-acm')}
                className="inline-flex items-center gap-2 text-white hover:text-[#45B8E8] font-bold transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#45B8E8]" />
                <span>{COMPANY_INFO.whatsapp.displayPhone} (Abrir Bot de Triagem)</span>
              </button>
              <p className="text-xs text-[#ADB8C2]/85 pt-1">
                Segunda a Sexta: 08:00 às 18:00 · Sábado: 08:00 às 12:00
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onNavigate('/test-home')}
                className="text-left text-xs font-medium text-[#45B8E8] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                Vitrine Editorial Dark →
              </button>
              <button
                type="button"
                onClick={() => onOpenQuoteSection()}
                className="mt-1 w-full py-2.5 px-4 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] text-xs font-bold rounded-sm transition-colors text-center cursor-pointer shadow-sm"
              >
                Simular Meu Projeto*
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#ADB8C2]/85">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} — Transparência que Transforma. Todos os direitos reservados.
          </p>
          <p>Umuarama - PR · Atendimento Regional</p>
        </div>

        <TechnicalDirectiveNotice
          variant="dark"
          specialtySlug={activeSpecialtySlug}
          className="pt-5"
        />
      </div>
    </footer>
  );
};
