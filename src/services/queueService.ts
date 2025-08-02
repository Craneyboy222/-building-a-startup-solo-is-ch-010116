import Queue from 'bull';
import { Logger } from '../utils/logger';

const jobQueue = new Queue('jobQueue');

jobQueue.process(async (job) => {
  try {
    // Process job logic here
    Logger.info(`Processing job: ${job.id}`);
  } catch (error) {
    Logger.error('Error processing job: ', error);
  }
});

export class QueueService {
  static async addJob(data: any) {
    try {
      const job = await jobQueue.add(data);
      Logger.info(`Job added to queue: ${job.id}`);
    } catch (error) {
      Logger.error('Error adding job to queue: ', error);
    }
  }
}
