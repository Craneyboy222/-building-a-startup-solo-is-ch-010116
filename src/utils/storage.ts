import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export const uploadToS3 = async (bucket: string, key: string, body: Buffer | string) => {
  try {
    await s3.upload({ Bucket: bucket, Key: key, Body: body }).promise();
  } catch (error) {
    console.error('Error uploading to S3:', error);
  }
};

export const getFromS3 = async (bucket: string, key: string) => {
  try {
    const data = await s3.getObject({ Bucket: bucket, Key: key }).promise();
    return data.Body;
  } catch (error) {
    console.error('Error getting from S3:', error);
    return null;
  }
};
