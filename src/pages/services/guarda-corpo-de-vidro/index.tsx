import React from 'react';
import { SpecialtyPageEngine } from '../../../components/SpecialtyPageEngine';

interface PageProps {
  onNavigate: (route: string) => void;
}

export const GuardaCorpoDeVidroPage: React.FC<PageProps> = ({ onNavigate }) => {
  return <SpecialtyPageEngine slug="guarda-corpo-de-vidro" onNavigate={onNavigate} />;
};

export default GuardaCorpoDeVidroPage;
