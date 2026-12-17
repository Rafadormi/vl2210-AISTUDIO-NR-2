import React from 'react';
import { SpecialtyPageEngine } from '../../../components/SpecialtyPageEngine';

interface PageProps {
  onNavigate: (route: string) => void;
}

export const FachadasDeVidroPage: React.FC<PageProps> = ({ onNavigate }) => {
  return <SpecialtyPageEngine slug="fachadas-de-vidro" onNavigate={onNavigate} />;
};

export default FachadasDeVidroPage;
