import { bilingual } from '../i18n/translations.js'
import { siteConfig } from './siteConfig.js'

export const CURRENT_COMPANY = 'Digiflame Productions'

export const professionalProfile = {
  currentCompany: {
    name: CURRENT_COMPANY,
    url: 'http://www.digiflame.com/',
    period: { en: '24 NOV 2026 — PRESENT', tr: '24 KASIM 2026 — GÜNÜMÜZ' },
  },
  previousCompany: {
    name: 'GeniusPark VFX',
    url: 'https://www.geniuspark.com.tr/',
    period: { en: '2023 — 23 NOV 2026', tr: '2023 — 23 KASIM 2026' },
  },
  instagram: siteConfig.instagram,
  professionalLinks: [
    {
      id: 'linkedin',
      label: 'LINKEDIN',
      name: 'LinkedIn',
      subtitle: bilingual('PROFESSIONAL PROFILE'),
      url: 'https://www.linkedin.com/in/demiralp-demirel-1a6b56309/',
    },
    {
      id: 'imdb',
      label: 'IMDb',
      name: 'IMDb',
      subtitle: bilingual('FILM & TV CREDITS'),
      url: 'https://www.imdb.com/name/nm17748059/',
    },
  ],
}
