import { ConsultationDetails } from "./ConsultationDetails";
import { ConsultationExpert } from "./ConsultationExpert";
import { ConsultationUser } from "./ConsultationUser";

export interface Consultation {
  _userId: string;
  _id: string;
  callTokens: {
    userToken: string;
  };
  user: {
    _id: string;
    name: string;
    avatar: string;
    rating: number;
  };
  date: {
    day: string;
    time: string;
  };
  userInfo: ConsultationUser;
  communicationType: string;
  createdAt: string;
  updatedAt: string;
  details: {
    isReschedule: ConsultationDetails;
    isCancel: ConsultationDetails;
    isFinish: ConsultationDetails;
    isFailed: ConsultationDetails;
    isApproved: ConsultationDetails;
  };
}
