export interface User {
  _id: string;
  email: string;
  country: string;
  verify: boolean;
  avatar: string | null;
  name: string;
  createdAt: string;
  updatedAt: string;
  birthDate: string;
  gender: string;
  phone: string;
  lastName: string;
  userInfo: {
    fullName: string;
    age: string;
    gender: string;
    problem: string;
    problemDescription: string;
  };
}
