export interface Expert {
  _id: string;
  name: string;
  country: string;
  avatar: string;
  category: string;
  specialization: string;
  rate: number;
  reviews: number;
  experience: number;
  amountVisits: number;
  price: number;
  description: string;
  gender: string;
  genderFriendly: true;
  languages: string;
  education: Array<ExpertEducation>;
}
