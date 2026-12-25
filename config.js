// 매뉴얼 설정. Apps Script를 배포한 뒤 API_URL에 Web app URL(…/exec)을 붙여 넣으세요.
// API_URL이 비어 있으면 data/seed.js의 초안을 보여 주는 미리보기 모드로 열립니다.
window.MANUAL_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbxDFAzz8MAQM_DAbON1R98CXKil92gp21NMK96Jc6Kask_zBeeusdcfN25e4HnJgLv3Kw/exec",
  OWNERS: ["전융", "한혜림/허규성", "조다슬", "조수안"],
  SOURCES: ["Sam's Club", "Costco", "한인마트/Pan Asia", "Aldi/Trader Joe's", "교회", "Green Pasture", "집"],
  // 조달 장소를 고르면 담당이 자동으로 정해진다.
  SOURCE_OWNERS: { "Sam's Club": "전융", "교회": "전융", "Costco": "한혜림/허규성", "한인마트/Pan Asia": "한혜림/허규성" }
};
