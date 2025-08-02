#!/bin/bash

# Build the project
./scripts/build.sh

# Push the Docker container
sudo docker build -t enterprise_app .
sudo docker tag enterprise_app:latest <your-docker-repo>/enterprise_app:latest
sudo docker push <your-docker-repo>/enterprise_app:latest

# Deploy to AWS using ECS CLI
ecs-cli configure --region <your-region> --cluster <your-cluster>
ecs-cli up

# Create a new task definition with the latest image
ecs-cli compose --file docker-compose.yml service up

# Print completion message
echo "Deployment complete."