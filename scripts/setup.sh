#!/bin/bash

# Update package lists
sudo apt-get update

# Install necessary packages
sudo apt-get install -y nodejs npm postgresql postgresql-contrib

# Install Node.js dependencies
npm install

# Set up PostgreSQL database
sudo -u postgres psql -c "CREATE DATABASE enterprise_app;"

# Run database migrations
./scripts/migrate.sh

# Seed the database
./scripts/seed.sh

# Build the project
./scripts/build.sh

# Print completion message
echo "Setup complete."