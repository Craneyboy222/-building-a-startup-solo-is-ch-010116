import Queue from 'bull';

const videoProcessingQueue = new Queue('video-processing');

export const addToQueue = async (jobName: string, data: any) => {
  try {
    await videoProcessingQueue.add(jobName, data);
  } catch (error) {
    console.error('Error adding to queue:', error);
  }
};

videoProcessingQueue.process(async (job) => {
  try {
    console.log(`Processing job ${job.id} with data:`, job.data);
    // Add job processing logic here
  } catch (error) {
    console.error('Error processing job:', error);
  }
});

videoProcessingQueue.on('completed', (job) => {
  console.log(`Job ${job.id} completed successfully.`);
});
