import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Layers,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { SERVICES_CATALOG, getServiceBySlug } from '../domain/catalogData';
import { SPECIALTY_ABNT_NORMS } from '../domain/companyData';
import { SPECIALTY_PAGE_CONFIGS } from '../domain/specialtyConfigs';
import { ServiceSlug } from '../domain/types';
import { applyPageSeo } from '../utils/seo';
import { useQuoteCart } from '../context/QuoteCartContext';
import { SpecialtyKinematicSimulator } from '../components/SpecialtyVisualizers';
import {
  BOX_BOT_MODELS,
  BoxKinematicSimulator,
  BoxModelVariant,
  GLASS_COLORS,
  GlassColorId,
  HARDWARE_COLORS,
  HardwareColorId,
} from './services/box-para-banheiro/BoxVisualizerStudio';
import { TechnicalQuoteCart } from '../components/TechnicalQuoteCart';
import { TechnicalDirectiveNotice } from '../components/TechnicalDirectiveNotice';

interface SimuladorPageProps {
  onNavigate: (route: string) => void;
}

export const SimuladorPage: React.FC<SimuladorPageProps> = ({ onNavigate }) => {
  const { activeServiceSlug, setActiveServiceSlug, preselectServiceModel, addItem } =
    useQuoteCart();

  const [selectedSlug, setSelectedSlug] = useState<ServiceSlug>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const esp = params.get('esp') as ServiceSlug | null;
      if (esp && SERVICES_CATALOG.some((s) => s.slug === esp)) {
        return esp;
      }
    }
    return activeServiceSlug || 'box-para-banheiro';
  });

  // Estado específico do Simulador de Box (01)
  const [boxVariant, setBoxVariant] = useState<BoxModelVariant>('padrao');
  const [boxDimA, setBoxDimA] = useState<number>(120);
  const [boxDimB, setBoxDimB] = useState<number>(95);
  const [boxHeightCm, setBoxHeightCm] = useState<number>(190);
  const [boxGlass, setBoxGlass] = useState<GlassColorId>('incolor');
  const [boxHardware, setBoxHardware] = useState<HardwareColorId>('inox');
  const [boxOpenPercent, setBoxOpenPercent] = useState<number>(55);

  // Estado para as demais 14 especialidades
  const activeConfig =
    selectedSlug !== 'box-para-banheiro'
      ? SPECIALTY_PAGE_CONFIGS[selectedSlug]
      : SPECIALTY_PAGE_CONFIGS['vidro-temperado'];

  const [specVariant, setSpecVariant] = useState<string>(activeConfig.defaultVariant);
  const [specFinishId, setSpecFinishId] = useState<string>(
    activeConfig.finishOptions[0]?.id || 'incolor'
  );
  const [specSecondaryId, setSpecSecondaryId] = useState<string>(
    activeConfig.secondaryOptions[0]?.id || 'preto'
  );
  const [specControlPercent, setSpecControlPercent] = useState<number>(55);
  const [specPrimaryDim, setSpecPrimaryDim] = useState<string>(
    activeConfig.dimensionLabels.primaryDefault
  );
  const [specSecondaryDim, setSpecSecondaryDim] = useState<string>(
    activeConfig.dimensionLabels.secondaryDefault
  );
  const [notes, setNotes] = useState<string>('');
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

  const selectedService = getServiceBySlug(selectedSlug) || SERVICES_CATALOG[0];
  const abntNorm = SPECIALTY_ABNT_NORMS[selectedSlug] || 'ABNT NBR 7199';

  useEffect(() => {
    applyPageSeo({
      title: 'Simulador Interativo Sob Medida | Vidraçaria Liderança Umuarama',
      description:
        'Simule sistemas de abertura, acabamentos e medidas aproximadas nas 15 especialidades da Vidraçaria Liderança em Umuarama-PR e envie para orçamento direto.',
      path: '/simulador',
      serviceName: 'Simulador Interativo',
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectSpecialty = (slug: ServiceSlug) => {
    setSelectedSlug(slug);
    setActiveServiceSlug(slug);
    setAddedFeedback(false);
    if (slug !== 'box-para-banheiro') {
      const nextConfig = SPECIALTY_PAGE_CONFIGS[slug];
      setSpecVariant(nextConfig.defaultVariant);
      setSpecFinishId(nextConfig.finishOptions[0]?.id || 'incolor');
      setSpecSecondaryId(nextConfig.secondaryOptions[0]?.id || 'preto');
      setSpecPrimaryDim(nextConfig.dimensionLabels.primaryDefault);
      setSpecSecondaryDim(nextConfig.dimensionLabels.secondaryDefault);
      setSpecControlPercent(55);
    }
  };

  const isBox = selectedSlug === 'box-para-banheiro';
  const isBoxCorner = boxVariant === 'canto' || boxVariant === 'curvo';
  const boxEffectiveHeight = boxVariant === 'piso-teto' ? Math.max(boxHeightCm, 230) : boxHeightCm;
  const boxTotalWidthCm = isBoxCorner ? boxDimA + boxDimB : boxDimA;
  const boxAreaM2 = ((boxTotalWidthCm / 100) * (boxEffectiveHeight / 100)).toFixed(2);
  const currentBoxModel =
    BOX_BOT_MODELS.find((m) => m.variant === boxVariant) || BOX_BOT_MODELS[0];

  const specWidthNum = parseFloat(specPrimaryDim.replace(',', '.')) || 1;
  const specHeightNum = parseFloat(specSecondaryDim.replace(',', '.')) || 1;
  const specAreaM2 = (specWidthNum * specHeightNum).toFixed(2);
  const matchedSpecModel =
    activeConfig.models.find((m) => m.simVariant === specVariant) || activeConfig.models[0];

  const handleSendSimulationToQuote = (e: React.FormEvent) => {
    e.preventDefault();

    if (isBox) {
      const glassObj = GLASS_COLORS.find((g) => g.id === boxGlass) || GLASS_COLORS[0];
      const hwObj = HARDWARE_COLORS.find((h) => h.id === boxHardware) || HARDWARE_COLORS[0];
      const modelLabel =
        selectedService.models.find((m) =>
          m.toLowerCase().includes(currentBoxModel.title.split(' ')[0].toLowerCase())
        ) || currentBoxModel.title;

      preselectServiceModel('box-para-banheiro', modelLabel);
      addItem({
        serviceSlug: 'box-para-banheiro',
        serviceName: selectedService.shortName,
        model: modelLabel,
        widthMeters: Number((boxTotalWidthCm / 100).toFixed(2)),
        heightMeters: Number((boxEffectiveHeight / 100).toFixed(2)),
        glassType: selectedService.glassTypes[0] || 'Vidro Temperado',
        thickness: selectedService.thicknessOptions[0] || '8mm',
        glassColor: glassObj.name,
        finishLine: hwObj.name,
        quantity: 1,
        notes: notes.trim() || undefined,
        abntNorm: abntNorm,
        abntTechnicalNotes: [],
        estimatedMinBrl: 0,
        estimatedMaxBrl: 0,
      });
    } else {
      const finishObj =
        activeConfig.finishOptions.find((f) => f.id === specFinishId) ||
        activeConfig.finishOptions[0];
      const secObj =
        activeConfig.secondaryOptions.find((s) => s.id === specSecondaryId) ||
        activeConfig.secondaryOptions[0];
      const modelLabel =
        selectedService.models.find((m) =>
          m.toLowerCase().includes((matchedSpecModel?.title || '').toLowerCase().slice(0, 14))
        ) ||
        matchedSpecModel?.title ||
        selectedService.models[0] ||
        selectedService.shortName;

      preselectServiceModel(selectedSlug, modelLabel);
      if (activeConfig.dimensionMode !== 'diagnostic') {
        addItem({
          serviceSlug: selectedSlug,
          serviceName: selectedService.shortName,
          model: modelLabel,
          widthMeters: specWidthNum,
          heightMeters: specHeightNum,
          glassType: selectedService.glassTypes[0] || 'Sob medida',
          thickness: selectedService.thicknessOptions[0] || 'Conforme projeto',
          glassColor: finishObj?.label || '',
          finishLine: secObj?.label || '',
          quantity: 1,
          notes: notes.trim() || undefined,
          abntNorm: abntNorm,
          abntTechnicalNotes: [],
          estimatedMinBrl: 0,
          estimatedMaxBrl: 0,
        });
      }
    }

    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 3000);
    const el = document.getElementById('orcador-simulador');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="bg-[#F5F8FA] text-[#343D46] min-h-screen"
    >
      {/* Breadcrumb */}
      <div className="bg-[#FFFFFF] border-b border-[#ADB8C2]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[#343D46]">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="font-semibold text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer"
            >
              Início
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#ADB8C2]" />
            <span className="font-bold text-[#123B60]" aria-current="page">
              Simulador Interativo
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigate(`/servicos/${selectedSlug}`)}
            className="inline-flex items-center gap-1.5 font-semibold text-[#123B60] hover:text-[#45B8E8] transition-colors cursor-pointer"
          >
            <span>Abrir catálogo completo de {selectedService.shortName}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Cabeçalho Compacto do Simulador */}
      <section className="bg-[#123B60] text-[#FFFFFF] py-10 sm:py-12 border-b-2 border-[#45B8E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#45B8E8]">
                Estúdio Interativo · 15 Especialidades Sob Medida
              </p>
              <h1 className="font-editorial text-2xl sm:text-4xl font-semibold text-[#FFFFFF] leading-tight">
                Simulador Visual de Aberturas e Acabamentos
              </h1>
              <p className="text-sm text-[#F5F8FA]/85 leading-relaxed">
                Escolha a especialidade, teste a dinâmica das folhas, cores de vidro e ferragens, e
                inclua sua configuração direto no orçamento pelo WhatsApp.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5F8FA] bg-[#FFFFFF]/10 border border-[#45B8E8]/35 px-4 py-2.5 rounded-lg shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#45B8E8]" />
              <span>Norma da especialidade: {abntNorm}</span>
            </div>
          </div>

          {/* Seletor das 15 Especialidades */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#ADB8C2] mb-2 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#45B8E8]" />
              <span>Selecione a especialidade para simular:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SERVICES_CATALOG.map((svc) => {
                const active = svc.slug === selectedSlug;
                return (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => handleSelectSpecialty(svc.slug)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#45B8E8] text-[#123B60] border-[#45B8E8] shadow-sm font-bold'
                        : 'bg-[#FFFFFF]/8 text-[#F5F8FA] border-[#ADB8C2]/30 hover:bg-[#FFFFFF]/15'
                    }`}
                  >
                    <span className="font-mono-tech tabular-nums mr-1.5 opacity-80">
                      {svc.indexNumber}
                    </span>
                    <span>{svc.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Palco Principal do Simulador */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Coluna Esquerda (7 cols): Modelo + Diagrama Cinemático + Slider */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-2xl border border-[#ADB8C2]/55 p-5 sm:p-6 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#45B8E8]">
                  {selectedService.indexNumber} · {selectedService.shortName}
                </span>
                <h2 className="text-xl font-bold text-[#123B60]">
                  {isBox ? currentBoxModel.title : matchedSpecModel?.title || selectedService.shortName}
                </h2>
              </div>
              {isBox ? (
                <span className="px-3 py-1 rounded-md bg-[#123B60] text-[#45B8E8] text-xs font-bold tabular-nums">
                  Área estimada: {boxAreaM2} m²
                </span>
              ) : (
                activeConfig.dimensionMode !== 'diagnostic' && (
                  <span className="px-3 py-1 rounded-md bg-[#123B60] text-[#45B8E8] text-xs font-bold tabular-nums">
                    Área estimada: {specAreaM2} m²
                  </span>
                )
              )}
            </div>

            {/* Botões de variação do modelo */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {isBox
                ? BOX_BOT_MODELS.map((m) => {
                    const active = m.variant === boxVariant;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setBoxVariant(m.variant);
                          setBoxDimA(m.defaultDimA);
                          if (m.defaultDimB) setBoxDimB(m.defaultDimB);
                          setBoxHeightCm(m.defaultHeight);
                        }}
                        className={`px-3 py-2 rounded-lg border text-left text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#123B60] text-white border-[#45B8E8]'
                            : 'bg-[#F5F8FA] text-[#123B60] border-[#ADB8C2]/50 hover:bg-white'
                        }`}
                      >
                        {m.title}
                      </button>
                    );
                  })
                : activeConfig.models.slice(0, 9).map((m) => {
                    const active = m.simVariant === specVariant;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSpecVariant(m.simVariant)}
                        className={`px-3 py-2 rounded-lg border text-left text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#123B60] text-white border-[#45B8E8]'
                            : 'bg-[#F5F8FA] text-[#123B60] border-[#ADB8C2]/50 hover:bg-white'
                        }`}
                      >
                        <div className="text-[10px] opacity-75 truncate">{m.kicker}</div>
                        <div className="truncate">{m.title}</div>
                      </button>
                    );
                  })}
            </div>

            {/* Canvas / SVG do Simulador Reaproveitado */}
            <div className="w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#ADB8C2]/60 bg-[#123B60] shadow-md">
              {isBox ? (
                <BoxKinematicSimulator
                  variant={boxVariant}
                  glassColor={boxGlass}
                  hardwareColor={boxHardware}
                  openPercent={boxOpenPercent}
                  dimA={boxDimA}
                  dimB={boxDimB}
                  heightCm={boxEffectiveHeight}
                />
              ) : (
                <SpecialtyKinematicSimulator
                  family={activeConfig.simulatorFamily}
                  variant={specVariant}
                  finishId={specFinishId}
                  secondaryId={specSecondaryId}
                  controlPercent={specControlPercent}
                />
              )}
            </div>

            {/* Slider de Controle Cinético */}
            <div className="pt-2 border-t border-[#ADB8C2]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="w-full sm:w-2/3">
                <div className="flex items-center justify-between text-xs font-bold text-[#123B60] mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-[#123B60]" />
                    <span>
                      {isBox
                        ? `Movimentar Porta (${currentBoxModel.title})`
                        : 'Ajustar Abertura / Posição'}
                    </span>
                  </span>
                  <span className="font-mono-tech tabular-nums">
                    {isBox && boxVariant === 'walkin'
                      ? 'Fixo'
                      : `${isBox ? boxOpenPercent : specControlPercent}%`}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={isBox ? (boxVariant === 'walkin' ? 0 : boxOpenPercent) : specControlPercent}
                  disabled={isBox && boxVariant === 'walkin'}
                  onChange={(e) =>
                    isBox
                      ? setBoxOpenPercent(Number(e.target.value))
                      : setSpecControlPercent(Number(e.target.value))
                  }
                  aria-label="Controle de simulação"
                  className="w-full accent-[#123B60] cursor-pointer disabled:opacity-40"
                />
              </div>

              <button
                type="button"
                onClick={() => onNavigate(`/servicos/${selectedSlug}`)}
                className="px-4 py-2 rounded-lg border border-[#123B60] text-[#123B60] hover:bg-[#123B60] hover:text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                Ver modelos de {selectedService.shortName} →
              </button>
            </div>
          </div>

          {/* Coluna Direita (5 cols): Acabamentos, Medidas e Botão de Orçamento */}
          <div className="lg:col-span-5 bg-[#FFFFFF] rounded-2xl border border-[#ADB8C2]/55 p-5 sm:p-6 shadow-xs">
            <form onSubmit={handleSendSimulationToQuote} className="space-y-5">
              <div className="pb-3 border-b border-[#ADB8C2]/40">
                <p className="text-xs font-bold uppercase tracking-wider text-[#45B8E8]">
                  Configuração Sob Medida
                </p>
                <h3 className="text-lg font-bold text-[#123B60] mt-0.5">
                  Personalize vidros, perfis e medidas
                </h3>
              </div>

              {/* Medidas */}
              {isBox ? (
                <div className={`grid gap-2.5 ${isBoxCorner ? 'grid-cols-3' : 'grid-cols-2'}`}>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#343D46] mb-1">
                      {isBoxCorner ? 'Lado A (cm)' : 'Largura (cm)'}
                    </label>
                    <input
                      type="number"
                      min={50}
                      max={350}
                      value={boxDimA}
                      onChange={(e) => setBoxDimA(Number(e.target.value) || 100)}
                      className="w-full h-10 px-3 rounded-lg bg-[#F5F8FA] border border-[#ADB8C2] text-sm font-bold text-[#123B60] tabular-nums"
                    />
                  </div>
                  {isBoxCorner && (
                    <div>
                      <label className="block text-[11px] font-semibold text-[#343D46] mb-1">
                        Lado B (cm)
                      </label>
                      <input
                        type="number"
                        min={50}
                        max={250}
                        value={boxDimB}
                        onChange={(e) => setBoxDimB(Number(e.target.value) || 95)}
                        className="w-full h-10 px-3 rounded-lg bg-[#F5F8FA] border border-[#ADB8C2] text-sm font-bold text-[#123B60] tabular-nums"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-[11px] font-semibold text-[#343D46] mb-1">
                      Altura (cm)
                    </label>
                    <input
                      type="number"
                      min={150}
                      max={320}
                      value={boxEffectiveHeight}
                      onChange={(e) => setBoxHeightCm(Number(e.target.value) || 190)}
                      className="w-full h-10 px-3 rounded-lg bg-[#F5F8FA] border border-[#ADB8C2] text-sm font-bold text-[#123B60] tabular-nums"
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#343D46] mb-1">
                      {activeConfig.dimensionLabels.primary}
                    </label>
                    <input
                      type="text"
                      value={specPrimaryDim}
                      onChange={(e) => setSpecPrimaryDim(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-[#F5F8FA] border border-[#ADB8C2] text-sm font-bold text-[#123B60] tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#343D46] mb-1">
                      {activeConfig.dimensionLabels.secondary}
                    </label>
                    <input
                      type="text"
                      value={specSecondaryDim}
                      onChange={(e) => setSpecSecondaryDim(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg bg-[#F5F8FA] border border-[#ADB8C2] text-sm font-bold text-[#123B60] tabular-nums"
                    />
                  </div>
                </div>
              )}

              {/* Acabamentos Primários e Secundários */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#123B60] mb-1.5">
                    {isBox ? 'Vidro' : 'Material / Tonalidade'}
                  </label>
                  <div className="space-y-1.5">
                    {isBox
                      ? GLASS_COLORS.map((g) => (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => setBoxGlass(g.id)}
                            className={`w-full px-3 py-2 rounded-lg border text-left text-xs flex items-center gap-2 cursor-pointer transition-all ${
                              boxGlass === g.id
                                ? 'bg-[#F5F8FA] border-[#45B8E8] font-bold text-[#123B60]'
                                : 'bg-white border-[#ADB8C2]/40 text-[#343D46]'
                            }`}
                          >
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-[#ADB8C2] shrink-0"
                              style={{ background: g.swatch }}
                            />
                            <span className="truncate">{g.name}</span>
                          </button>
                        ))
                      : activeConfig.finishOptions.map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setSpecFinishId(f.id)}
                            className={`w-full px-3 py-2 rounded-lg border text-left text-xs flex items-center gap-2 cursor-pointer transition-all ${
                              specFinishId === f.id
                                ? 'bg-[#F5F8FA] border-[#45B8E8] font-bold text-[#123B60]'
                                : 'bg-white border-[#ADB8C2]/40 text-[#343D46]'
                            }`}
                          >
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-[#ADB8C2] shrink-0"
                              style={{ backgroundColor: f.swatch }}
                            />
                            <span className="truncate">{f.label}</span>
                          </button>
                        ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#123B60] mb-1.5">
                    {isBox ? 'Ferragem / Perfil' : activeConfig.secondaryOptionLabel}
                  </label>
                  <div className="space-y-1.5">
                    {isBox
                      ? HARDWARE_COLORS.map((h) => (
                          <button
                            key={h.id}
                            type="button"
                            onClick={() => setBoxHardware(h.id)}
                            className={`w-full px-3 py-2 rounded-lg border text-left text-xs flex items-center gap-2 cursor-pointer transition-all ${
                              boxHardware === h.id
                                ? 'bg-[#F5F8FA] border-[#45B8E8] font-bold text-[#123B60]'
                                : 'bg-white border-[#ADB8C2]/40 text-[#343D46]'
                            }`}
                          >
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-[#ADB8C2] shrink-0"
                              style={{ backgroundColor: h.hex }}
                            />
                            <span className="truncate">{h.name}</span>
                          </button>
                        ))
                      : activeConfig.secondaryOptions.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setSpecSecondaryId(s.id)}
                            className={`w-full px-3 py-2 rounded-lg border text-left text-xs font-medium cursor-pointer transition-all ${
                              specSecondaryId === s.id
                                ? 'bg-[#F5F8FA] border-[#45B8E8] font-bold text-[#123B60]'
                                : 'bg-white border-[#ADB8C2]/40 text-[#343D46]'
                            }`}
                          >
                            {s.label}
                          </button>
                        ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#123B60] mb-1">
                  Observações opcionais (cidade, bairro ou detalhes do ambiente)
                </label>
                <input
                  type="text"
                  placeholder="Ex: Umuarama · Bairro Jardim Panorama..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg bg-[#F5F8FA] border border-[#ADB8C2] text-xs text-[#123B60]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl bg-[#45B8E8] hover:bg-[#123B60] text-[#123B60] hover:text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-[0_6px_20px_rgba(69,184,232,0.25)] transition-all cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Configuração adicionada ao Orçamento!</span>
                  </>
                ) : (
                  <>
                    <span>Incluir no Orçamento abaixo*</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <TechnicalDirectiveNotice
                includeImageNote={false}
                specialtySlug={selectedSlug}
                className="pt-1"
              />
            </form>
          </div>
        </div>
      </section>

      {/* Orçador Multi-Itens Integrado */}
      <TechnicalQuoteCart defaultServiceSlug={selectedSlug} sectionId="orcador-simulador" />
    </motion.div>
  );
};

export default SimuladorPage;
