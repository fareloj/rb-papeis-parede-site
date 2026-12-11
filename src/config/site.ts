import { PUBLIC_SITE_URL } from './seo';

export const SITE_NAME = 'RB Papéis de Parede';
const configuredUrl = import.meta.env.VITE_SITE_URL?.trim().replace(/\/+$/, '');
export const SITE_URL = configuredUrl && configuredUrl !== 'https://rbpapeisdeparede'
  ? configuredUrl
  : PUBLIC_SITE_URL;

