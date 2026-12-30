# 鉄かつぎ走 アプリ版（Capacitor）

ゲーム本体は1つ上のフォルダ（ブラウザ版と同じもの）。ここには iPhone / Android の入れ物だけがある。

- 必要なもの: Node 24以上、iPhone は Mac と Xcode（またはクラウドのビルド）、Android は Android Studio
- 準備: `npm ci && npm run sync`（ゲーム本体を中に入れて、両方の入れ物を更新する）
- 開く: `npx cap open ios` / `npx cap open android`
- アプリの番号: com.socialmediapresents.tetsukatsugi
- 署名の鍵やパスワードは、このフォルダ（公開）に置かないこと
- 対戦のきまりを変えたときだけ index.src.html の NV をふやす。アプリには「新しくしてや」のお知らせが出る
- ストアに出たら index.src.html の STORE にストアのURLを入れる
