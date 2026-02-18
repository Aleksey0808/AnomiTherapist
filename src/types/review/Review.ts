import { ReviewAuthor } from "./ReviewAuthor";
import { ReviewDate } from "./ReviewDate";

export interface Review {
  _id: string;
  review: {
    description: string;
    rating: number;
    createdAt: ReviewDate;
    updatedAt: ReviewDate;
  };
  user: ReviewAuthor;
}
