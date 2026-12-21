import { Lang } from '@/constant/language';

export type ResumePdf = {
  path: string;
  downloadName: string;
};

export const RESUME_PDF_BY_LANG: Record<Lang, ResumePdf> = {
  [Lang.EN]: {
    path: '/resume-en.pdf',
    downloadName: 'Feng-Lin_Chang_Resume_EN.pdf',
  },
  [Lang.ZHT]: {
    path: '/resume-zh.pdf',
    downloadName: 'Feng-Lin_Chang_Resume_ZHT.pdf',
  },
};
