import React from 'react';

export type ModelTechnicalCode =
  | '01.01'
  | '01.04'
  | '01.05'
  | '01.06'
  | '01.12'
  | '01.15'
  | '01.curvo'
  | '06.01'
  | '06.02'
  | '06.03'
  | '06.04'
  | '06.05'
  | '06.06'
  | '06.07'
  | '06.08'
  | '06.09'
  | '06.10'
  | '06.11'
  | '06.12'
  | '06.13'
  | '06.14'
  | '06.15'
  | '11.01'
  | '11.02'
  | '11.03'
  | '14.01'
  | '14.02'
  | '14.04';

interface ModelTechnicalPreviewSvgProps {
  modelCode: ModelTechnicalCode | string;
  title: string;
  className?: string;
}

/**
 * Ilustrações Técnicas Arquitetônicas 4:3 para Cards de Modelos
 * Seguem estritamente a paleta v1.0 (#123B60, #45B8E8, #343D46, #ADB8C2, #F5F8FA).
 */
export const ModelTechnicalPreviewSvg: React.FC<ModelTechnicalPreviewSvgProps> = ({
  modelCode,
  title,
  className = '',
}) => {
  return (
    <svg
      viewBox="0 0 400 300"
      className={`w-full h-full block select-none bg-[#F5F8FA] ${className}`}
      role="img"
      aria-label={`Desenho arquitetônico técnico ${modelCode} — ${title}`}
    >
      <defs>
        <pattern id={`grid-${modelCode}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#ADB8C2" strokeOpacity="0.24" strokeWidth="0.8" />
        </pattern>
        <linearGradient id={`glass-${modelCode}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#45B8E8" stopOpacity="0.34" />
          <stop offset="50%" stopColor="#F5F8FA" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#123B60" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      <rect width="400" height="300" fill="#F5F8FA" />
      <rect width="400" height="300" fill={`url(#grid-${modelCode})`} />

      {/* Código Técnico Discreto no Canto Superior Esquerdo */}
      <g transform="translate(16, 14)">
        <rect x="0" y="0" width="70" height="22" rx="4" fill="#123B60" />
        <text x="35" y="15" textAnchor="middle" fill="#F5F8FA" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          {modelCode}
        </text>
      </g>

      {/* === 01.01 Box Padrão Correr 8mm === */}
      {modelCode === '01.01' && (
        <g>
          <rect x="44" y="54" width="312" height="196" fill="#FFFFFF" stroke="#ADB8C2" strokeWidth="2" />
          <rect x="52" y="66" width="296" height="14" fill="#123B60" />
          <rect x="56" y="80" width="144" height="162" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="2" />
          <rect x="196" y="80" width="148" height="162" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.5" />
          <rect x="328" y="142" width="6" height="38" rx="3" fill="#123B60" />
          <path d="M 278 160 L 236 160 M 244 154 L 236 160 L 244 166" stroke="#123B60" strokeWidth="2" fill="none" />
          <text x="200" y="274" textAnchor="middle" fill="#343D46" fontSize="11" fontWeight="600">
            TRILHO EMBUTIDO ALUMÍNIO · 1 FIXO + 1 CORRER
          </text>
        </g>
      )}

      {/* === 01.04 Box Elegance (Roldanas Aparentes) === */}
      {modelCode === '01.04' && (
        <g>
          <rect x="44" y="54" width="312" height="196" fill="#FFFFFF" stroke="#ADB8C2" strokeWidth="2" />
          <line x1="50" y1="74" x2="350" y2="74" stroke="#343D46" strokeWidth="6" strokeLinecap="round" />
          <rect x="58" y="80" width="142" height="162" fill={`url(#glass-${modelCode})`} stroke="#343D46" strokeWidth="1.8" />
          <rect x="196" y="80" width="146" height="162" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.5" />
          <circle cx="222" cy="74" r="11" fill="#ADB8C2" stroke="#123B60" strokeWidth="2.5" />
          <circle cx="222" cy="74" r="3.5" fill="#45B8E8" />
          <circle cx="318" cy="74" r="11" fill="#ADB8C2" stroke="#123B60" strokeWidth="2.5" />
          <circle cx="318" cy="74" r="3.5" fill="#45B8E8" />
          <rect x="326" y="142" width="6" height="36" rx="3" fill="#123B60" />
          <text x="200" y="274" textAnchor="middle" fill="#343D46" fontSize="11" fontWeight="600">
            ROLDANA MACIÇA INOX 304 SOBRE TUBO ESTRUTURAL
          </text>
        </g>
      )}

      {/* === 01.05 Box de Canto (Em L 90°) === */}
      {modelCode === '01.05' && (
        <g>
          <polygon points="56,56 200,82 200,224 56,246" fill="#FFFFFF" stroke="#ADB8C2" strokeWidth="1.5" />
          <polygon points="200,82 344,56 344,246 200,224" fill="#FFFFFF" stroke="#ADB8C2" strokeWidth="1.5" />
          <polygon points="84,74 142,84 142,232 84,242" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.8" />
          <polygon points="142,84 198,94 198,242 142,232" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
          <polygon points="202,94 258,84 258,232 202,242" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
          <polygon points="258,84 316,74 316,242 258,232" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.8" />
          <polyline points="84,74 200,94 316,74" fill="none" stroke="#123B60" strokeWidth="5" />
          <text x="200" y="274" textAnchor="middle" fill="#343D46" fontSize="11" fontWeight="600">
            QUINA 90° EM L · 2 FIXOS + 2 FOLHAS NO VÉRTICE
          </text>
        </g>
      )}

      {/* === 01.06 Box Articulado (Camarão) === */}
      {modelCode === '01.06' && (
        <g>
          <rect x="64" y="54" width="272" height="196" fill="#FFFFFF" stroke="#ADB8C2" strokeWidth="2" />
          <rect x="74" y="64" width="252" height="10" fill="#123B60" />
          <polygon points="78,74 172,92 172,248 78,242" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.2" />
          <polygon points="172,92 262,74 262,242 172,248" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.2" />
          <rect x="167" y="108" width="10" height="16" rx="2" fill="#123B60" />
          <rect x="167" y="198" width="10" height="16" rx="2" fill="#123B60" />
          <path d="M 278 158 L 106 158 M 114 152 L 106 158 L 114 164" stroke="#123B60" strokeWidth="2" strokeDasharray="4 3" fill="none" />
          <text x="200" y="274" textAnchor="middle" fill="#343D46" fontSize="11" fontWeight="600">
            DOBRA PANTOGRÁFICA EM V · ATÉ 90% DE PASSAGEM
          </text>
        </g>
      )}

      {/* === 01.12 Box Piso ao Teto (Thermal) === */}
      {modelCode === '01.12' && (
        <g>
          <rect x="48" y="42" width="304" height="214" fill="#FFFFFF" stroke="#ADB8C2" strokeWidth="2" />
          <rect x="48" y="42" width="304" height="12" fill="#343D46" />
          <rect x="64" y="54" width="136" height="196" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="2" />
          <rect x="198" y="54" width="138" height="196" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.5" />
          <circle cx="132" cy="112" r="24" fill="#45B8E8" fillOpacity="0.16" />
          <circle cx="164" cy="98" r="18" fill="#45B8E8" fillOpacity="0.22" />
          <text x="200" y="278" textAnchor="middle" fill="#343D46" fontSize="11" fontWeight="600">
            FECHAMENTO ATÉ A LAJE / GESSO · RETENÇÃO DE VAPOR
          </text>
        </g>
      )}

      {/* === 01.15 Box Walk-in / Painel Fixo === */}
      {modelCode === '01.15' && (
        <g>
          <rect x="44" y="54" width="312" height="196" fill="#FFFFFF" stroke="#ADB8C2" strokeWidth="2" />
          <rect x="60" y="64" width="166" height="182" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.5" />
          <rect x="56" y="64" width="6" height="184" fill="#123B60" />
          <rect x="56" y="242" width="174" height="6" fill="#123B60" />
          <path d="M 252 155 L 324 155 M 315 148 L 324 155 L 315 162" stroke="#123B60" strokeWidth="2.4" fill="none" />
          <text x="288" y="138" textAnchor="middle" fill="#123B60" fontSize="11" fontWeight="700">
            ENTRADA LIVRE
          </text>
          <text x="200" y="274" textAnchor="middle" fill="#343D46" fontSize="11" fontWeight="600">
            PAINEL FIXO ESTRUTURAL · SEM TRILHO OU PORTA
          </text>
        </g>
      )}

      {/* === 01.curvo Box Curvo === */}
      {modelCode === '01.curvo' && (
        <g>
          <rect x="44" y="54" width="312" height="196" fill="#FFFFFF" stroke="#ADB8C2" strokeWidth="2" />
          <path d="M 88 76 Q 200 108 312 76" fill="none" stroke="#123B60" strokeWidth="6" />
          <path d="M 88 76 Q 144 92 200 94 L 200 242 Q 144 238 88 224 Z" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="2" />
          <path d="M 200 94 Q 256 92 312 76 L 312 224 Q 256 238 200 242 Z" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
          <text x="200" y="274" textAnchor="middle" fill="#343D46" fontSize="11" fontWeight="600">
            VIDRO TEMPERADO CURVO TERMOFORMADO · RAIO CONTÍNUO
          </text>
        </g>
      )}

      {/* === 06.xx Portas de Vidro (06.01 a 06.15) === */}
      {modelCode.startsWith('06.') && (
        <g>
          {/* Vão estrutural base */}
          <rect x="40" y="50" width="320" height="198" fill="#FFFFFF" stroke="#343D46" strokeWidth="2.6" />
          <line x1="28" y1="248" x2="372" y2="248" stroke="#343D46" strokeWidth="2" />

          {/* 06.01: Correr Convencional 2 Folhas (1F + 1M ou 2M) */}
          {modelCode === '06.01' && (
            <>
              <rect x="46" y="56" width="308" height="9" fill="#123B60" />
              <rect x="48" y="65" width="152" height="179" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.6" />
              <rect x="200" y="65" width="152" height="179" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
              <rect x="210" y="138" width="5" height="36" rx="2" fill="#123B60" />
              <path d="M 294 156 L 246 156 M 254 150 L 246 156 L 254 162" stroke="#123B60" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              <text x="124" y="159" textAnchor="middle" fill="#123B60" fontSize="10" fontWeight="700">FIXO</text>
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                CORRER 2 FOLHAS (1F + 1M OU 2M) · ATÉ ~50% DO VÃO
              </text>
            </>
          )}

          {/* 06.02: Correr Convencional 3 Folhas (2F + 1M central) */}
          {modelCode === '06.02' && (
            <>
              <rect x="46" y="56" width="308" height="9" fill="#123B60" />
              <rect x="48" y="65" width="100" height="179" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.5" />
              <rect x="148" y="65" width="104" height="179" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
              <rect x="252" y="65" width="100" height="179" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.5" />
              <path d="M 178 156 L 222 156 M 186 150 L 178 156 L 186 162 M 214 150 L 222 156 L 214 162" stroke="#123B60" strokeWidth="2" fill="none" strokeLinecap="round" />
              <text x="98" y="159" textAnchor="middle" fill="#123B60" fontSize="9.5" fontWeight="700">FIXO</text>
              <text x="302" y="159" textAnchor="middle" fill="#123B60" fontSize="9.5" fontWeight="700">FIXO</text>
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                CORRER 3 FOLHAS (2F + 1M CENTRAL) · ENTRADA SIMÉTRICA
              </text>
            </>
          )}

          {/* 06.03: Correr Convencional 4 Folhas Abertura Central (2F + 2M) */}
          {modelCode === '06.03' && (
            <>
              <rect x="46" y="56" width="308" height="9" fill="#123B60" />
              <rect x="48" y="65" width="76" height="179" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.5" />
              <rect x="124" y="65" width="76" height="179" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.3" />
              <rect x="200" y="65" width="76" height="179" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.3" />
              <rect x="276" y="65" width="76" height="179" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.5" />
              <path d="M 182 156 L 142 156 M 150 150 L 142 156 L 150 162" stroke="#123B60" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M 218 156 L 258 156 M 250 150 L 258 156 L 250 162" stroke="#123B60" strokeWidth="2" fill="none" strokeLinecap="round" />
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                CORRER 4 FOLHAS ABERTURA CENTRAL (2F + 2M)
              </text>
            </>
          )}

          {/* 06.04: Correr 6 Folhas para Grandes Vãos */}
          {modelCode === '06.04' && (
            <>
              <rect x="44" y="54" width="312" height="11" fill="#123B60" />
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const isMobile = i >= 1 && i <= 4;
                return (
                  <rect
                    key={i}
                    x={48 + i * 50.6}
                    y="65"
                    width="49.5"
                    height="179"
                    fill={`url(#glass-${modelCode})`}
                    stroke={isMobile ? '#45B8E8' : '#123B60'}
                    strokeWidth={isMobile ? '2.1' : '1.4'}
                  />
                );
              })}
              <path d="M 188 156 L 116 156 M 124 150 L 116 156 L 124 162" stroke="#123B60" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M 212 156 L 284 156 M 276 150 L 284 156 L 276 162" stroke="#123B60" strokeWidth="2" fill="none" strokeLinecap="round" />
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                CORRER 6 FOLHAS GRANDES VÃOS · 2 OU 3 TRILHOS (NBR 6123)
              </text>
            </>
          )}

          {/* 06.05: Correr Telescópica / Multi-Trilhos */}
          {modelCode === '06.05' && (
            <>
              <rect x="44" y="54" width="312" height="12" fill="#123B60" />
              <line x1="48" y1="58" x2="352" y2="58" stroke="#45B8E8" strokeWidth="1" />
              <line x1="48" y1="62" x2="352" y2="62" stroke="#ADB8C2" strokeWidth="1" />
              <rect x="48" y="66" width="96" height="178" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.6" />
              <rect x="128" y="69" width="106" height="175" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.1" />
              <rect x="224" y="72" width="128" height="172" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
              <path d="M 322 146 L 118 146 M 126 140 L 118 146 L 126 152" stroke="#123B60" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              <path d="M 214 166 L 118 166 M 126 160 L 118 166 L 126 172" stroke="#45B8E8" strokeWidth="2" fill="none" strokeLinecap="round" />
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                TELESCÓPICA MULTI-TRILHOS · ATÉ ~70%+ DE PASSAGEM ÚTIL
              </text>
            </>
          )}

          {/* 06.06: Correr sobre Parede sem Fixo de Vidro */}
          {modelCode === '06.06' && (
            <>
              {/* Parede lateral à esquerda */}
              <rect x="40" y="50" width="150" height="198" fill="#ADB8C2" fillOpacity="0.28" stroke="#ADB8C2" strokeWidth="1.2" />
              <line x1="190" y1="50" x2="190" y2="248" stroke="#343D46" strokeWidth="2.5" />
              <rect x="46" y="58" width="308" height="10" fill="#123B60" />
              {/* Folha correndo sobre a parede */}
              <rect x="148" y="68" width="144" height="176" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.5" />
              <rect x="276" y="138" width="5" height="36" rx="2" fill="#123B60" />
              <path d="M 228 156 L 106 156 M 114 150 L 106 156 L 114 162" stroke="#123B60" strokeWidth="2.2" strokeDasharray="5 3" fill="none" />
              <text x="108" y="114" textAnchor="middle" fill="#343D46" fontSize="9.5" fontWeight="700">ALVENARIA</text>
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                CORRER SOBRE PAREDE SEM FIXO (0F + 1M OU 0F + 2M)
              </text>
            </>
          )}

          {/* 06.07: Correr com Roldana Aparente (Roll Door) */}
          {modelCode === '06.07' && (
            <>
              <line x1="46" y1="70" x2="354" y2="70" stroke="#343D46" strokeWidth="6" strokeLinecap="round" />
              <rect x="52" y="76" width="146" height="168" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.6" />
              <rect x="196" y="76" width="152" height="168" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.5" />
              <circle cx="226" cy="70" r="11" fill="#ADB8C2" stroke="#123B60" strokeWidth="2.4" />
              <circle cx="226" cy="70" r="3.5" fill="#45B8E8" />
              <circle cx="318" cy="70" r="11" fill="#ADB8C2" stroke="#123B60" strokeWidth="2.4" />
              <circle cx="318" cy="70" r="3.5" fill="#45B8E8" />
              <rect x="330" y="138" width="5" height="38" rx="2" fill="#123B60" />
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                ROLDANA APARENTE INOX (ROLL DOOR) · PISO CONTÍNUO
              </text>
            </>
          )}

          {/* 06.08: Deslizante-Giratória 90° / Parede Móvel Suspensa (HSW) */}
          {modelCode === '06.08' && (
            <>
              <rect x="44" y="54" width="312" height="10" fill="#123B60" />
              {/* Painéis empilhando 90° no canto esquerdo */}
              <polygon points="54,64 78,76 78,244 54,238" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.8" />
              <polygon points="82,64 106,76 106,244 82,238" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.8" />
              <rect x="128" y="64" width="72" height="178" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.2" />
              <rect x="204" y="64" width="72" height="178" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.2" />
              <rect x="280" y="64" width="72" height="178" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.2" />
              <path d="M 276 156 L 116 156 Q 94 156 94 182" stroke="#123B60" strokeWidth="2.2" fill="none" strokeDasharray="4 3" />
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                PAREDE MÓVEL SUSPENSA HSW 90° · SEM TRILHO NO PISO
              </text>
            </>
          )}

          {/* 06.09: Abrir / Giro 90° (1 ou 2 folhas) */}
          {modelCode === '06.09' && (
            <>
              <rect x="82" y="60" width="236" height="186" fill="#F5F8FA" stroke="#ADB8C2" strokeWidth="1.2" />
              <polygon points="84,60 184,74 184,234 84,246" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
              <polygon points="316,60 216,74 216,234 316,246" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
              {/* Dobradiças laterais */}
              <rect x="78" y="88" width="9" height="16" rx="2" fill="#123B60" />
              <rect x="78" y="204" width="9" height="16" rx="2" fill="#123B60" />
              <rect x="313" y="88" width="9" height="16" rx="2" fill="#123B60" />
              <rect x="313" y="204" width="9" height="16" rx="2" fill="#123B60" />
              <path d="M 118 242 A 64 64 0 0 1 182 200" fill="none" stroke="#123B60" strokeDasharray="4 3" strokeWidth="1.8" />
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                ABRIR / GIRO 90° · DOBRADIÇAS LATERAIS (1 OU 2 FOLHAS)
              </text>
            </>
          )}

          {/* 06.10: Pivotante (eixo deslocado ou central) */}
          {modelCode === '06.10' && (
            <>
              <rect x="56" y="60" width="78" height="186" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.5" />
              <polygon points="140,60 258,76 258,230 140,246" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.5" />
              <rect x="266" y="60" width="78" height="186" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.5" />
              {/* Eixo vertical deslocado + pinos */}
              <line x1="166" y1="54" x2="166" y2="250" stroke="#123B60" strokeDasharray="5 3" strokeWidth="1.8" />
              <circle cx="166" cy="60" r="4.5" fill="#123B60" />
              <circle cx="166" cy="244" r="4.5" fill="#123B60" />
              <rect x="238" y="122" width="6" height="62" rx="3" fill="#123B60" />
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                PIVOTANTE EIXO DESLOCADO · PINOS SUPERIOR E INFERIOR
              </text>
            </>
          )}

          {/* 06.11: Vai-e-Vem / Giro Bidirecional 180° */}
          {modelCode === '06.11' && (
            <>
              <rect x="64" y="60" width="68" height="186" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.4" />
              <rect x="136" y="60" width="128" height="186" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
              <rect x="268" y="60" width="68" height="186" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.4" />
              {/* Mola hidráulica de piso + arco bidirecional */}
              <rect x="142" y="236" width="38" height="10" rx="2" fill="#123B60" />
              <path d="M 192 140 C 228 124, 246 144, 232 162" fill="none" stroke="#123B60" strokeWidth="2" />
              <path d="M 208 176 C 172 192, 154 172, 168 154" fill="none" stroke="#45B8E8" strokeWidth="2" />
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                VAI-E-VEM BIDIRECIONAL 180° · MOLA HIDRÁULICA DE PISO
              </text>
            </>
          )}

          {/* 06.12: Articulada / Camarão / Sanfonada */}
          {modelCode === '06.12' && (
            <>
              <rect x="44" y="54" width="312" height="10" fill="#123B60" />
              <polygon points="52,64 114,82 114,244 52,238" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.1" />
              <polygon points="114,82 176,64 176,238 114,244" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.1" />
              <polygon points="176,64 238,82 238,244 176,238" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.1" />
              <polygon points="238,82 300,64 300,238 238,244" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.1" />
              {[114, 176, 238].map((x) => (
                <g key={x}>
                  <rect x={x - 3} y="102" width="6" height="14" rx="1.5" fill="#123B60" />
                  <rect x={x - 3} y="198" width="6" height="14" rx="1.5" fill="#123B60" />
                </g>
              ))}
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                ARTICULADA / CAMARÃO / SANFONADA (2 A 8+ FOLHAS)
              </text>
            </>
          )}

          {/* 06.13: Osciloparalela (1F + 1M) */}
          {modelCode === '06.13' && (
            <>
              <rect x="48" y="60" width="150" height="184" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.8" />
              {/* Folha móvel com projeção superior de ventilação + seta paralela */}
              <polygon points="200,72 350,60 350,244 200,244" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.5" />
              <line x1="200" y1="60" x2="350" y2="60" stroke="#ADB8C2" strokeDasharray="4 3" strokeWidth="1.5" />
              <path d="M 294 156 L 236 156 M 244 150 L 236 156 L 244 162" stroke="#123B60" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              <path d="M 275 88 L 275 68 M 269 74 L 275 68 L 281 74" stroke="#45B8E8" strokeWidth="2" fill="none" strokeLinecap="round" />
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                OSCILOPARALELA (1F + 1M) · TOMBAR + CORRER PARALELO
              </text>
            </>
          )}

          {/* 06.14: Porta em ACM com Visor / Persiana Integrada */}
          {modelCode === '06.14' && (
            <>
              {/* Esquerda: Folha ACM com visor vertical */}
              <rect x="54" y="60" width="136" height="186" fill="#343D46" stroke="#123B60" strokeWidth="2" />
              <rect x="74" y="76" width="26" height="154" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2" />
              <rect x="166" y="120" width="5" height="64" rx="2.5" fill="#ADB8C2" />
              {/* Direita: Caixilho com persiana integrada */}
              <rect x="210" y="60" width="136" height="186" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="2" />
              {[76, 90, 104, 118, 132, 146, 160].map((y) => (
                <line key={y} x1="216" y1={y} x2="340" y2={y} stroke="#123B60" strokeOpacity="0.45" strokeWidth="2.5" />
              ))}
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                PORTA EM ACM C/ VISOR · PORTA C/ PERSIANA INTEGRADA
              </text>
            </>
          )}

          {/* 06.15: Portas Automáticas Deslizantes e Giratórias */}
          {modelCode === '06.15' && (
            <>
              {/* Cabeçote motorizado + sensor */}
              <rect x="44" y="52" width="312" height="22" fill="#123B60" />
              <rect x="176" y="57" width="48" height="10" rx="5" fill="#45B8E8" />
              {/* Ondas do sensor de presença */}
              <path d="M 186 78 Q 200 88 214 78" fill="none" stroke="#45B8E8" strokeWidth="1.6" />
              <path d="M 178 86 Q 200 100 222 86" fill="none" stroke="#45B8E8" strokeOpacity="0.65" strokeWidth="1.4" />
              <rect x="48" y="74" width="76" height="170" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.5" />
              <rect x="124" y="74" width="76" height="170" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
              <rect x="200" y="74" width="76" height="170" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
              <rect x="276" y="74" width="76" height="170" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.5" />
              <path d="M 182 162 L 142 162 M 150 156 L 142 162 L 150 168" stroke="#123B60" strokeWidth="2" fill="none" />
              <path d="M 218 162 L 258 162 M 250 156 L 258 162 L 250 168" stroke="#123B60" strokeWidth="2" fill="none" />
              <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="10.5" fontWeight="600">
                PORTAS AUTOMÁTICAS DESLIZANTES E GIRATÓRIAS · SENSOR
              </text>
            </>
          )}
        </g>
      )}

      {/* === 11.xx Fachadas de Vidro === */}
      {modelCode.startsWith('11.') && (
        <g>
          <rect x="44" y="48" width="312" height="204" fill="#123B60" rx="4" />
          {[0, 1, 2, 3].map((c) => (
            <g key={c}>
              <rect
                x={54 + c * 74}
                y="58"
                width="68"
                height="184"
                fill={`url(#glass-${modelCode})`}
                stroke={modelCode === '11.01' ? '#45B8E8' : '#ADB8C2'}
                strokeWidth={modelCode === '11.02' ? '3' : '1.4'}
              />
              {modelCode === '11.03' && (
                <>
                  <circle cx={58 + c * 74} cy="78" r="3.5" fill="#F5F8FA" />
                  <circle cx={58 + c * 74} cy="222" r="3.5" fill="#F5F8FA" />
                </>
              )}
            </g>
          ))}
          {modelCode === '11.01' && (
            <rect x="128" y="96" width="68" height="46" fill="#45B8E8" fillOpacity="0.38" stroke="#F5F8FA" strokeWidth="1.5" />
          )}
          <text x="200" y="278" textAnchor="middle" fill="#343D46" fontSize="11" fontWeight="600">
            {modelCode === '11.03'
              ? 'SPIDER GLASS · ARANHAS EM AÇO INOX 304'
              : modelCode === '11.02'
                ? 'STRUCTURAL GLAZING · PERFIS ESTRUTURAIS'
                : 'PELE DE VIDRO · CONTROLE SOLAR & JUNTA SECA'}
          </text>
        </g>
      )}

      {/* === 14.xx & 15.xx Muros de Vidro e ACM === */}
      {(modelCode.startsWith('14.') || modelCode.startsWith('15.')) && (
        <g>
          <rect x="44" y="182" width="312" height="58" fill="#343D46" rx="2" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={62 + i * 94}
                y="72"
                width="86"
                height="110"
                fill={`url(#glass-${modelCode})`}
                stroke="#45B8E8"
                strokeWidth="2"
              />
              {modelCode === '14.04' ? (
                <>
                  <rect x={74 + i * 94} y="168" width="12" height="18" rx="2" fill="#ADB8C2" stroke="#123B60" />
                  <rect x={122 + i * 94} y="168" width="12" height="18" rx="2" fill="#ADB8C2" stroke="#123B60" />
                </>
              ) : modelCode === '14.01' ? (
                <rect x={54 + i * 94} y="68" width="8" height="122" fill="#123B60" />
              ) : null}
            </g>
          ))}
          {modelCode === '14.01' && <rect x="336" y="68" width="8" height="122" fill="#123B60" />}
          {modelCode === '14.02' && <rect x="54" y="172" width="292" height="12" fill="#123B60" />}
          <text x="200" y="274" textAnchor="middle" fill="#343D46" fontSize="11" fontWeight="600">
            {modelCode === '14.04'
              ? 'TORRES MACIÇAS INOX 304 · ESCOAMENTO LIVRE'
              : modelCode === '14.02'
                ? 'PERFIL U EMBUTIDO NA MURETA · VISUAL INFINITO'
                : 'COLUNAS DE ALUMÍNIO · CHUMBAMENTO ESTRUTURAL'}
          </text>
        </g>
      )}
    </svg>
  );
};
