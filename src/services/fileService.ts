import AWS from 'aws-sdk';
import { Logger } from '../utils/logger';

const s3 = new AWS.S3();

export class FileService {
  static async uploadFile(file: Express.Multer.File) {
    try {
      const params = {
        Bucket: 'your-bucket-name',
        Key: file.filename,
        Body: file.buffer
      };
      const uploadResult = await s3.upload(params).promise();
      Logger.info(`File uploaded successfully: ${uploadResult.Location}`);
      return uploadResult.Location;
    } catch (error) {
      Logger.error('Error uploading file: ', error);
      throw new Error('File upload error');
    }
  }
}
