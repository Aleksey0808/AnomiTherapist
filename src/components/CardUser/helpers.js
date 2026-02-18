
export const translateDate = (month) => {
    const currentMonth = month.slice(5, 7);
        
          switch (currentMonth) {
          case "01":
            return 'січня'
          case "02":
            return 'лютого'
          case "03":
            return 'березня'
            case "04":
            return 'квітня'
          case "05":
            return 'травня'
          case "06":
            return 'червня'
            case "07":
            return 'липня'
          case "08":
            return 'серпня'
          case "09":
            return 'вересня'
            case "10":
            return 'жовтня'
          case "11":
            return 'листопада'
          case "12":
            return 'грудня'
      
          default:
            break;
        }
  }
  
  export const today = (dateDay) => {
    const currentDate = new Date(); 
    const todayEntry = `${currentDate.getFullYear()}-${currentDate.getMonth()+1}-${currentDate.getDate()}`
    if (dateDay === todayEntry) {
      return 'сьогодні'
    }
    return null
  }
  
  export const translateChat = (chat) => {
        
    switch (chat) {
    case "video":
      return 'Відеодзвінок'
    case "chat":
      return 'Чат'
    case "call":
      return 'Аудіодзвінок'
    default:
      break;
  }
  }