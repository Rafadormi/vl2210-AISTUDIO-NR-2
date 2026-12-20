import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ClipboardCopy,
  Check,
  Plus,
  Trash2,
  Send,
  Ruler,
  Info,
  Layout,
  AlertCircle,
} from 'lucide-react';
import { SERVICES_CATALOG, getServiceBySlug } from '../domain/catalogData';
import { validateAbntConfiguration, calculateEstimatedRange } from '../domain/abntValidator';
import {
  QuoteConfiguratorInput,
  QuoteDropLevelOption,
  QuoteEnvironmentOption,
  QuoteOpeningStatusOption,
  QuoteWorkLocationOption,
  ServiceSlug,
} from '../domain/types';
import { useQuoteCart } from '../context/QuoteCartContext';
import { TechnicalDirectiveNotice } from './TechnicalDirectiveNotice';

interface TechnicalQuoteCartProps {
  defaultServiceSlug?: ServiceSlug;
  sectionId?: string;
}

export const TechnicalQuoteCart: React.FC<TechnicalQuoteCartProps> = ({
  defaultServiceSlug,
  sectionId = 'orcador-tecnico',
}) => {
  const {
    items,
    activeServiceSlug,
    setActiveServiceSlug,
    activeModelName,
    setActiveModelName,
    addItem,
    removeItem,
    clearCart,
    lastProtocol,
    dismissProtocolConfirmation,
    submitQuoteWithProtocol,
  } = useQuoteCart();

  const effectiveSlug = defaultServiceSlug || activeServiceSlug;
  const currentService = useMemo(
    () => getServiceBySlug(effectiveSlug) || SERVICES_CATALOG[0],
    [effectiveSlug]
  );

  const [formState, setFormState] = useState<QuoteConfiguratorInput>(() => ({
    serviceSlug: currentService.slug,
    model: currentService.models[0] || '',
    widthMeters: '',
    heightMeters: '',
    glassType: currentService.glassTypes[0] || '',
    thickness: currentService.thicknessOptions[0] || '',
    glassColor: currentService.glassColors[0] || '',
    finishLine: currentService.finishLines[0] || '',
    quantity: 1,
    workLocation: 'Umuarama - PR',
    environment: 'Interno',
    openingStatus: 'Vão acabado e pronto para medição',
    hasDropOver1m: 'Não / Não se aplica',
    floorNumber: '',
    cep: '',
    slopePercent: '6',
    notes: '',
  }));

  const [errorMsg, setErrorMsg] = useState<string>('');
  const [justAddedToast, setJustAddedToast] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerNeighborhood, setCustomerNeighborhood] = useState('');
  const [copiedProtocol, setCopiedProtocol] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const svc = getServiceBySlug(effectiveSlug) || SERVICES_CATALOG[0];
    const matchedModel =
      activeModelName && svc.models.includes(activeModelName)
        ? activeModelName
        : svc.models[0] || '';
    setFormState((prev) => ({
      ...prev,
      serviceSlug: svc.slug,
      model: matchedModel,
      glassType: svc.glassTypes[0] || '',
      thickness: svc.thicknessOptions[0] || '',
      glassColor: svc.glassColors[0] || '',
      finishLine: svc.finishLines[0] || '',
    }));
    setErrorMsg('');
  }, [effectiveSlug, activeModelName]);

  const handleCategoryChange = (newSlug: ServiceSlug) => {
    setActiveServiceSlug(newSlug);
    setActiveModelName(null);
    const svc = getServiceBySlug(newSlug) || SERVICES_CATALOG[0];
    setFormState((prev) => ({
      ...prev,
      serviceSlug: svc.slug,
      model: svc.models[0] || '',
      glassType: svc.glassTypes[0] || '',
      thickness: svc.thicknessOptions[0] || '',
      glassColor: svc.glassColors[0] || '',
      finishLine: svc.finishLines[0] || '',
    }));
    setErrorMsg('');
  };

  const activeCatalogService = useMemo(
    () => getServiceBySlug(formState.serviceSlug) || SERVICES_CATALOG[0],
    [formState.serviceSlug]
  );

  const validation = useMemo(() => validateAbntConfiguration(formState), [formState]);

  const currentEstimate = useMemo(() => {
    const w = parseFloat(formState.widthMeters.replace(',', '.')) || 0;
    const h = parseFloat(formState.heightMeters.replace(',', '.')) || 0;
    if (w <= 0 || h <= 0) return { min: 0, max: 0 };
    return calculateEstimatedRange(
      activeCatalogService.baseRatePerSqm,
      w,
      h,
      formState.quantity,
      formState.glassType,
      formState.finishLine
    );
  }, [activeCatalogService, formState]);

  const handleAddItemToCart = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const widthNum = parseFloat(formState.widthMeters.replace(',', '.'));
    const heightNum = parseFloat(formState.heightMeters.replace(',', '.'));

    if (!formState.widthMeters || !formState.heightMeters || isNaN(widthNum) || isNaN(heightNum)) {
      setErrorMsg('Por favor, informe a largura e a altura aproximadas em metros.');
      return;
    }

    if (widthNum <= 0 || heightNum <= 0 || formState.quantity <= 0) {
      setErrorMsg('As medidas e a quantidade devem ser maiores que zero.');
      return;
    }

    addItem({
      serviceSlug: activeCatalogService.slug,
      serviceName: activeCatalogService.shortName,
      model: formState.model,
      widthMeters: widthNum,
      heightMeters: heightNum,
      adjustedHeightMm: validation.adjustedHeightMm,
      glassType: formState.glassType,
      thickness: formState.thickness,
      glassColor: formState.glassColor,
      finishLine: formState.finishLine,
      quantity: Math.max(1, formState.quantity),
      workLocation: formState.workLocation,
      environment: formState.environment,
      openingStatus: formState.openingStatus,
      hasDropOver1m: formState.hasDropOver1m,
      notes: formState.notes.trim() || undefined,
      abntNorm: activeCatalogService.abntNormCode || 'ABNT NBR 7199:2025',
      abntTechnicalNotes: [
        ...validation.technicalAdjustments,
        ...validation.mandatoryWarnings,
      ],
      estimatedMinBrl: currentEstimate.min,
      estimatedMaxBrl: currentEstimate.max,
    });

    setJustAddedToast(`${activeCatalogService.shortName} incluído no seu projeto!`);
    setTimeout(() => setJustAddedToast(null), 3500);

    setFormState((prev) => ({
      ...prev,
      widthMeters: '',
      heightMeters: '',
      quantity: 1,
      notes: '',
    }));

    if (lastProtocol) {
      dismissProtocolConfirmation();
    }
  };

  const handleFinalizeQuote = async () => {
    if (items.length === 0 || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await submitQuoteWithProtocol({
        customerName,
        customerPhone: '',
        customerNeighborhood,
        consultant: 'geral',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyProtocolDetails = () => {
    if (!lastProtocol) return;
    navigator.clipboard?.writeText(lastProtocol.rawPayloadText);
    setCopiedProtocol(true);
    setTimeout(() => setCopiedProtocol(false), 2500);
  };

  return (
    <section
      id={sectionId}
      className="py-14 sm:py-20 bg-[#F5F8FA] border-y border-[#ADB8C2]/60 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título com Efeito Fade-In e Slide-Up */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10 sm:mb-12 max-w-2xl mx-auto"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#123B60] block mb-2">
            Simulador de Projeto Sob Medida
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#123B60] tracking-tight">
            Orçador Inteligente
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#343D46] leading-relaxed">
            Monte seu projeto adicionando as peças abaixo. Atendemos Umuarama, Porto Camargo
            (Icaraíma — Rio Paraná) e região com corte e montagem própria de esquadrias e vidros de
            segurança ABNT NBR 7199:2025.
          </p>
        </motion.div>

        {/* Layout de 2 Colunas Animadas */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-stretch">
          {/* Lado Esquerdo: Adicionar Peça ao Projeto */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-1/2 bg-white p-5 sm:p-7 lg:p-8 border border-[#ADB8C2]/80 shadow-xs rounded-sm flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-bold text-[#123B60] mb-6 flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#45B8E8]" />
                <span>Adicionar Peça ao Projeto</span>
              </h3>

              <form onSubmit={handleAddItemToCart} className="space-y-5" noValidate>
                {/* Seleção de Serviço */}
                <div>
                  <label
                    htmlFor="quote-service-slug"
                    className="block text-sm font-semibold text-[#123B60] mb-1.5"
                  >
                    Selecione a Estrutura
                  </label>
                  <select
                    id="quote-service-slug"
                    value={formState.serviceSlug}
                    onChange={(e) => handleCategoryChange(e.target.value as ServiceSlug)}
                    className="w-full border border-[#ADB8C2] rounded-sm p-3 text-sm text-[#123B60] font-medium focus:outline-none focus:border-[#45B8E8] bg-white"
                  >
                    {SERVICES_CATALOG.map((svc) => (
                      <option key={svc.slug} value={svc.slug}>
                        {svc.shortName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Modelo e Acabamento */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-model"
                      className="block text-sm font-semibold text-[#123B60] mb-1.5"
                    >
                      Modelo / Abertura
                    </label>
                    <select
                      id="quote-model"
                      value={formState.model}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, model: e.target.value }))
                      }
                      className="w-full border border-[#ADB8C2] rounded-sm p-3 text-sm text-[#123B60] focus:outline-none focus:border-[#45B8E8] bg-white"
                    >
                      {activeCatalogService.models.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-color"
                      className="block text-sm font-semibold text-[#123B60] mb-1.5"
                    >
                      Tonalidade / Cor
                    </label>
                    <select
                      id="quote-color"
                      value={formState.glassColor}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, glassColor: e.target.value }))
                      }
                      className="w-full border border-[#ADB8C2] rounded-sm p-3 text-sm text-[#123B60] focus:outline-none focus:border-[#45B8E8] bg-white"
                    >
                      {activeCatalogService.glassColors.map((gc) => (
                        <option key={gc} value={gc}>
                          {gc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Nota Amigável de Rigor e Qualidade VL */}
                {validation.mandatoryWarnings.length > 0 && (
                  <motion.div
                    key={formState.serviceSlug}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-[#F5F8FA] border border-[#45B8E8]/50 p-3.5 rounded-sm flex items-start gap-3"
                  >
                    <Info className="text-[#123B60] shrink-0 mt-0.5" size={18} />
                    <p className="text-xs sm:text-sm text-[#343D46] leading-relaxed">
                      {validation.mandatoryWarnings[0]}
                    </p>
                  </motion.div>
                )}

                {/* Medidas: Largura x Altura */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-width"
                      className="block text-sm font-semibold text-[#123B60] mb-1.5"
                    >
                      Largura (metros)
                    </label>
                    <div className="relative">
                      <input
                        id="quote-width"
                        type="number"
                        step="0.01"
                        min="0.10"
                        placeholder="Ex: 1.50"
                        value={formState.widthMeters}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, widthMeters: e.target.value }))
                        }
                        className="w-full border border-[#ADB8C2] rounded-sm p-3 pl-10 text-sm font-mono-tech text-[#123B60] focus:outline-none focus:border-[#45B8E8]"
                      />
                      <Ruler className="absolute left-3 top-3.5 text-[#343D46]/60" size={18} />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-height"
                      className="block text-sm font-semibold text-[#123B60] mb-1.5"
                    >
                      Altura (metros)
                    </label>
                    <div className="relative">
                      <input
                        id="quote-height"
                        type="number"
                        step="0.01"
                        min="0.10"
                        placeholder="Ex: 2.10"
                        value={formState.heightMeters}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, heightMeters: e.target.value }))
                        }
                        className="w-full border border-[#ADB8C2] rounded-sm p-3 pl-10 text-sm font-mono-tech text-[#123B60] focus:outline-none focus:border-[#45B8E8]"
                      />
                      <Ruler className="absolute left-3 top-3.5 text-[#343D46]/60" size={18} />
                    </div>
                  </div>
                </div>

                {/* Quantidade & Acabamento da Ferragem */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-qty"
                      className="block text-sm font-semibold text-[#123B60] mb-1.5"
                    >
                      Quantidade
                    </label>
                    <input
                      id="quote-qty"
                      type="number"
                      min={1}
                      max={50}
                      value={formState.quantity}
                      onChange={(e) =>
                        setFormState((p) => ({
                          ...p,
                          quantity: Math.max(1, parseInt(e.target.value, 10) || 1),
                        }))
                      }
                      className="w-full border border-[#ADB8C2] rounded-sm p-3 text-sm font-mono-tech text-[#123B60] focus:outline-none focus:border-[#45B8E8]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-finish"
                      className="block text-sm font-semibold text-[#123B60] mb-1.5"
                    >
                      Cor do Perfil / Ferragem
                    </label>
                    <select
                      id="quote-finish"
                      value={formState.finishLine}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, finishLine: e.target.value }))
                      }
                      className="w-full border border-[#ADB8C2] rounded-sm p-3 text-sm text-[#123B60] focus:outline-none focus:border-[#45B8E8] bg-white"
                    >
                      {activeCatalogService.finishLines.map((fl) => (
                        <option key={fl} value={fl}>
                          {fl}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Triagem Técnica Compacta para Pré-Orçamento */}
                <div className="pt-1 border-t border-[#ADB8C2]/40 space-y-3">
                  <div>
                    <label
                      htmlFor="quote-work-location"
                      className="block text-xs font-semibold text-[#123B60] mb-1.5"
                    >
                      Cidade / Local da Obra
                    </label>
                    <select
                      id="quote-work-location"
                      value={formState.workLocation}
                      onChange={(e) =>
                        setFormState((p) => ({
                          ...p,
                          workLocation: e.target.value as QuoteWorkLocationOption,
                        }))
                      }
                      className="w-full border border-[#ADB8C2] rounded-sm px-2.5 py-2 text-xs text-[#123B60] font-medium focus:outline-none focus:border-[#45B8E8] bg-white"
                    >
                      <option value="Umuarama - PR">Umuarama - PR</option>
                      <option value="Porto Camargo (Icaraíma - PR / Rio Paraná)">
                        Porto Camargo (Icaraíma - PR / Rio Paraná)
                      </option>
                      <option value="Outra cidade da região">Outra cidade da região</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <span className="block text-xs font-semibold text-[#123B60] mb-1.5">
                        Ambiente
                      </span>
                      <div className="grid grid-cols-2 gap-1.5" role="radiogroup" aria-label="Ambiente da instalação">
                        {(['Interno', 'Externo'] as QuoteEnvironmentOption[]).map((opt) => {
                          const active = formState.environment === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => setFormState((p) => ({ ...p, environment: opt }))}
                              className={`py-2 px-2.5 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#123B60] text-white border-[#123B60]'
                                  : 'bg-white text-[#343D46] border-[#ADB8C2] hover:border-[#45B8E8]'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-opening-status"
                        className="block text-xs font-semibold text-[#123B60] mb-1.5"
                      >
                        Status do vão / obra
                      </label>
                      <select
                        id="quote-opening-status"
                        value={formState.openingStatus}
                        onChange={(e) =>
                          setFormState((p) => ({
                            ...p,
                            openingStatus: e.target.value as QuoteOpeningStatusOption,
                          }))
                        }
                        className="w-full border border-[#ADB8C2] rounded-sm px-2.5 py-2 text-xs text-[#123B60] focus:outline-none focus:border-[#45B8E8] bg-white"
                      >
                        <option value="Vão acabado e pronto para medição">
                          Vão acabado e pronto para medição
                        </option>
                        <option value="Obra em andamento">Obra em andamento</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-drop-level"
                      className="block text-xs font-semibold text-[#123B60] mb-1.5"
                    >
                      Desnível maior que 1,0 m?
                    </label>
                    <select
                      id="quote-drop-level"
                      value={formState.hasDropOver1m}
                      onChange={(e) =>
                        setFormState((p) => ({
                          ...p,
                          hasDropOver1m: e.target.value as QuoteDropLevelOption,
                        }))
                      }
                      className="w-full border border-[#ADB8C2] rounded-sm px-2.5 py-2 text-xs text-[#123B60] focus:outline-none focus:border-[#45B8E8] bg-white"
                    >
                      <option value="Não / Não se aplica">Não / Não se aplica</option>
                      <option value="Sim — acima de 1,0 m (exige vidro laminado Classe 1)">
                        Sim — acima de 1,0 m (exige vidro laminado Classe 1)
                      </option>
                    </select>
                  </div>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3 rounded-sm bg-[#F5F8FA] border border-[#123B60] text-[#123B60] text-sm font-semibold flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#123B60]" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <AnimatePresence>
                  {justAddedToast && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-3 rounded-sm bg-[#F5F8FA] border border-[#45B8E8] text-[#123B60] text-xs sm:text-sm font-semibold"
                    >
                      {justAddedToast} Você pode adicionar outra peça se desejar.
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  className="w-full bg-[#123B60] hover:bg-[#343D46] text-white font-bold py-4 rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Plus size={20} className="text-[#45B8E8]" />
                  <span>Incluir no Orçamento</span>
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Lado Direito: Resumo do Projeto e Envio pelo WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-1/2 flex flex-col"
          >
            <div className="bg-[#123B60] text-white p-6 rounded-t-sm border-b border-white/10 flex justify-between items-center">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <CheckCircle2 className="text-[#45B8E8]" size={22} />
                <span>Resumo do Projeto</span>
              </h3>
              <span className="font-mono-tech text-xs font-bold text-[#ADB8C2]">
                {items.length} {items.length === 1 ? 'Item' : 'Itens'}
              </span>
            </div>

            <div className="bg-white border border-t-0 border-[#ADB8C2]/80 shadow-xs rounded-b-sm flex-grow flex flex-col justify-between">
              <div className="p-6 flex-grow overflow-y-auto max-h-[420px]">
                {/* CONFIRMAÇÃO DE RESUMO PRONTO PARA ENVIO AO WHATSAPP */}
                <AnimatePresence>
                  {lastProtocol && (
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      role="status"
                      aria-live="polite"
                      className="p-5 rounded-sm bg-[#F5F8FA] border border-[#45B8E8] space-y-4 mb-4"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-[#123B60] shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <h4 className="text-base font-bold text-[#123B60]">
                            Resumo do orçamento pronto para envio!
                          </h4>
                          <p className="text-xs sm:text-sm text-[#343D46] leading-relaxed">
                            Muito obrigado pela preferência na <strong>Vidraçaria Liderança</strong>. Clique abaixo para enviar sua lista diretamente ao nosso atendimento em Umuarama.
                          </p>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-sm bg-white border border-[#ADB8C2] flex items-center justify-between gap-3">
                        <div>
                          <span className="block text-[11px] font-semibold text-[#123B60]">
                            Pedido Sob Medida Montado
                          </span>
                          <span className="block text-[11px] text-[#343D46]/80 mt-0.5">
                            {lastProtocol.createdAtFormatted} · {lastProtocol.items.length} peça(s)
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={handleCopyProtocolDetails}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm bg-[#F5F8FA] hover:bg-[#ADB8C2]/30 text-xs font-semibold text-[#123B60] transition-colors shrink-0 cursor-pointer border border-[#ADB8C2]/60"
                        >
                          {copiedProtocol ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#123B60]" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <ClipboardCopy className="w-3.5 h-3.5" />
                              <span>Copiar</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="space-y-2 pt-1">
                        <a
                          href={lastProtocol.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-sm bg-[#123B60] hover:bg-[#343D46] text-white font-bold text-sm transition-colors text-center shadow-md border border-[#45B8E8]/40"
                        >
                          <Send className="w-4 h-4 text-[#45B8E8]" />
                          <span>Enviar Orçamento pelo WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={dismissProtocolConfirmation}
                          className="w-full py-1.5 text-xs text-[#343D46] hover:text-[#123B60] transition-colors cursor-pointer"
                        >
                          Montar novo orçamento
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {items.length === 0 && !lastProtocol ? (
                  <div className="h-full flex flex-col items-center justify-center text-[#343D46]/60 py-14 text-center">
                    <Layout size={48} className="mb-4 opacity-50" strokeWidth={1.2} />
                    <p className="font-semibold text-[#123B60]">
                      Seu projeto ainda está vazio.
                    </p>
                    <p className="text-sm mt-1 max-w-xs">
                      Escolha a estrutura e informe as medidas ao lado para montar seu orçamento.
                    </p>
                  </div>
                ) : null}

                {items.length > 0 && (
                  <ul className="space-y-3">
                    <AnimatePresence initial={false}>
                      {items.map((item, idx) => (
                        <motion.li
                          key={item.id}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.28 }}
                          className="border border-[#ADB8C2]/80 bg-[#F5F8FA] p-4 rounded-sm flex justify-between items-start gap-3 hover:border-[#45B8E8] transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="font-bold text-[#123B60] text-sm sm:text-base">
                              <span className="text-[#123B60] mr-2 font-mono-tech">
                                #{idx + 1}
                              </span>
                              {item.serviceName}
                            </div>
                            <div className="text-xs sm:text-sm text-[#343D46] mt-0.5">
                              {item.model} · {item.glassColor} · {item.finishLine}
                            </div>
                            <div className="text-xs font-mono-tech text-[#343D46]/80 mt-1">
                              Medidas: {item.widthMeters.toFixed(2)}m (L) x{' '}
                              {item.heightMeters.toFixed(2)}m (A) — {item.quantity} peça(s)
                            </div>
                            <div className="text-[11px] text-[#343D46]/90 mt-1 space-y-0.5">
                              <div>
                                Local da obra:{' '}
                                <strong className="text-[#123B60]">
                                  {item.workLocation || 'Umuarama - PR'}
                                </strong>
                              </div>
                              <div>
                                Ambiente: <strong className="text-[#123B60]">{item.environment || 'Interno'}</strong> ·{' '}
                                Obra: <strong className="text-[#123B60]">{item.openingStatus || 'Vão acabado e pronto para medição'}</strong>
                              </div>
                              <div>
                                Desnível &gt; 1,0 m:{' '}
                                <strong className="text-[#123B60]">
                                  {item.hasDropOver1m || 'Não / Não se aplica'}
                                </strong>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-[#343D46]/60 hover:text-[#123B60] p-2 transition-colors cursor-pointer"
                            title="Remover Item"
                            aria-label={`Remover ${item.serviceName}`}
                          >
                            <Trash2 size={20} />
                          </button>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                )}
              </div>

              {/* Rodapé do Carrinho com Nome Opcional + Nota Técnica VL */}
              <div className="p-6 bg-[#F5F8FA] border-t border-[#ADB8C2]/80 rounded-b-sm space-y-4">
                {items.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Seu nome (opcional)"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full h-10 px-3 rounded-sm bg-white border border-[#ADB8C2] text-xs sm:text-sm text-[#123B60] focus:outline-none focus:border-[#45B8E8]"
                    />
                    <input
                      type="text"
                      placeholder="Bairro / Condomínio (ou Porto Camargo)"
                      value={customerNeighborhood}
                      onChange={(e) => setCustomerNeighborhood(e.target.value)}
                      className="w-full h-10 px-3 rounded-sm bg-white border border-[#ADB8C2] text-xs sm:text-sm text-[#123B60] focus:outline-none focus:border-[#45B8E8]"
                    />
                  </div>
                )}

                <TechnicalDirectiveNotice
                  includeImageNote={false}
                  specialtySlug={activeCatalogService.slug}
                  className="pt-1"
                />

                <motion.button
                  whileHover={items.length > 0 ? { scale: 1.01 } : undefined}
                  whileTap={items.length > 0 ? { scale: 0.99 } : undefined}
                  type="button"
                  onClick={handleFinalizeQuote}
                  disabled={items.length === 0 || isSubmitting}
                  className={`w-full py-4 rounded-sm font-bold text-base sm:text-lg flex items-center justify-center gap-2 transition-all ${
                    items.length > 0
                      ? 'bg-[#123B60] hover:bg-[#343D46] text-white shadow-md cursor-pointer border border-[#45B8E8]/40'
                      : 'bg-[#ADB8C2]/60 text-[#343D46] cursor-not-allowed'
                  }`}
                >
                  <Send size={20} className={items.length > 0 ? 'text-[#45B8E8]' : ''} />
                  <span>Enviar Projeto para Consultor*</span>
                </motion.button>

                <div className="flex items-center justify-between text-xs text-[#343D46]">
                  <span>Envio direto para atendimento via WhatsApp</span>
                  {items.length > 0 && (
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-[#343D46] hover:text-[#123B60] underline cursor-pointer"
                    >
                      Limpar tudo
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
