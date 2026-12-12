// 天気の設定（地域を変えるときは、このファイルだけを書き換えます）
// name   : 画面に出す地域名
// office : 気象庁の「府県予報区」コード（予報データの取得先）
// area   : 気象庁の「一次細分区域」コード（その中のどの地域の予報を使うか）
// link   : 地域名を押したときに開く気象庁のページ
export const weatherSetting = {
  name: "東京",
  office: "130000",
  area: "130010",
  link: "https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=130000"
};
