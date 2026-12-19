import { Fraunces, Manrope, Rubik_Spray_Paint } from 'next/font/google';

export const display = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
export const text = Manrope({ subsets: ['latin'], variable: '--font-text', display: 'swap' });
export const brand = Rubik_Spray_Paint({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-brand',
  display: 'swap',
});

export const fontClasses = `${display.variable} ${text.variable} ${brand.variable}`;
