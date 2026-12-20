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
    <header className="sticky top-0 z-50 bg-[#FFFFFF]/96 backdrop-blur-md border-b border-[#ADB8C2]">
      {/* Filete do timbrado oficial v1.0 */}
      <div aria-hidden="true" className="h-[3px] w-full bg-[#45B8E8]" />

      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2.5 sm:gap-6 px-3.5 sm:px-6 lg:px-8 h-[72px] sm:h-[86px]">
        {/* Zone 1: Brand Logo Oficial */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#45B8E8] rounded-sm cursor-pointer"
          aria-label="Vidraçaria Liderança - Ir para o Início"
        >
          <img
            src={COMPANY_INFO.logoHorizontal}
            alt="Vidraçaria Liderança - Transparência que Transforma"
            width={88}
            height={88}
            decoding="sync"
            fetchPriority="high"
            className="h-14 sm:h-[70px] w-auto object-contain shrink-0 contrast-[1.06] saturate-[1.04]"
          />
          <div className="hidden xl:flex flex-col leading-none">
            <span className="text-[11px] font-bold tracking-[0.24em] text-[#343D46] uppercase">
              Vidraçaria
            </span>
            <span className="text-[18px] font-extrabold tracking-[0.03em] text-[#123B60] uppercase mt-0.5">
              Liderança
            </span>
            <span className="text-[9.5px] font-semibold tracking-[0.11em] text-[#123B60]/85 uppercase mt-0.5">
              Transparência que Transforma.
            </span>
          </div>
        </button>

        {/* Zone 2: Desktop Navigation Links (Todas as 15 Especialidades Agregadas) */}
        <nav
          aria-label="Navegação Principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#343D46]"
        >
          <button
            type="button"
            onClick={() => {
              handleLinkClick('/');
              window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
            }}
            className={`py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#123B60] cursor-pointer ${
              currentRoute === '/' || currentRoute === '/inicio'
                ? 'text-[#123B60] font-bold underline underline-offset-8 decoration-2 decoration-[#45B8E8]'
                : ''
            }`}
          >
            Início
          </button>

          {/* Submenu Desktop: Todas as 15 Especialidades juntas */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesMenuOpen((prev) => !prev)}
              onMouseEnter={() => setServicesMenuOpen(true)}
              aria-expanded={servicesMenuOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#123B60] cursor-pointer ${
                currentRoute.startsWith('/servicos/')
                  ? 'text-[#123B60] font-bold underline underline-offset-8 decoration-2 decoration-[#45B8E8]'
                  : ''
              }`}
            >
              <span>Especialidades</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  servicesMenuOpen ? 'rotate-180 text-[#45B8E8]' : ''
                }`}
              />
            </button>

            {servicesMenuOpen && (
              <div
                onMouseLeave={() => setServicesMenuOpen(false)}
                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[720px] bg-[#FFFFFF] border border-[#ADB8C2] rounded-sm shadow-xl p-5 grid grid-cols-3 gap-x-4 gap-y-1.5 z-50"
              >
                <div className="col-span-3 pb-2.5 mb-2 border-b border-[#ADB8C2]/50 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#123B60] tracking-wide">
                    15 Especialidades Sob Medida em Umuarama · Padrão VL
                  </span>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/inicio#catalogo-servicos')}
                    className="text-xs font-semibold text-[#123B60] hover:text-[#45B8E8] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Ver Catálogo Completo →
                  </button>
                </div>

                {SERVICES_CATALOG.map((service) => {
                  const isActive = currentRoute === `/servicos/${service.slug}`;
                  return (
                    <button
                      key={service.slug}
                      type="button"
                      onClick={() => handleLinkClick(`/servicos/${service.slug}`)}
                      className={`group flex items-center justify-between text-left px-3 py-2 rounded-xs transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#45B8E8]/15 text-[#123B60] font-semibold'
                          : 'hover:bg-[#F5F8FA] text-[#123B60]'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-medium group-hover:text-[#123B60] transition-colors truncate">
                        <span className="font-mono-tech text-[11px] text-[#343D46]/70 tabular-nums mr-1.5">
                          {service.indexNumber}.
                        </span>
                        {service.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('/simulador')}
            className={`py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#123B60] cursor-pointer ${
              currentRoute === '/simulador'
                ? 'text-[#123B60] font-bold underline underline-offset-8 decoration-2 decoration-[#45B8E8]'
                : ''
            }`}
          >
            Simulador
          </button>

          <button
            type="button"
            onClick={() => {
              setServicesMenuOpen(false);
              onOpenQuoteSection();
            }}
            className="py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#123B60] cursor-pointer"
          >
            Orçamento
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/inicio#sobre-nos')}
            className="py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#123B60] cursor-pointer"
          >
            Sobre Nós
          </button>
        </nav>

        {/* Zone 3: 1 Primary CTA Button (Navy #123B60 + Acento #45B8E8) + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuoteSection();
            }}
            className="min-h-[40px] px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-[#FFFFFF] bg-[#123B60] hover:bg-[#343D46] border border-[#45B8E8]/50 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            Pré-Orçamento{items.length > 0 ? ` (${items.length})` : ''}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#123B60] hover:bg-[#F5F8FA] transition-colors"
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
          className="lg:hidden bg-[#FFFFFF] border-t border-[#ADB8C2] max-h-[80vh] overflow-y-auto px-4 pt-3 pb-6 space-y-1.5 shadow-lg"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('/inicio')}
            className="w-full text-left px-3 py-2.5 rounded-md text-base font-semibold text-[#123B60] hover:bg-[#F5F8FA]"
          >
            Início
          </button>

          <div>
            <button
              type="button"
              onClick={() => setMobileServicesExpanded((prev) => !prev)}
              aria-expanded={mobileServicesExpanded}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-md text-base font-semibold text-[#123B60] hover:bg-[#F5F8FA]"
            >
              <span>Especialidades (15)</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${mobileServicesExpanded ? 'rotate-180 text-[#45B8E8]' : ''}`}
              />
            </button>

            {mobileServicesExpanded && (
              <div className="mt-1 pl-3 border-l border-[#ADB8C2] space-y-1">
                {SERVICES_CATALOG.map((service) => (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => handleLinkClick(`/servicos/${service.slug}`)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
                      currentRoute === `/servicos/${service.slug}`
                        ? 'text-[#123B60] bg-[#45B8E8]/15 font-semibold'
                        : 'text-[#343D46] hover:bg-[#F5F8FA]'
                    }`}
                  >
                    <span className="font-mono-tech text-xs text-[#343D46]/70 tabular-nums mr-2">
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
            onClick={() => handleLinkClick('/simulador')}
            className={`w-full text-left px-3 py-2.5 rounded-md text-base font-semibold ${
              currentRoute === '/simulador'
                ? 'text-[#123B60] bg-[#45B8E8]/15'
                : 'text-[#123B60] hover:bg-[#F5F8FA]'
            }`}
          >
            Simulador
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuoteSection();
            }}
            className="w-full text-left px-3 py-2.5 rounded-md text-base font-semibold text-[#123B60] hover:bg-[#F5F8FA]"
          >
            Orçamento
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/inicio#sobre-nos')}
            className="w-full text-left px-3 py-2.5 rounded-md text-base font-semibold text-[#123B60] hover:bg-[#F5F8FA]"
          >
            Sobre Nós
          </button>
        </nav>
      )}
    </header>
  );
};
