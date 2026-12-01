// Doit rester le premier import de app.js : applique la langue de contenu avant tout rendu.
import { applyContentLocale, readLocale } from './i18n.js';

export const ACTIVE_LOCALE = readLocale();
applyContentLocale(ACTIVE_LOCALE);
if (typeof document !== 'undefined') document.documentElement.lang = ACTIVE_LOCALE;
