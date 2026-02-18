import i18next from "i18next";

  export const endTime = (time) => {
    switch (time) {
      case "06-00":
        return "06-50"
      case "07-00":
        return "07-50"
      case "08-00":
        return "08-50"
      case "09-00":
        return "09-50"
      case "10-00":
        return "10-50"
      case "11-00":
        return "11-50"
      case "12-00":
        return "12-50"
      case "13-00":
        return "13-50" 
      case "14-00":
        return "14-50"
      case "15-00":
        return "15-50"
      case "16-00":
        return "16-50"
      case "17-00":
        return "17-50"
      case "18-00":
        return "18-50"
      case "19-00":
        return "19-50"
      case "20-00":
        return "20-50"
      case "21-00":
        return "21-50"
      case "22-00":
        return "22-50"              
        
      default:
        break;
    }
  }  
  export const translateCall = (chat) => {
        
    switch (chat) {
    case "video":
      return i18next.t("video_type")
    case "call":
      return i18next.t("audio_type")
    default:
      break;
  }
  }