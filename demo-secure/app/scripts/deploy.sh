#!/bin/sh
set -eu
: "${DEPLOY_TOKEN:?DEPLOY_TOKEN must be provided by the CI environment}"
# The token is read from the environment and is never printed.
echo "Deploying..."
