B1000 Alarm / MON Calculator　Ver.0.1.21
MONitimer Ver.0.1.20から分離したGitHub Pages用の一式です。

配置
GitHub Desktopで既存リポジトリを選び、Repository → Show in Explorer。
従来のindex.htmlがある公開フォルダへ、展開したZIPの中身をcalcフォルダごとコピーします。
上位フォルダは増やさず、既存ファイルを上書きしてください。旧版7ファイルから削除するものはありません。
Changesでルートとcalc/を確認し、Commit、Push origin。Pagesへの反映を待ちます。

起動とインストール
時計は従来の公開フォルダのURL、計算機はその直下のcalc/です。
末尾がindex.htmlの場合はその部分をcalc/に置き換えます。
既存の時計は削除せず、オンラインで右上のVer.を押して更新します。
Chromeのサイトデータを消去せず、従来と同じオリジンとプロファイルを使ってください。
新規インストールはAndroid版Chromeで各URLを直接開き、メニューの「ホーム画面に追加」からインストールします。
両方とも初回はオンラインで開いてください。以降の更新ボタンは各アプリ専用です。

電卓
時間電卓から右フリックで普通電卓、左フリックで計算尺。
計算尺から戻るときは拡大窓を右へフリックします。時間入力とリング操作は従来どおりです。

変更ファイル
ルートのindex.html、manifest.webmanifest、sw.js、README.txtを更新。
時計アイコン2枚とMTG_center_offsets.jsonは旧版と同じです。
calc/には専用のindex.html、manifest.webmanifest、sw.js、icon-192.png、icon-512.pngを追加。
各manifestは旧版と同じくidを省略し、それぞれのstart_urlをアプリIDとして使用。
相対指定の起動先とscopeは、各manifestの所在を基準に解決されます。
ルートのService Workerはcalc/を処理せず、各アプリは自分の配下の指定ファイルだけをキャッシュします。

PC版Chromeのローカル検証
旧版更新、ChromeのアプリIDとインストール要件、各アプリのオフライン起動、各更新ボタンを確認。
画面幅360～412 CSS pxで時計・転送・OFF・電卓キーの収まりを確認。
時計描画とBluetoothを含むアラーム処理は正本と一致。模擬機器で645入力、06:45送信、読み戻し、OFFを確認。
電卓の四則・符号・削除・時間加算・画面移動時の状態保持とリング操作を確認。

未確認
実際のPages公開先、Pixel 7・Galaxy S24のホーム画面への追加、既存アプリの表示名の反映、
実機Bluetooth許可の再利用・転送・読み戻し・鳴動。
