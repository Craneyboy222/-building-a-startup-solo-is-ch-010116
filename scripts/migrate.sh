#!/bin/bash

# Run database migrations
npx sequelize-cli db:migrate --url "postgres://postgres@localhost:5432/enterprise_app"

# Print completion message
echo "Database migrations complete."