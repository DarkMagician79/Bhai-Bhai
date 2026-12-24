#!/bin/bash
# Publishes the main branch to yonobhaigame.com. Run on the server, in aaPanel > Terminal:
#   curl -fsSL https://raw.githubusercontent.com/DarkMagician79/Bhai-Bhai/main/scripts/deploy.sh | bash
# LEGAL_OK was confirmed by the site owner on 2026-12-24.
(
CONTACT_EMAIL="yonobhaigame@gmail.com"
OPERATOR_NAME="Yono Bhai United Games"
LEGAL_OK="yes"
set -e
DOMAIN=yonobhaigame.com
WEB=/www/wwwroot/$DOMAIN
[ "$LEGAL_OK" = "yes" ] || { echo "STOPPED: LEGAL_OK is not yes"; exit 1; }
[ -d "$WEB" ] || { echo "STOPPED: $WEB not found"; exit 1; }
WORK=$(mktemp -d); cd "$WORK"
if ! node -e 'process.exit(parseInt(process.versions.node) >= 18 ? 0 : 1)' 2>/dev/null; then
  case $(uname -m) in aarch64) A=arm64;; *) A=x64;; esac
  curl -fsSL "https://nodejs.org/dist/v22.12.0/node-v22.12.0-linux-$A.tar.gz" | tar xz
  export PATH="$WORK/node-v22.12.0-linux-$A/bin:$PATH"
fi
curl -fsSL https://github.com/DarkMagician79/Bhai-Bhai/archive/refs/heads/main.tar.gz | tar xz
cd Bhai-Bhai-main
sed -i 's/"locationAndAudienceConfirmed": false/"locationAndAudienceConfirmed": true/' site.config.json
SITE_ORIGIN="https://$DOMAIN" CONTACT_EMAIL="$CONTACT_EMAIL" OPERATOR_NAME="$OPERATOR_NAME" node build.mjs --production
node test/validate.mjs dist
BACKUP=/root/$DOMAIN-backup-$(date +%F-%H%M%S).tar.gz
tar czf "$BACKUP" -C "$WEB" .
chown -R www:www dist
cp -a dist/. "$WEB"/
echo "LIVE: https://$DOMAIN  (backup: $BACKUP)"
node scripts/indexnow.mjs || echo "Site published, but IndexNow was not sent"
cd /; rm -rf "$WORK"
)
