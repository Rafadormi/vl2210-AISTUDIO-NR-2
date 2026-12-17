import React from 'react';
import { SpecialtyPageEngine } from '../../../components/SpecialtyPageEngine';

interface PageProps {
  onNavigate: (route: string) => void;
}

export const VidroTemperadoPage: React.FC<PageProps> = ({ onNavigate }) => {
  return <SpecialtyPageEngine slug="vidro-temperado" onNavigate={onNavigate} />;
};

export default VidroTemperadoPage;
