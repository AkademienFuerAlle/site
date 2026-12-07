#!/usr/bin/env bash
set -euo pipefail

: "${DEPLOY_HOST:?}" "${DEPLOY_USER:?}" "${DEPLOY_SSH_KEY:?}" "${DEPLOY_KNOWN_HOSTS:?}"
[[ $GITHUB_RUN_ID =~ ^[0-9]+$ && $GITHUB_RUN_ATTEMPT =~ ^[0-9]+$ ]]
[[ -s dist/index.html && -s dist/verein/index.html ]]

# GitHub-hosted runners are ephemeral. Keep the identity scoped to this host.
umask 077
ssh_dir=$(mktemp -d)
trap 'rm -rf "$ssh_dir"' EXIT
printf '%s\n' "$DEPLOY_SSH_KEY" > "$ssh_dir/key"
printf '%s\n' "$DEPLOY_KNOWN_HOSTS" > "$ssh_dir/known_hosts"
cat > "$ssh_dir/config" <<CONFIG
Host anfa-publish
  HostName $DEPLOY_HOST
  User $DEPLOY_USER
  IdentityFile $ssh_dir/key
  UserKnownHostsFile $ssh_dir/known_hosts
  StrictHostKeyChecking yes
  BatchMode yes
  IdentitiesOnly yes
CONFIG
release="releases/$GITHUB_RUN_ID-$GITHUB_RUN_ATTEMPT"
ssh -F "$ssh_dir/config" anfa-publish "mkdir -p anfa-site/$release"
rsync -rt -e "ssh -F $ssh_dir/config" dist/ "anfa-publish:anfa-site/$release/"
# Only point the web server at the new directory after the upload succeeds.
ssh -F "$ssh_dir/config" anfa-publish \
  "cd anfa-site && ln -s '$release' 'next-$GITHUB_RUN_ID-$GITHUB_RUN_ATTEMPT' && mv -Tf 'next-$GITHUB_RUN_ID-$GITHUB_RUN_ATTEMPT' current"
