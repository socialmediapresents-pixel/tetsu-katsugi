#!/bin/bash
# アプリの番号を Apple に登録し、署名用のプロファイルを用意する。何回動かしても同じ結果になる
set -euo pipefail
NAME="tetsukatsugi codemagic"
pick() { python3 -c '
import json,sys
t=sys.stdin.read().strip(); d=json.loads(t) if t else []
d=d if isinstance(d,list) else [d]
print(" ".join(x["id"] for x in d))'; }

ID=$(app-store-connect bundle-ids list --bundle-id-identifier "$BUNDLE_ID" --strict-match-identifier --json | pick)
if [ -z "$ID" ]; then
  echo "アプリの番号を登録します: $BUNDLE_ID"
  ID=$(app-store-connect bundle-ids create "$BUNDLE_ID" --name "tetsukatsugi" --platform IOS --json | pick)
fi
ID=${ID%% *}

APP=$(app-store-connect apps list --bundle-id-identifier "$BUNDLE_ID" --strict-match-identifier --json | pick)
if [ -z "$APP" ]; then
  echo "=================================================="
  echo "番号の登録はできました。次は App Store Connect で"
  echo "「＋」→「新規アプリ」を作ってから、もう一度ビルドしてください"
  echo "バンドルID: $BUNDLE_ID"
  echo "=================================================="
  exit 1
fi

P=$(app-store-connect profiles list --type IOS_APP_STORE --state ACTIVE --name "$NAME" --save --json | pick)
if [ -z "$P" ]; then
  CERTS=$(app-store-connect certificates list --profile-type IOS_APP_STORE --json | pick)
  [ -n "$CERTS" ] || { echo "配信用の証明書が見つかりません"; exit 1; }
  # shellcheck disable=SC2086
  app-store-connect profiles create "$ID" --certificate-ids $CERTS --type IOS_APP_STORE --name "$NAME" --save
fi
echo "署名の準備ができました"
