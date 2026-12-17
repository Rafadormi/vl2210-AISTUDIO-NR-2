import React from 'react';
import { SpecialtyPageEngine } from '../../../components/SpecialtyPageEngine';

interface PageProps {
  onNavigate: (route: string) => void;
}

export const PortasDeVidroPage: React.FC<PageProps> = ({ onNavigate }) => {
  return <SpecialtyPageEngine slug="portas-de-vidro" onNavigate={onNavigate} />;
};

export default PortasDeVidroPage;
