import { Category } from '../models/Category';
import { DatabaseError } from '../errors/DatabaseError';
import { Logger } from '../utils/Logger';

export class CategoryService {
  async createCategory(categoryData: any) {
    try {
      const category = await Category.create(categoryData);
      return category;
    } catch (error) {
      Logger.error('Error creating category:', error);
      throw new DatabaseError('Unable to create category');
    }
  }

  async getCategoryById(categoryId: string) {
    try {
      const category = await Category.findByPk(categoryId);
      if (!category) throw new Error('Category not found');
      return category;
    } catch (error) {
      Logger.error('Error fetching category:', error);
      throw new DatabaseError('Unable to fetch category data');
    }
  }
}