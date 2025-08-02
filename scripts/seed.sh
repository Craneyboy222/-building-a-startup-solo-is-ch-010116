#!/bin/bash

# Seed the database
npx sequelize-cli db:seed:all --url "postgres://postgres@localhost:5432/enterprise_app"

# Print completion message
echo "Database seeding complete."