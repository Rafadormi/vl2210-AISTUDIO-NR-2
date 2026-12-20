import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cookie, Lock, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { COMPANY_INFO } from '../domain/companyData';
import {
  applyOptionalConsentScripts,
  CookieConsentPreferences,
  loadCookieConsent,
  saveCookieConsent,
} from '../utils/cookieConsent';

export type LgpdExternalModal = 'none' | 'preferences' | 'privacy';

interface LgpdCookieConsentProps {
  externalModal: LgpdExternalModal;
  onCloseExternalModal: () => void;
  onOpenPrivacy: () => void;
  onOpenPreferences: () => void;
}

export const LgpdCookieConsent: React.FC<LgpdCookieConsentProps> = ({
  externalModal,
  onCloseExternalModal,
  onOpenPrivacy,
  onOpenPreferences,
}) => {
  const [savedConsent, setSavedConsent] = useState<CookieConsentPreferences | null>(() =>
    loadCookieConsent()
  );
  const [analyticsEnabled, setAnalyticsEnabled] = useState<boolean>(
    () => savedConsent?.analytics ?? false
  );
  const [marketingEnabled, setMarketingEnabled] = useState<boolean>(
    () => savedConsent?.marketing ?? false
  );

  useEffect(() => {
    if (savedConsent) {
      applyOptionalConsentScripts(savedConsent);
    }
  }, [savedConsent]);

  useEffect(() => {
    if (externalModal === 'preferences') {
      setAnalyticsEnabled(savedConsent?.analytics ?? false);
      setMarketingEnabled(savedConsent?.marketing ?? false);
    }
  }, [externalModal, savedConsent]);

  useEffect(() => {
    if (externalModal === 'none') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseExternalModal();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [externalModal, onCloseExternalModal]);

  const handleAcceptAll = () => {
    const saved = saveCookieConsent({ analytics: true, marketing: true });
    setSavedConsent(saved);
    setAnalyticsEnabled(true);
    setMarketingEnabled(true);
    if (externalModal !== 'none') onCloseExternalModal();
  };

  const handleRejectNonEssential = () => {
    const saved = saveCookieConsent({ analytics: false, marketing: false });
    setSavedConsent(saved);
    setAnalyticsEnabled(false);
    setMarketingEnabled(false);
    if (externalModal !== 'none') onCloseExternalModal();
  };

  const handleSavePreferences = () => {
    const saved = saveCookieConsent({
      analytics: analyticsEnabled,
      marketing: marketingEnabled,
    });
    setSavedConsent(saved);
    onCloseExternalModal();
  };

  const showBanner = savedConsent === null && externalModal === 'none';

  return (
    <>
      {/* Banner flutuante LGPD: canto inferior esquerdo no desktop e acima do botão flutuante no mobile */}
      <AnimatePresence>
        {showBanner && (
          <motion.aside
            role="region"
            aria-label="Aviso de Cookies e Privacidade"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-20 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-auto sm:w-full sm:max-w-[430px] z-50 rounded-lg bg-[#1F272E]/95 backdrop-blur-md border border-[#45B8E8]/55 shadow-[0_14px_38px_rgba(18,59,96,0.45)] p-4 sm:p-5 text-[#F5F8FA]"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-md bg-[#123B60] border border-[#45B8E8]/40 flex items-center justify-center shrink-0 mt-0.5">
                <Cookie className="w-4 h-4 text-[#45B8E8]" />
              </div>
              <div className="space-y-3 min-w-0">
                <div className="space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#45B8E8]">
                    Privacidade &amp; Cookies (LGPD)
                  </p>
                  <p className="text-xs leading-relaxed text-[#F5F8FA]/90">
                    Utilizamos cookies para melhorar sua experiência de navegação, lembrar suas
                    preferências no simulador e analisar o desempenho do site. Você pode aceitar
                    todos, rejeitar os não essenciais ou personalizar suas escolhas. Saiba mais em
                    nossa{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="text-[#45B8E8] hover:text-white underline underline-offset-2 font-semibold cursor-pointer"
                    >
                      Política de Privacidade
                    </button>
                    .
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="flex-1 sm:flex-none px-3.5 py-2 rounded-sm bg-[#45B8E8] hover:bg-[#F5F8FA] text-[#123B60] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Aceitar todos
                  </button>
                  <button
                    type="button"
                    onClick={handleRejectNonEssential}
                    className="flex-1 sm:flex-none px-3 py-2 rounded-sm bg-white/10 hover:bg-white/20 text-[#F5F8FA] border border-[#ADB8C2]/40 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Rejeitar não essenciais
                  </button>
                  <button
                    type="button"
                    onClick={onOpenPreferences}
                    className="px-3 py-2 rounded-sm text-[#45B8E8] hover:text-white hover:bg-white/10 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Configurar</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Modal de Preferências de Cookies */}
      <AnimatePresence>
        {externalModal === 'preferences' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onCloseExternalModal}
            className="fixed inset-0 z-[70] bg-[#123B60]/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="vl-cookie-prefs-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-lg bg-[#FFFFFF] border border-[#ADB8C2] shadow-2xl overflow-hidden text-[#343D46]"
            >
              <div className="bg-[#123B60] text-white px-5 py-4 flex items-center justify-between gap-4 border-b border-[#45B8E8]/40">
                <div className="flex items-center gap-2.5">
                  <SlidersHorizontal className="w-4 h-4 text-[#45B8E8]" />
                  <h2 id="vl-cookie-prefs-title" className="text-base font-bold">
                    Preferências de Cookies (LGPD)
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCloseExternalModal}
                  aria-label="Fechar preferências de cookies"
                  className="p-1.5 rounded-sm text-[#ADB8C2] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
                <p className="text-xs sm:text-sm text-[#343D46] leading-relaxed">
                  Gerencie abaixo quais categorias de cookies podem ser utilizadas durante sua
                  navegação no site da <strong>Vidraçaria Liderança</strong>. Você pode revisar
                  suas escolhas a qualquer momento pelo link no rodapé.
                </p>

                {/* Cookies Essenciais (bloqueado) */}
                <div className="p-4 rounded-sm bg-[#F5F8FA] border border-[#ADB8C2]/70 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#123B60]" />
                      <span className="text-sm font-bold text-[#123B60]">Cookies Essenciais</span>
                      <span className="text-[11px] font-semibold text-[#123B60]/80">
                        · Sempre ativos
                      </span>
                    </div>
                    <p className="text-xs text-[#343D46] leading-relaxed">
                      Necessários para o funcionamento básico do site, preservação dos itens no
                      Orçador Inteligente, navegação entre especialidades e armazenamento da sua
                      escolha de privacidade.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={true}
                    disabled
                    aria-label="Cookies Essenciais sempre ativos"
                    className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-[#123B60] opacity-75 cursor-not-allowed mt-0.5"
                  >
                    <span className="inline-block h-4 w-4 translate-x-6 rounded-full bg-[#45B8E8] transition-transform" />
                  </button>
                </div>

                {/* Cookies Analíticos */}
                <div className="p-4 rounded-sm bg-white border border-[#ADB8C2]/70 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="block text-sm font-bold text-[#123B60]">
                      Cookies Analíticos
                    </span>
                    <p className="text-xs text-[#343D46] leading-relaxed">
                      Ajudam a compreender de forma agregada quais páginas e simuladores são mais
                      visitados para melhorar a experiência e o desempenho do site (opcional).
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={analyticsEnabled}
                    aria-label="Ativar ou desativar Cookies Analíticos"
                    onClick={() => setAnalyticsEnabled((prev) => !prev)}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer mt-0.5 ${
                      analyticsEnabled ? 'bg-[#45B8E8]' : 'bg-[#ADB8C2]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                        analyticsEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Cookies de Marketing */}
                <div className="p-4 rounded-sm bg-white border border-[#ADB8C2]/70 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="block text-sm font-bold text-[#123B60]">
                      Cookies de Marketing
                    </span>
                    <p className="text-xs text-[#343D46] leading-relaxed">
                      Permitem mensurar campanhas digitais regionais e exibir anúncios mais
                      relevantes em plataformas parceiras (opcional — carregados somente mediante
                      consentimento).
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={marketingEnabled}
                    aria-label="Ativar ou desativar Cookies de Marketing"
                    onClick={() => setMarketingEnabled((prev) => !prev)}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer mt-0.5 ${
                      marketingEnabled ? 'bg-[#45B8E8]' : 'bg-[#ADB8C2]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                        marketingEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="text-xs text-[#343D46]">
                  Consulte também a íntegra da nossa{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="text-[#123B60] font-bold underline hover:text-[#45B8E8] cursor-pointer"
                  >
                    Política de Privacidade (LGPD)
                  </button>
                  .
                </div>
              </div>

              <div className="px-5 py-4 bg-[#F5F8FA] border-t border-[#ADB8C2]/70 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleRejectNonEssential}
                  className="px-3.5 py-2 rounded-sm border border-[#ADB8C2] bg-white hover:bg-[#F5F8FA] text-[#343D46] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Rejeitar não essenciais
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="px-3.5 py-2 rounded-sm border border-[#123B60] text-[#123B60] hover:bg-[#123B60] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Aceitar todos
                  </button>
                  <button
                    type="button"
                    onClick={handleSavePreferences}
                    className="px-4 py-2 rounded-sm bg-[#45B8E8] hover:bg-[#123B60] text-[#123B60] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Salvar preferências
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de Política de Privacidade (LGPD — Lei nº 13.709/2018) */}
      <AnimatePresence>
        {externalModal === 'privacy' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onCloseExternalModal}
            className="fixed inset-0 z-[70] bg-[#123B60]/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="vl-privacy-policy-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-lg bg-[#FFFFFF] border border-[#ADB8C2] shadow-2xl overflow-hidden text-[#343D46]"
            >
              <div className="bg-[#123B60] text-white px-5 py-4 flex items-center justify-between gap-4 border-b border-[#45B8E8]/40">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#45B8E8]" />
                  <div>
                    <h2 id="vl-privacy-policy-title" className="text-base font-bold">
                      Política de Privacidade (LGPD)
                    </h2>
                    <p className="text-[11px] text-[#ADB8C2]">
                      Lei Geral de Proteção de Dados Pessoais — Lei nº 13.709/2018
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onCloseExternalModal}
                  aria-label="Fechar Política de Privacidade"
                  className="p-1.5 rounded-sm text-[#ADB8C2] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-4 max-h-[70vh] overflow-y-auto text-xs sm:text-sm leading-relaxed">
                <section className="space-y-1">
                  <h3 className="text-sm font-bold text-[#123B60]">
                    1. Controladora dos Dados
                  </h3>
                  <p>
                    Este site é operado por{' '}
                    <strong>
                      {COMPANY_INFO.name} — {COMPANY_INFO.legalName}
                    </strong>
                    , inscrita no CNPJ sob o nº <strong>{COMPANY_INFO.cnpj}</strong>, com sede em{' '}
                    {COMPANY_INFO.address.street}, {COMPANY_INFO.address.neighborhood},{' '}
                    {COMPANY_INFO.address.city} - {COMPANY_INFO.address.state}, CEP{' '}
                    {COMPANY_INFO.address.zipCode}.
                  </p>
                </section>

                <section className="space-y-1">
                  <h3 className="text-sm font-bold text-[#123B60]">
                    2. Dados Coletados e Finalidade de Uso
                  </h3>
                  <p>
                    As informações eventualmente inseridas pelo visitante no{' '}
                    <strong>Orçador Inteligente</strong> (como nome, bairro/condomínio, dimensões
                    aproximadas, modelo desejado e características técnicas do vão) e enviadas por
                    iniciativa do usuário ao nosso canal oficial de WhatsApp (
                    <strong>{COMPANY_INFO.whatsapp.displayPhone}</strong>) são utilizadas{' '}
                    <strong>exclusivamente</strong> para atendimento comercial, elaboração de
                    pré-orçamento estimativo e agendamento da medição técnica in loco.
                  </p>
                  <p>
                    Não comercializamos, alugamos nem compartilhamos seus dados pessoais com
                    terceiros para fins alheios ao atendimento da sua solicitação.
                  </p>
                </section>

                <section className="space-y-1">
                  <h3 className="text-sm font-bold text-[#123B60]">
                    3. Categorias de Cookies Utilizadas
                  </h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong>Cookies Essenciais (sempre ativos):</strong> indispensáveis para a
                      operação do site, manutenção dos itens selecionados no Orçador Inteligente e
                      registro da sua escolha de consentimento.
                    </li>
                    <li>
                      <strong>Cookies Analíticos (opcionais):</strong> utilizados apenas mediante
                      consentimento explícito para mensurar métricas agregadas de navegação e
                      melhorar o desempenho das páginas.
                    </li>
                    <li>
                      <strong>Cookies de Marketing (opcionais):</strong> utilizados apenas mediante
                      consentimento explícito para avaliar campanhas de divulgação regional.
                    </li>
                  </ul>
                </section>

                <section className="space-y-1">
                  <h3 className="text-sm font-bold text-[#123B60]">
                    4. Direitos do Titular e Canal de Contato (LGPD)
                  </h3>
                  <p>
                    Em conformidade com a Lei nº 13.709/2018 (LGPD), você pode solicitar a qualquer
                    momento a confirmação da existência de tratamento, acesso, correção, revogação
                    de consentimento ou exclusão de seus dados pessoais pelo e-mail oficial:{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[#123B60] font-bold underline hover:text-[#45B8E8]"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    .
                  </p>
                </section>
              </div>

              <div className="px-5 py-4 bg-[#F5F8FA] border-t border-[#ADB8C2]/70 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onOpenPreferences}
                  className="px-3.5 py-2 rounded-sm border border-[#123B60] text-[#123B60] hover:bg-[#123B60] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Configurar preferências de cookies
                </button>
                <button
                  type="button"
                  onClick={onCloseExternalModal}
                  className="px-5 py-2 rounded-sm bg-[#123B60] hover:bg-[#343D46] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
