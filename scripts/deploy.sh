#!/usr/bin/env sh
# Publica dist/ na branch gh-pages (GitHub Pages).
# Usa o login do gh CLI como credencial do git só durante este comando,
# então não precisa de chave SSH nem de configuração global do git.
set -e

npx astro build

GIT_CONFIG_COUNT=1 \
GIT_CONFIG_KEY_0=credential.https://github.com.helper \
GIT_CONFIG_VALUE_0='!gh auth git-credential' \
npx gh-pages -d dist --nojekyll \
  -u "Deivison Oliveira Costa <112001225+Deivison-Costa@users.noreply.github.com>" \
  -m "deploy: publica o site"
