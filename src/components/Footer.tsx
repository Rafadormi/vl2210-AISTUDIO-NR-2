import React from 'react';
import { Phone, Mail, Instagram } from 'lucide-react';
import { COMPANY_INFO } from '../domain/companyData';
import { SERVICES_CATALOG } from '../domain/catalogData';
import { ServiceSlug } from '../domain/types';
import { TechnicalDirectiveNotice } from './TechnicalDirectiveNotice';

interface FooterProps {
  currentRoute?: string;
  onNavigate: (route: string) => void;
  onOpenQuoteSection: (preselectSlug?: ServiceSlug) => void;
  onOpenPrivacyPolicy?: () => void;
  onOpenCookiePreferences?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentRoute,
  onNavigate,
  onOpenQuoteSection,
  onOpenPrivacyPolicy,
  onOpenCookiePreferences,
}) => {
  const activeSpecialtySlug = currentRoute?.startsWith('/servicos/')
    ? currentRoute.replace('/servicos/', '').split('/')[0]
    : undefined;
  return (
    <footer id="contato" className="bg-[#123B60] text-[#FFFFFF] border-t-2 border-[#45B8E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/12">
          {/* Coluna 1: Identidade Oficial e Dados Cadastrais */}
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
              Especialistas no corte, montagem própria de esquadrias de alumínio e venda e
              instalação sob medida de vidros de segurança e ACM para residências, veraneio e
              empresas em Umuarama, Porto Camargo (Icaraíma) e região.
            </p>

            <div className="text-xs text-[#ADB8C2]/90 space-y-1">
              <p className="font-semibold text-white">
                {COMPANY_INFO.historyMetric} · {COMPANY_INFO.regionServed}
              </p>
              <p>Razão Social: {COMPANY_INFO.legalName}</p>
              <p className="font-mono-tech">CNPJ: {COMPANY_INFO.cnpj}</p>
            </div>
          </div>

          {/* Coluna 2: As 15 Páginas de Serviços */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-base font-bold text-[#FFFFFF] tracking-tight">
              15 Especialidades Sob Medida
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
              {SERVICES_CATALOG.map((service) => (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => onNavigate(`/servicos/${service.slug}`)}
                  className="text-left text-xs sm:text-sm transition-colors truncate py-0.5 cursor-pointer text-[#ADB8C2] hover:text-[#45B8E8]"
                >
                  <span className="font-mono-tech text-[11px] text-[#45B8E8]/80 mr-1.5">
                    {service.indexNumber}.
                  </span>
                  {service.shortName}
                </button>
              ))}
            </div>
          </div>

          {/* Coluna 3: Endereço, Horário e Canais Oficiais */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-base font-bold text-[#FFFFFF] tracking-tight">
              Atendimento e Localização
            </h2>

            <div className="text-sm text-[#ADB8C2] space-y-1">
              <p className="font-semibold text-white">Endereço em Umuarama - PR:</p>
              <p>
                {COMPANY_INFO.address.street} - {COMPANY_INFO.address.neighborhood}
              </p>
              <p>
                {COMPANY_INFO.address.city} - {COMPANY_INFO.address.state}, CEP{' '}
                {COMPANY_INFO.address.zipCode}
              </p>
            </div>

            <div className="text-sm text-[#ADB8C2] space-y-2 pt-1">
              <p className="font-semibold text-white">Canais Oficiais:</p>
              <button
                type="button"
                onClick={() => onOpenQuoteSection('box-para-banheiro')}
                className="inline-flex items-center gap-2 text-white hover:text-[#45B8E8] font-bold transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#45B8E8] shrink-0" />
                <span>WhatsApp: {COMPANY_INFO.whatsapp.displayPhone}</span>
              </button>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2 text-xs text-[#ADB8C2] hover:text-[#45B8E8] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#45B8E8] shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <a
                href={COMPANY_INFO.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-[#ADB8C2] hover:text-[#45B8E8] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#45B8E8] shrink-0" />
                <span>Instagram: {COMPANY_INFO.social.instagramHandle}</span>
              </a>
              <p className="text-xs text-[#ADB8C2]/90 pt-1 font-medium">
                {COMPANY_INFO.businessHours}
              </p>
            </div>
          </div>
        </div>

        {/* Nota Técnica Obrigatória imediatamente antes do CTA do rodapé */}
        <div className="py-6 border-b border-white/12 space-y-4">
          <TechnicalDirectiveNotice
            variant="dark"
            specialtySlug={activeSpecialtySlug}
          />
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs text-[#ADB8C2]">
              Solicite seu pré-orçamento sob medida ou agende sua medição técnica in loco.
            </p>
            <button
              type="button"
              onClick={() => onOpenQuoteSection()}
              className="w-full sm:w-auto py-2.5 px-6 bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] text-xs font-bold rounded-sm transition-colors text-center cursor-pointer shadow-sm shrink-0"
            >
              Simular Meu Projeto*
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#ADB8C2]/85">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} ({COMPANY_INFO.legalName} · CNPJ{' '}
            {COMPANY_INFO.cnpj}). Todos os direitos reservados.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenPrivacyPolicy?.()}
              className="text-[#ADB8C2] hover:text-[#45B8E8] underline underline-offset-2 transition-colors cursor-pointer"
            >
              Política de Privacidade (LGPD)
            </button>
            <span aria-hidden="true" className="text-[#ADB8C2]/40">
              ·
            </span>
            <button
              type="button"
              onClick={() => onOpenCookiePreferences?.()}
              className="text-[#ADB8C2] hover:text-[#45B8E8] underline underline-offset-2 transition-colors cursor-pointer"
            >
              Preferências de Cookies
            </button>
          </div>
        </div>

        {/* Assinatura discreta de autoria e consultoria técnica */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-[11px] text-[#ADB8C2]/75">
          <p className="leading-relaxed">
            Desenvolvimento web, estratégia digital e consultoria técnica:{' '}
            <span className="font-semibold tracking-wider text-[#ADB8C2]/95">
              ΛMΛRO | PΛRΛCΛ
            </span>
          </p>

          <a
            href="https://wa.me/5516996372399?text=Ol%C3%A1!%20Vi%20o%20site%20da%20Vidra%C3%A7aria%20Lideran%C3%A7a%20e%20gostaria%20de%20conversar%20com%20a%20consultoria%20AMARO%20%7C%20PARACA%20sobre%20cria%C3%A7%C3%A3o%20de%20site%20e%20solu%C3%A7%C3%B5es%20digitais."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#ADB8C2]/80 hover:text-[#45B8E8] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-3.5 h-3.5 shrink-0 opacity-85"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.95-4.37-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.09.19-.14.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.37 1.47.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.14.27.1 1.7.8 1.99.95.29.14.48.22.56.34.07.12.07.7-.17 1.38Z" />
            </svg>
            <span>Fale com a agência: (16) 99637-2399</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
