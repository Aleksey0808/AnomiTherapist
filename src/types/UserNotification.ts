interface UserNotification {
  _id: string;
  _userId: string;
  details: {
    expert: {
      firstName: string;
      lastName: string;
    };
    date: string;
  };
  code: string;
  systemNotification: {
    title: string;
    text: string;
    language: string;
  };
  new: boolean;
  createdAt: string;
  updatedAt: string;
}
