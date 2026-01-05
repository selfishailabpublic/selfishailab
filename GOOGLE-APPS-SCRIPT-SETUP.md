# Google Apps Script 자동화 설정 가이드

## 🎯 목표

Contact 폼 제출 시 **자동으로 구글 시트에 저장**되도록 설정합니다.

---

## 📋 **1단계: 구글 시트 헤더 추가**

구글 시트의 첫 번째 행(A1~L1)에 다음 내용을 붙여넣으세요:

```
id	company	name	reason	conversion_type	current_conversion	platform	existing_url	schedule_confirmed	phone	email	created_at
```

**구글 시트 링크:**
```
https://docs.google.com/spreadsheets/d/1oHN_c22IBW8ITFEVvJwBwGPZB2EOc4qSkM5Hf8Oq2KY/edit
```

---

## 🔧 **2단계: Google Apps Script 설정**

### 1. Apps Script 열기

1. 구글 시트 열기
2. 상단 메뉴 → **확장 프로그램** → **Apps Script** 클릭
3. 새 프로젝트가 열림

### 2. 코드 붙여넣기

기존 코드를 모두 삭제하고, `google-apps-script.js` 파일의 내용을 복사해서 붙여넣으세요:

```javascript
function doPost(e) {
  try {
    // 스프레드시트 연결
    var sheet = SpreadsheetApp.openById('1oHN_c22IBW8ITFEVvJwBwGPZB2EOc4qSkM5Hf8Oq2KY').getActiveSheet();
    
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

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'API is working',
      message: 'Use POST method to submit data'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

### 3. 저장

- **파일** → **저장** (또는 Ctrl+S)
- 프로젝트 이름: `Selfish AI Lab - Contact Form`

---

## 🚀 **3단계: 웹 앱으로 배포**

### 1. 배포 시작

1. 우측 상단 **배포** 버튼 클릭
2. **새 배포** 선택

### 2. 배포 설정

- **설명**: `Contact Form Submission API`
- **다음 사용자로 실행**: **나** (본인 계정)
- **액세스 권한**: **모든 사용자** (누구나 접근 가능)

### 3. 배포 완료

1. **배포** 버튼 클릭
2. 권한 승인 팝업 → **권한 검토** 클릭
3. 계정 선택 → **고급** → **안전하지 않은 페이지로 이동** 클릭
4. **허용** 클릭

### 4. 웹 앱 URL 복사

배포 완료 후 표시되는 **웹 앱 URL**을 복사하세요!

**예시:**
```
https://script.google.com/macros/s/AKfycbz.../exec
```

이 URL을 메모장에 저장해두세요! (다음 단계에서 사용)

---

## 💻 **4단계: 웹사이트 코드 수정**

웹 앱 URL을 받았으면 `js/main.js` 파일을 수정합니다.

### 수정할 부분:

기존 코드에서 다음 부분을 찾아서:

```javascript
// Submit to Google Sheets
try {
    const GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/...';
    const SHEET_CSV_URL = GOOGLE_SHEET_URL.replace('/edit', '/export?format=csv&gid=0');
```

다음과 같이 변경:

```javascript
// Submit to Google Sheets via Apps Script
try {
    const APPS_SCRIPT_URL = 'YOUR_WEB_APP_URL_HERE'; // ← 여기에 복사한 URL 붙여넣기
    
    // POST request to Apps Script
    const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    
    const result = await response.json();
    
    if (result.success) {
        console.log('✅ 구글 시트에 자동 저장 완료!');
    } else {
        console.error('❌ 저장 실패:', result.error);
    }
```

---

## 🧪 **5단계: 테스트**

### 1. 배포

- 수정된 `js/main.js` 다운로드
- 전체 프로젝트 ZIP 압축
- Cloudflare Pages 배포

### 2. 폼 제출 테스트

1. selfishailab.com 접속
2. Contact 폼 작성 및 제출
3. F12 콘솔에서 `✅ 구글 시트에 자동 저장 완료!` 확인
4. 구글 시트를 열어서 **새 행이 자동으로 추가되었는지** 확인!

---

## 🔄 **최종 데이터 흐름**

```
[사용자 폼 제출]
     ↓
[JavaScript가 Apps Script API 호출] 🚀
     ↓
[Google Apps Script가 시트에 자동 추가] ✅
     ↓
[localStorage에도 백업 저장] 💾
     ↓
[성공 메시지 표시] 🎉
     ↓
[Admin 페이지에서 '새로고침' → 자동 표시] 📊
```

**완전 자동화!** 더 이상 수동으로 복사/붙여넣기 필요 없음!

---

## 🐛 **트러블슈팅**

### 문제: "권한이 없습니다" 오류

**해결:**
1. Apps Script 배포 시 **"액세스 권한"**을 **"모든 사용자"**로 설정했는지 확인
2. 재배포: **배포 관리** → **수정** → 액세스 권한 변경

### 문제: CORS 에러

**해결:**
Apps Script는 자동으로 CORS를 허용하므로 문제없습니다.

### 문제: 데이터가 시트에 안 들어감

**해결:**
1. Apps Script 콘솔에서 **실행 로그** 확인
2. 스프레드시트 ID가 정확한지 확인
3. 시트 첫 번째 행에 헤더가 있는지 확인

---

## 📞 **도움이 필요하시면:**

1. Apps Script 배포 후 받은 **웹 앱 URL**을 알려주세요
2. 제가 `js/main.js` 파일을 자동으로 수정해드리겠습니다!

---

**작성일**: 2024년 12월 9일  
**버전**: 1.0.0
