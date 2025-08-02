import { Review } from '../models/Review';
import { DatabaseError } from '../errors/DatabaseError';
import { Logger } from '../utils/Logger';

export class ReviewService {
  async addReview(reviewData: any) {
    try {
      const review = await Review.create(reviewData);
      return review;
    } catch (error) {
      Logger.error('Error adding review:', error);
      throw new DatabaseError('Unable to add review');
    }
  }

  async getReviewsByProductId(productId: string) {
    try {
      const reviews = await Review.findAll({ where: { productId } });
      return reviews;
    } catch (error) {
      Logger.error('Error fetching reviews:', error);
      throw new DatabaseError('Unable to fetch reviews');
    }
  }
}