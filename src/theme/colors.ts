export type AtlasTheme = {
  background: string;
  surface: string;
  panel: string;
  panelHover: string;
  border: string;
  primary: string;
  secondary: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
  text: string;
  textMuted: string;
  mapOcean: string;
  mapLand: string;
  shadow: string;
};

export const atlasLight: AtlasTheme = {
  background: '#EEF3F8',
  surface: '#F8FAFC',
  panel: '#FFFFFF',
  panelHover: '#F4F7FB',
  border: '#D7E0EA',
  primary: '#2563EB',
  secondary: '#5B6EF5',
  success: '#16A34A',
  warning: '#F59E0B',
  danger: '#DC2626',
  info: '#06B6D4',
  text: '#17212E',
  textMuted: '#64748B',
  mapOcean: '#D9EAF8',
  mapLand: '#EEF2F6',
  shadow: 'rgba(15,23,42,0.08)',
};

export const atlasDark: AtlasTheme = {
  background: '#0F172A',
  surface: '#172235',
  panel: '#1D2B3F',
  panelHover: '#243449',
  border: '#334155',
  primary: '#4F8CFF',
  secondary: '#7C83FF',
  success: '#4ADE80',
  warning: '#FBBF24',
  danger: '#F87171',
  info: '#38BDF8',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  mapOcean: '#20324C',
  mapLand: '#2B3E58',
  shadow: 'rgba(0,0,0,0.45)',
};
