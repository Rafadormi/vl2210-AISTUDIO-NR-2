import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../domain/companyData';
import { SERVICES_CATALOG } from '../domain/catalogData';
import { ServiceSlug } from '../domain/types';
import { useQuoteCart } from '../context/QuoteCartContext';

interface HeaderProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  onOpenQuoteSection: (preselectSlug?: ServiceSlug) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  onOpenQuoteSection,
}) => {
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { items } = useQuoteCart();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (route: string) => {
    setServicesMenuOpen(false);
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF]/96 backdrop-blur-md border-b border-[#C7CDD1]">
      {/* Filete do timbrado oficial */}
      <div aria-hidden="true" className="h-[3px] w-full bg-[#D81822]" />

      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 h-16 sm:h-20">
        {/* Zone 1: Brand Logo Oficial */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#00AEEF] rounded-sm cursor-pointer"
          aria-label="Vidraçaria Liderança - Ir para o Início"
        >
          <img
            src={COMPANY_INFO.logoHorizontal}
            alt="Vidraçaria Liderança - Transparência que Transforma"
            width={64}
            height={64}
            className="h-12 sm:h-15 w-auto object-contain shrink-0"
          />
          <div className="hidden xl:flex flex-col leading-none">
            <span className="text-[10px] font-bold tracking-[0.26em] text-[#2B343B] uppercase">
              Vidraçaria
            </span>
            <span className="text-base font-extrabold tracking-[0.04em] text-[#1B2F42] uppercase mt-0.5">
              Liderança
            </span>
            <span className="text-[9px] font-semibold tracking-[0.12em] text-[#0090D6] uppercase mt-0.5">
              Transparência que Transforma.
            </span>
          </div>
        </button>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Navegação Principal"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#2B343B]"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('/inicio')}
            className={`py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#0090D6] cursor-pointer ${
              currentRoute === '/' || currentRoute === '/inicio'
                ? 'text-[#0090D6] font-bold underline underline-offset-8 decoration-2 decoration-[#00AEEF]'
                : ''
            }`}
          >
            Início
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/servicos/revestimento-acm')}
            className={`py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#0090D6] cursor-pointer ${
              currentRoute === '/servicos/revestimento-acm'
                ? 'text-[#0090D6] font-bold underline underline-offset-8 decoration-2 decoration-[#00AEEF]'
                : 'text-[#1B2F42] font-semibold'
            }`}
          >
            Revestimento ACM
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/servicos/box-para-banheiro')}
            className={`py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#0090D6] cursor-pointer ${
              currentRoute === '/servicos/box-para-banheiro'
                ? 'text-[#0090D6] font-bold underline underline-offset-8 decoration-2 decoration-[#00AEEF]'
                : ''
            }`}
          >
            Box para Banheiro
          </button>

          {/* Submenu Desktop: 15 Especialidades */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesMenuOpen((prev) => !prev)}
              onMouseEnter={() => setServicesMenuOpen(true)}
              aria-expanded={servicesMenuOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#0090D6] cursor-pointer ${
                currentRoute.startsWith('/servicos/') &&
                currentRoute !== '/servicos/box-para-banheiro' &&
                currentRoute !== '/servicos/revestimento-acm'
                  ? 'text-[#0090D6] font-bold underline underline-offset-8 decoration-2 decoration-[#00AEEF]'
                  : ''
              }`}
            >
              <span>15 Especialidades</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  servicesMenuOpen ? 'rotate-180 text-[#00AEEF]' : ''
                }`}
              />
            </button>

            {servicesMenuOpen && (
              <div
                onMouseLeave={() => setServicesMenuOpen(false)}
                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[680px] bg-[#FFFFFF] border border-[#C7CDD1] rounded-lg shadow-xl p-5 grid grid-cols-2 gap-x-6 gap-y-1.5 z-50"
              >
                <div className="col-span-2 pb-2.5 mb-2 border-b border-[#C7CDD1]/50 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1B2F42] tracking-wide">
                    15 Especialidades Sob Medida em Umuarama · Padrão VL
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setServicesMenuOpen(false);
                      onOpenQuoteSection();
                    }}
                    className="text-xs font-semibold text-[#0090D6] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Abrir Bot de Triagem →
                  </button>
                </div>

                {SERVICES_CATALOG.map((service) => {
                  const isActive = currentRoute === `/servicos/${service.slug}`;
                  const isAcm = service.slug === 'revestimento-acm';
                  return (
                    <button
                      key={service.slug}
                      type="button"
                      onClick={() => handleLinkClick(`/servicos/${service.slug}`)}
                      className={`group flex items-baseline justify-between text-left px-3 py-2 rounded-md transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#00AEEF]/10 text-[#0090D6]'
                          : isAcm
                          ? 'bg-[#00AEEF]/[0.06] hover:bg-[#00AEEF]/12 text-[#1B2F42]'
                          : 'hover:bg-[#F2F6FA] text-[#1B2F42]'
                      }`}
                    >
                      <span className="text-sm font-medium group-hover:text-[#0090D6] transition-colors truncate">
                        <span className="font-mono-tech text-xs text-[#2B343B]/60 mr-2">
                          {service.indexNumber}.
                        </span>
                        {service.shortName}
                      </span>
                      <span
                        className={`text-[11px] ml-2 whitespace-nowrap shrink-0 ${
                          isAcm ? 'text-[#0090D6] font-bold' : 'text-[#2B343B]/60'
                        }`}
                      >
                        {isAcm ? 'Carro-chefe' : 'Simular'}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('/test-home')}
            className="py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#0090D6] cursor-pointer"
          >
            Vitrine Dark
          </button>
        </nav>

        {/* Zone 3: 1 Primary CTA Button (Vermelho Ação #D81822) + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuoteSection();
            }}
            className="px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#FFFFFF] bg-[#D81822] rounded-sm hover:bg-[#b5121b] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_4px_14px_rgba(216,24,34,0.24)]"
          >
            Orçamento Rápido{items.length > 0 ? ` (${items.length})` : ''}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#1B2F42] hover:bg-[#F2F6FA] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Menu Mobile"
          className="lg:hidden bg-[#FFFFFF] border-t border-[#C7CDD1] max-h-[80vh] overflow-y-auto px-4 pt-3 pb-6 space-y-2 shadow-lg"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('/inicio')}
            className="w-full text-left px-3 py-2.5 rounded-md text-base font-semibold text-[#1B2F42] hover:bg-[#F2F6FA]"
          >
            Início
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/servicos/revestimento-acm')}
            className="w-full flex items-center justify-between text-left px-3 py-2.5 rounded-md text-base font-bold text-[#0090D6] bg-[#00AEEF]/[0.08] hover:bg-[#00AEEF]/15"
          >
            <span>Revestimento em ACM</span>
            <span className="text-[11px] uppercase tracking-wider font-bold">Carro-Chefe</span>
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/servicos/box-para-banheiro')}
            className="w-full text-left px-3 py-2.5 rounded-md text-base font-bold text-[#1B2F42] bg-[#F2F6FA] hover:bg-[#E6EEF5]"
          >
            Box para Banheiro
          </button>

          <div>
            <button
              type="button"
              onClick={() => setMobileServicesExpanded((prev) => !prev)}
              aria-expanded={mobileServicesExpanded}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-md text-base font-semibold text-[#1B2F42] hover:bg-[#F2F6FA]"
            >
              <span>15 Especialidades Sob Medida</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${mobileServicesExpanded ? 'rotate-180 text-[#00AEEF]' : ''}`}
              />
            </button>

            {mobileServicesExpanded && (
              <div className="mt-1 pl-3 border-l border-[#C7CDD1] space-y-1">
                {SERVICES_CATALOG.map((service) => (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => handleLinkClick(`/servicos/${service.slug}`)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
                      currentRoute === `/servicos/${service.slug}`
                        ? 'text-[#0090D6] bg-[#00AEEF]/10 font-semibold'
                        : 'text-[#2B343B] hover:bg-[#F2F6FA]'
                    }`}
                  >
                    <span className="font-mono-tech text-xs text-[#2B343B]/60 mr-2">
                      {service.indexNumber}.
                    </span>
                    {service.shortName}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('/test-home')}
            className="w-full text-left px-3 py-2.5 rounded-md text-base font-semibold text-[#1B2F42] hover:bg-[#F2F6FA]"
          >
            Vitrine Editorial Dark (/test-home)
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/#contato')}
            className="w-full text-left px-3 py-2.5 rounded-md text-base font-semibold text-[#1B2F42] hover:bg-[#F2F6FA]"
          >
            Contato
          </button>
        </nav>
      )}
    </header>
  );
};
