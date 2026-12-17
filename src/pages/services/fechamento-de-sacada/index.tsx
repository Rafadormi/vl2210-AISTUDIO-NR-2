import React from 'react';
import { SpecialtyPageEngine } from '../../../components/SpecialtyPageEngine';

interface PageProps {
  onNavigate: (route: string) => void;
}

export const FechamentoDeSacadaPage: React.FC<PageProps> = ({ onNavigate }) => {
  return <SpecialtyPageEngine slug="fechamento-de-sacada" onNavigate={onNavigate} />;
};

export default FechamentoDeSacadaPage;
