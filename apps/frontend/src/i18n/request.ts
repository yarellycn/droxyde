import {getRequestConfig} from 'next-intl/server';
import { cookies } from 'next/headers';
 

// Cette fonction est utilisée pour configurer les paramètres de la requête pour l'internationalisation (i18n) dans une application Next.js.
// Elle récupère la locale à partir des cookies de la requête, puis importe les messages de traduction correspondants à cette locale. 
// Les messages sont ensuite retournés dans un objet qui peut être utilisé par le fournisseur d'internationalisation pour afficher le contenu dans la langue appropriée.
export default getRequestConfig(async () => {
  const store = await cookies();
  const locale = store.get('locale')?.value || 'en';
 
  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});