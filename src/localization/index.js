import i18n from 'i18next';
import { initReactI18next } from "react-i18next";
import { LANGUAGES_CODES } from '../constants/localization'
import ukUa from './translations/uk-ua';



const initLocalization = () => {
    return i18n
        .use(initReactI18next)
        .init({
            debug: true,
            initImmediate: false,
            preload: [
                LANGUAGES_CODES.UK_UA
            ],
            fallbacckLng: LANGUAGES_CODES.UK_UA,
            lng: LANGUAGES_CODES.UK_UA,
            resources: {
                [LANGUAGES_CODES.UK_UA]: {translation: ukUa}
            },
            interpolation: {
                escapeValue: false,
            },
            simplifyPluralSuffix: false
        });

}

export { initLocalization }