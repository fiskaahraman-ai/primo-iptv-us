// Content pages served by app/[slug]/page.js (part A: product pages, part B: topic and legal pages).
import { pagesA } from './pages-a.js';
import { pagesB } from './pages-b.js';

export const pages = { ...pagesA, ...pagesB };
