#!/usr/bin/env sh
# EcomNext AI WhatsApp bridge (Mac / Linux). Needs Node.js 20+.
cd "$(dirname "$0")"
[ -z "$ECOMNEXT_URL" ] && printf 'Your EcomNext link: ' && read -r ECOMNEXT_URL
[ -z "$AGENT_INBOUND_TOKEN" ] && printf 'Bridge token (AGENT_INBOUND_TOKEN): ' && read -r AGENT_INBOUND_TOKEN
export ECOMNEXT_URL AGENT_INBOUND_TOKEN
[ -d node_modules ] || npm install --silent
node index.mjs
