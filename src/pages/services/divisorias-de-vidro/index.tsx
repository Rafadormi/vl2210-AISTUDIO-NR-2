import React from 'react';
import { SpecialtyPageEngine } from '../../../components/SpecialtyPageEngine';

interface PageProps {
  onNavigate: (route: string) => void;
}

export const DivisoriasDeVidroPage: React.FC<PageProps> = ({ onNavigate }) => {
  return <SpecialtyPageEngine slug="divisorias-de-vidro" onNavigate={onNavigate} />;
};

export default DivisoriasDeVidroPage;
