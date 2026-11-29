#!/bin/sh
# Azure App Service start: database migrations, demo data, then the API (port 4000)
# and the website (Azure's PORT) in one service. Run with: sh azure-start.sh
set -e
cd "$(dirname "$0")"
bin() { node -e "console.log(require.resolve(process.argv[1], { paths: [process.argv[2]] }))" "$1" "$2"; }
PRISMA=$(bin prisma/build/index.js apps/api)
TSX=$(bin tsx/cli apps/api)
NEXT=$(bin next/dist/bin/next apps/web)
cd apps/api
node "$PRISMA" migrate deploy
node "$TSX" prisma/seed.ts
API_PORT=4000 node dist/main &
cd ../web
exec node "$NEXT" start -p "${PORT:-8080}"
