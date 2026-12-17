import React from 'react';
import { SpecialtyPageEngine } from '../../../components/SpecialtyPageEngine';

interface PageProps {
  onNavigate: (route: string) => void;
}

export const JanelasETrocaDeVidroPage: React.FC<PageProps> = ({ onNavigate }) => {
  return <SpecialtyPageEngine slug="janelas-e-troca-de-vidro" onNavigate={onNavigate} />;
};

export default JanelasETrocaDeVidroPage;
