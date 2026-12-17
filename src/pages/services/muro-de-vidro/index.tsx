import React from 'react';
import { SpecialtyPageEngine } from '../../../components/SpecialtyPageEngine';

interface PageProps {
  onNavigate: (route: string) => void;
}

export const MuroDeVidroPage: React.FC<PageProps> = ({ onNavigate }) => {
  return <SpecialtyPageEngine slug="muro-de-vidro" onNavigate={onNavigate} />;
};

export default MuroDeVidroPage;
