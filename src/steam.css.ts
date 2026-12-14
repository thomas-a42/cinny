// Dark theme inspired by classic desktop game chat clients.
import { createTheme } from '@vanilla-extract/css';
import { color, config } from 'folds';

const surface = (c: string, hover: string, active: string, line: string) => ({
  Container: c,
  ContainerHover: hover,
  ContainerActive: active,
  ContainerLine: line,
  OnContainer: '#DCDEDF',
});

const accent = (main: string, onMain: string, container: string, onContainer: string) => ({
  Main: main,
  MainHover: `color-mix(in srgb, ${main} 88%, white)`,
  MainActive: `color-mix(in srgb, ${main} 80%, white)`,
  MainLine: main,
  OnMain: onMain,
  Container: container,
  ContainerHover: `color-mix(in srgb, ${container} 90%, white)`,
  ContainerActive: `color-mix(in srgb, ${container} 82%, white)`,
  ContainerLine: `color-mix(in srgb, ${container} 70%, white)`,
  OnContainer: onContainer,
});

export const steamColors = createTheme(color, {
  Background: surface('#23262B', '#2C3035', '#383C43', '#15171A'),
  Surface: surface('#1B1D21', '#25282D', '#31353B', '#2E3136'),
  SurfaceVariant: surface('#2B2E34', '#34383F', '#3D424A', '#3F444C'),
  Primary: accent('#57CBDE', '#0E1B20', '#1F4350', '#C6EEF5'),
  Secondary: accent('#C6C9CC', '#1B1D21', '#3D424A', '#DCDEDF'),
  Success: accent('#90BA3C', '#14200A', '#35451B', '#DCEBB9'),
  Warning: accent('#D9A94E', '#2A1E08', '#4F3D19', '#F5E2BC'),
  Critical: accent('#E06A6A', '#2B0D0D', '#552525', '#F6D3D3'),
  Other: {
    FocusRing: 'rgba(87, 203, 222, 0.6)',
    Shadow: 'rgba(0, 0, 0, 0.8)',
    Overlay: 'rgba(0, 0, 0, 0.75)',
  },
});

export const steamRadii = createTheme(config.radii, {
  R0: '0',
  R300: '0',
  R400: '0',
  R500: '0',
  Round: '0',
  Pill: '0',
});
