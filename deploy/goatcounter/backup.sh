#!/usr/bin/env bash
# Sauvegarde de la base GoatCounter sans arrêter le service, à lancer chaque jour par cron.
# Les copies restent sur le serveur : les récupérer aussi ailleurs.
set -euo pipefail

root=${GOATCOUNTER_ROOT:-/srv/goatcounter}
kept_days=30
copy=/home/goatcounter/goatcounter-data/backup.sqlite3
target=$root/backups/goatcounter-$(date +%F).sqlite3

compose() { docker compose --file "$root/compose.yaml" "$@"; }

umask 077
mkdir -p "$root/backups"
# VACUUM INTO donne une copie cohérente malgré les écritures en cours. « db query » renvoie 0 même en échec :
# l'ancienne copie est supprimée d'abord, pour que « cp » échoue si la nouvelle manque.
compose exec -T goatcounter rm -f "$copy"
compose exec -T goatcounter goatcounter db query "vacuum into '$copy'" >/dev/null
compose cp "goatcounter:$copy" "$target"
compose exec -T goatcounter rm -f "$copy"
gzip --force "$target"

find "$root/backups" -name 'goatcounter-*.sqlite3.gz' -mtime "+$kept_days" -delete
