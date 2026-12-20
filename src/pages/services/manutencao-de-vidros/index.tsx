import React from 'react';
import { SpecialtyPageEngine } from '../../../components/SpecialtyPageEngine';

interface PageProps {
  onNavigate: (route: string) => void;
}

export const ManutencaoDeVidrosPage: React.FC<PageProps> = ({ onNavigate }) => {
  return <SpecialtyPageEngine slug="manutencao-de-vidros" onNavigate={onNavigate} hideSimulator />;
};

export default ManutencaoDeVidrosPage;
