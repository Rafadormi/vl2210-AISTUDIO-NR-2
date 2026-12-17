import React from 'react';
import { SpecialtyPageEngine } from '../../../components/SpecialtyPageEngine';

interface PageProps {
  onNavigate: (route: string) => void;
}

export const RevestimentoAcmPage: React.FC<PageProps> = ({ onNavigate }) => {
  return <SpecialtyPageEngine slug="revestimento-acm" onNavigate={onNavigate} />;
};

export default RevestimentoAcmPage;
