#!/usr/bin/env bash
set -euo pipefail

cd "$HOME/bridgefunds"
exec 9>.deploy.lock
flock 9

test -s .env || { echo 'Configure ~/bridgefunds/.env before deploying.' >&2; exit 1; }
export IMAGE_REPO="${1:?Missing image repository}"
export IMAGE_TAG="${2:?Missing release tag}"

compose=(docker compose --env-file .env -f incoming/compose.yaml --project-directory "$PWD")
"${compose[@]}" pull
"${compose[@]}" up -d --wait db
"${compose[@]}" run --rm --no-deps backend python manage.py check --deploy --fail-level ERROR
"${compose[@]}" run --rm --no-deps backend python manage.py migrate --noinput
install -m 644 incoming/Caddyfile Caddyfile
"${compose[@]}" up -d --wait --remove-orphans
printf 'IMAGE_REPO=%s\nIMAGE_TAG=%s\n' "$IMAGE_REPO" "$IMAGE_TAG" > .release.env
"${compose[@]}" ps
