// Google Apps Script - 구글 시트 자동 저장 스크립트
// 이 코드를 구글 시트에서 "확장 프로그램 → Apps Script"에 복사하세요

function doPost(e) {
  try {
    // 스프레드시트 연결
    var spreadsheet = SpreadsheetApp.openById('1oHN_c22IBW8ITFEVvJwBwGPZB2EOc4qSkM5Hf8Oq2KY');
    var sheet = spreadsheet.getSheetByName('Contact 문의');
    
    // POST 데이터 파싱
    var data = JSON.parse(e.postData.contents);
    
    // 새 행 추가
    sheet.appendRow([
      data.id,
      data.company,
      data.name,
      data.reason,
      data.conversion_type,
      data.current_conversion,
      data.platform,
      data.existing_url,
      data.schedule_confirmed,
      data.phone,
      data.email,
      data.created_at
    ]);
    
    // 성공 응답
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: '데이터가 저장되었습니다.'
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // 에러 응답
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// GET 요청 처리 (테스트용)
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'API is working',
      message: 'Use POST method to submit data'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
