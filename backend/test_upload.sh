#!/bin/bash

# Authenticate and get token (Learner)
# Assuming CustomJWTAuthentication uses cookie or header. 
# Plan said: curl -X POST -H "Authorization: Bearer <TOKEN>" ...
# Need to login first to get token.

# Login
LOGIN_RESP=$(curl -s -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username": "learner1", "password": "password123"}')

TOKEN=$(echo $LOGIN_RESP | python3 -c "import sys, json; print(json.load(sys.stdin)['access'])")

echo "Token: $TOKEN"

# Create dummy file
echo "This is a test submission." > test_submission.txt

# Get Task ID (Assuming 1 from seed)
TASK_ID=1

# Upload
curl -v -X POST http://localhost:8000/api/submissions/ \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@test_submission.txt" \
  -F "task=$TASK_ID"

echo "\nDone."
