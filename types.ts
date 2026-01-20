export enum PresetStyle {
  NATURAL = 'Natural',
  WARM = 'Warm',
  COOL = 'Cool',
  MOODY = 'Moody',
  CINEMATIC = 'Cinematic',
  PORTRAIT = 'Portrait',
  LANDSCAPE = 'Landscape'
}

export interface PresetResponse {
  parameters: string;
  style: PresetStyle;
  timestamp: number;
}

export interface UploadedImage {
  file: File;
  previewUrl: string;
  base64: string;
  mimeType: string;
}
