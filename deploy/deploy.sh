#!/usr/bin/env bash
# Déploie une image sur le serveur, et revient à la précédente si elle ne démarre pas.
#
#   deploy.sh preprod <sha>      déployer ce commit, ou y revenir
#   deploy.sh preprod            redémarrer l'image en place, après une modification du .env
#
# GitHub Actions l'appelle en SSH, par une clé limitée à ce script : la commande demandée
# arrive alors dans SSH_ORIGINAL_COMMAND et ne doit jamais être évaluée.
set -euo pipefail

root=${PORTFOLIO_ROOT:-/srv/portfolio}
image=ghcr.io/lino004/portfolio
kept_images=5

read -r site tag extra <<<"${SSH_ORIGINAL_COMMAND:-$*}" || true
case $site in
  production) port=8081 ;;
  preprod) port=8082 ;;
  *) echo 'Usage : deploy.sh production|preprod [sha]' >&2; exit 2 ;;
esac

dir=$root/$site
current=$(cat "$dir/image-tag" 2>/dev/null || true)
tag=${tag:-$current}
if [[ -n $extra || ! $tag =~ ^[0-9a-f]{40}$ ]]; then
  echo 'Le sha attendu est celui du commit, en 40 caractères' >&2
  exit 2
fi

exec 9>"$dir/.lock"
flock 9

compose() {
  IMAGE_TAG=$1 HOST_PORT=$port docker compose \
    --project-name "portfolio-$site" --project-directory "$dir" --file "$root/compose.yaml" "${@:2}"
}

compose "$tag" pull --quiet --policy missing
if ! compose "$tag" up --detach --wait --wait-timeout 60; then
  compose "$tag" logs --tail 30 >&2
  if [[ -n $current && $current != "$tag" ]]; then
    echo "Échec de $tag : retour à $current" >&2
    compose "$current" up --detach --wait --wait-timeout 60
  fi
  exit 1
fi
echo "$tag" >"$dir/image-tag"
echo "$site : $tag en ligne"

# Les plus récentes d'abord. Docker refuse de supprimer une image utilisée par un conteneur.
docker image ls "$image" --format '{{.Repository}}:{{.Tag}}' | tail -n "+$((kept_images + 1))" |
  while read -r old; do docker image rm "$old" >/dev/null 2>&1 || true; done
