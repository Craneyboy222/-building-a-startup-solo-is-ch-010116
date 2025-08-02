#!/bin/bash

set -e

response=$(curl --write-out '%{http_code}' --silent --output /dev/null http://app.example.com/health)

if [ "$response" != "200" ]; then
  echo "Health check failed"
  exit 1
fi

echo "Health check passed"