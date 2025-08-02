#!/bin/bash

# Build the frontend
cd frontend
npm run build
cd ..

# Build the backend
npm run build

# Print completion message
echo "Build complete."