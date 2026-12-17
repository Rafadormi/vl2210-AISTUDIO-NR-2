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
  | '06.05'
  | '06.07'
  | '06.08'
  | '06.09'
  | '06.10'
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

      {/* === 06.xx Portas de Vidro === */}
      {modelCode.startsWith('06.') && (
        <g>
          <rect x="44" y="52" width="312" height="198" fill="#FFFFFF" stroke="#343D46" strokeWidth="3" />
          {modelCode === '06.05' ? (
            <>
              <rect x="64" y="64" width="84" height="180" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.5" />
              <polygon points="152,64 252,78 252,232 152,244" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
              <rect x="256" y="64" width="84" height="180" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.5" />
              <rect x="234" y="130" width="6" height="52" rx="3" fill="#123B60" />
              <rect x="164" y="236" width="34" height="10" rx="2" fill="#45B8E8" />
            </>
          ) : modelCode === '06.10' ? (
            <>
              <rect x="52" y="62" width="72" height="182" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.5" />
              <rect x="128" y="62" width="72" height="182" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2" />
              <rect x="204" y="62" width="72" height="182" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2" />
              <rect x="280" y="62" width="72" height="182" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.5" />
              <line x1="50" y1="58" x2="350" y2="58" stroke="#123B60" strokeWidth="6" />
            </>
          ) : (
            <>
              <rect x="56" y="64" width="72" height="180" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.6" />
              <rect x="128" y="64" width="72" height="180" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
              <rect x="200" y="64" width="72" height="180" fill={`url(#glass-${modelCode})`} stroke="#45B8E8" strokeWidth="2.4" />
              <rect x="272" y="64" width="72" height="180" fill={`url(#glass-${modelCode})`} stroke="#123B60" strokeWidth="1.6" />
              <path d="M 186 154 L 154 154 M 214 154 L 246 154" stroke="#123B60" strokeWidth="2.2" />
            </>
          )}
          <text x="200" y="276" textAnchor="middle" fill="#343D46" fontSize="11" fontWeight="600">
            {modelCode === '06.05'
              ? 'GIRO COM MOLA HIDRÁULICA DE PISO · INOX / PRETO'
              : 'ABERTURA MANUAL EM TRILHOS · TEMPERADO 8MM / 10MM'}
          </text>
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
