import React from 'react';
import { SpecialtyPageEngine } from '../../../components/SpecialtyPageEngine';

interface PageProps {
  onNavigate: (route: string) => void;
}

export const EsquadriasDeAluminioPage: React.FC<PageProps> = ({ onNavigate }) => {
  return <SpecialtyPageEngine slug="esquadrias-de-aluminio" onNavigate={onNavigate} />;
};

export default EsquadriasDeAluminioPage;
