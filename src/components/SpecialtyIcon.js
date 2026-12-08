import React from 'react';
import { FontAwesome } from '@expo/vector-icons';

export function getSpecialtyIcon(name = '') {
  const normalizedName = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  if (normalizedName.includes('cardio')) return 'heartbeat';
  if (normalizedName.includes('derma')) return 'leaf';
  if (normalizedName.includes('pedi')) return 'child';
  if (normalizedName.includes('gine')) return 'venus';
  if (normalizedName.includes('trauma')) return 'medkit';
  return 'stethoscope';
}

export default function SpecialtyIcon({ name, size = 18, color = '#1769C2' }) {
  return <FontAwesome name={getSpecialtyIcon(name)} size={size} color={color} />;
}
