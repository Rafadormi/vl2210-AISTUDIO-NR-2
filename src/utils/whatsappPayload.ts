import { COMPANY_INFO } from '../domain/companyData';
import { ConsultantOption, QuoteCartItem } from '../domain/types';

export function generateProtocolNumber(): string {
  const year = new Date().getFullYear();
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  const timeSuffix = String(Date.now()).slice(-2);
  return `VL-${year}-${randomPart}${timeSuffix}`;
}

export function buildWhatsappN8nPayload(
  items: QuoteCartItem[],
  _protocolNumber: string,
  customerName?: string,
  customerNeighborhood?: string
): string {
  const itemLines = items.map((item, idx) => {
    const dimBase = `${item.widthMeters.toFixed(2)}m (L) x ${item.heightMeters.toFixed(2)}m (A)`;

    const extraSpecs: string[] = [
      item.model,
      item.glassType,
      `Cor: ${item.glassColor}`,
      `Acabamento: ${item.finishLine}`,
      `Local da obra: ${item.workLocation || 'Umuarama - PR'}`,
      `Ambiente: ${item.environment || 'Interno'}`,
      `Status do vão/obra: ${item.openingStatus || 'Vão acabado e pronto para medição'}`,
      `Desnível > 1,0 m: ${item.hasDropOver1m || 'Não / Não se aplica'}`,
    ].filter(Boolean);

    if (item.quantity > 1) {
      extraSpecs.push(`Qtd: ${item.quantity} peça(s)`);
    } else {
      extraSpecs.push(`Qtd: 1 peça`);
    }

    if (item.notes && item.notes.trim()) {
      extraSpecs.push(`Obs: ${item.notes.trim()}`);
    }

    return `[Item ${idx + 1}: ${item.serviceName} - ${dimBase} - ${extraSpecs.join(' | ')}]`;
  });

  const clientHeader =
    customerName && customerName.trim()
      ? `Cliente: ${customerName.trim()}${customerNeighborhood ? ` (${customerNeighborhood.trim()})` : ''}`
      : customerNeighborhood && customerNeighborhood.trim()
      ? `Local / Bairro: ${customerNeighborhood.trim()}`
      : null;

  const message = [
    `PRÉ-ORÇAMENTO ESTIMATIVO (sujeito à confirmação após medição técnica in loco)`,
    `Olá equipe Vidraçaria Liderança! Gostaria de solicitar um pré-orçamento estimativo para os itens sob medida abaixo:`,
    clientHeader,
    ...itemLines,
    `Aguardo o retorno da equipe para avaliação técnica e agendamento da medição técnica in loco (ABNT NBR 7199:2025).`,
  ]
    .filter(Boolean)
    .join('\n');

  return message;
}

export function buildWhatsappUrl(_consultant: ConsultantOption, payloadText: string): string {
  const targetPhone = COMPANY_INFO.whatsapp.number;
  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(payloadText)}`;
}
