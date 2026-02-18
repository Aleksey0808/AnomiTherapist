import { useTranslation } from "react-i18next";

import i18n from "i18next";

export const translateDate = (month) => {
    const currentMonth = month.slice(5, 7);
        
          switch (currentMonth) {
          case "01":
            return i18n.t('january')
          case "02":
            return i18n.t('february')
          case "03":
            return i18n.t('march')
            case "04":
            return i18n.t('april')
          case "05":
            return i18n.t('may')
          case "06":
            return i18n.t('june')
            case "07":
            return i18n.t('july')
          case "08":
            return i18n.t('august')
          case "09":
            return i18n.t('september')
            case "10":
            return i18n.t('october')
          case "11":
            return i18n.t('november')
          case "12":
            return i18n.t('december')
      
          default:
            break;
        }
  }
  
  export const today = (dateDay) => {
    const currentDate = new Date(); 
    const todayEntry = `${currentDate.getFullYear()}-${currentDate.getMonth()+1}-${currentDate.getDate()}`
    if (dateDay === todayEntry) {
      return t('today')
    }
    return null
  }
  
  export const translateChat = (chat) => {
        
    switch (chat) {
    case "video":
      return i18n.t('communicationType_video')
    case "chat":
      return i18n.t('communicationType_chat')
    case "call":
      return i18n.t('communicationType_call')
    default:
      break;
  }
  }
  