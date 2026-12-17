import React from 'react';
import { SpecialtyPageEngine } from '../../../components/SpecialtyPageEngine';

interface PageProps {
  onNavigate: (route: string) => void;
}

export const EspelhosSobMedidaPage: React.FC<PageProps> = ({ onNavigate }) => {
  return <SpecialtyPageEngine slug="espelhos-sob-medida" onNavigate={onNavigate} />;
};

export default EspelhosSobMedidaPage;
