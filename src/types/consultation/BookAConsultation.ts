import { ConsultationUser } from "./ConsultationUser";

export interface BookAConsultation {
  date: {
    day: string;
    time: string;
  };
  communicationType: string;
  userInfo: ConsultationUser;
}
