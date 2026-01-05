# 🚀 구글 시트 통합 설정 가이드

## 📋 개요

하나의 구글 시트에 2개의 탭으로 모든 데이터를 관리합니다:
- **탭1: Contact 문의** - Contact 폼 신청 데이터
- **탭2: Portfolio 포트폴리오** - 포트폴리오 작품 데이터

---

## 🔗 구글 시트 URL

```
https://docs.google.com/spreadsheets/d/1oHN_c22IBW8ITFEVvJwBwGPZB2EOc4qSkM5Hf8Oq2KY/edit
```

---

## ⚙️ 1단계: 시트 탭 설정

### 1. 구글 시트 열기

위 URL로 구글 시트를 엽니다.

### 2. 첫 번째 탭 설정 (Contact 문의)

1. 하단의 **"시트1"** 탭을 더블클릭
2. 이름을 **"Contact 문의"**로 변경
3. **A1 셀**에 다음 헤더 붙여넣기:

```
id	company	name	reason	conversion_type	current_conversion	platform	existing_url	schedule_confirmed	phone	email	created_at
```

이렇게 하면 A1~L1까지 12개 컬럼이 자동으로 채워집니다.

### 3. 두 번째 탭 추가 (Portfolio 포트폴리오)

1. 하단의 **"+"** 버튼 클릭하여 새 시트 추가
2. 새 시트 이름을 **"Portfolio 포트폴리오"**로 변경
3. **A1 셀**에 다음 헤더 붙여넣기:

```
id	title	description	video_url	category	tags	display_order	is_visible	created_at
```

이렇게 하면 A1~I1까지 9개 컬럼이 자동으로 채워집니다.

---

## 🌐 2단계: 웹에 게시 (중요!)

포트폴리오 데이터를 웹사이트에서 읽으려면 **웹에 게시**해야 합니다.

### 1. 파일 → 공유 → 웹에 게시

1. 상단 메뉴 → **파일** → **공유** → **웹에 게시** 클릭
2. 팝업창에서 다음 설정:
   - **게시할 항목**: "Portfolio 포트폴리오" 선택
   - **형식**: "쉼표로 구분된 값(.csv)" 선택
3. **게시** 버튼 클릭
4. **게시된 CSV URL**을 복사하세요!

**예시 URL:**
```
https://docs.google.com/spreadsheets/d/e/2PACX-...복잡한문자열.../pub?gid=123456&single=true&output=csv
```

### 2. Portfolio GID 확인

1. 구글 시트에서 **"Portfolio 포트폴리오"** 탭 클릭
2. 브라우저 주소창 URL 확인:
   ```
   https://docs.google.com/spreadsheets/d/1oHN_c22IBW8ITFEVvJwBwGPZB2EOc4qSkM5Hf8Oq2KY/edit#gid=123456789
   ```
3. **`gid=` 뒤의 숫자**가 Portfolio GID입니다! (예: 123456789)

---

## 🔑 3단계: 공유 설정

1. 우측 상단 **"공유"** 버튼 클릭
2. **"링크가 있는 모든 사용자"** 선택
3. 권한: **"뷰어"** (읽기 전용)
4. **완료** 클릭

---

## 💻 4단계: Google Apps Script 설정

### 1. Apps Script 열기

1. 구글 시트 → **확장 프로그램** → **Apps Script**
2. 새 프로젝트가 열림

### 2. 코드 복사

`google-apps-script.js` 파일의 내용을 복사해서 붙여넣으세요:

```javascript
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

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: 'API is working',
      message: 'Use POST method to submit data'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

### 3. 저장 및 배포

1. **파일** → **저장** (Ctrl+S)
2. 프로젝트 이름: **"Selfish AI Lab API"**
3. 우측 상단 **배포** → **새 배포**
4. 설정:
   - **다음 사용자로 실행**: 나
   - **액세스 권한**: 모든 사용자
5. **배포** 클릭 → 권한 승인
6. **웹 앱 URL 복사!** (예: `https://script.google.com/macros/s/AKfycbz.../exec`)

---

## 📊 5단계: 정보 제공

다음 3가지 정보를 알려주세요:

1. ✅ **Apps Script 웹 앱 URL**
   ```
   https://script.google.com/macros/s/AKfycbz.../exec
   ```

2. ✅ **Portfolio 포트폴리오 CSV URL** (웹에 게시 후 받은 URL)
   ```
   https://docs.google.com/spreadsheets/d/e/2PACX-.../pub?gid=123456&single=true&output=csv
   ```

3. ✅ **Portfolio GID** (주소창에서 확인)
   ```
   123456789
   ```

이 3가지 정보를 주시면 제가 코드를 자동으로 업데이트해드립니다!

---

## 🎯 최종 구조

```
구글 시트 (1개)
├── 📝 Contact 문의 (탭1)
│   ├── A1~L1: 헤더 12개
│   ├── Apps Script로 자동 추가
│   └── Admin 페이지에서 조회
│
└── 🎨 Portfolio 포트폴리오 (탭2)
    ├── A1~I1: 헤더 9개
    ├── 직접 추가/수정
    ├── 웹에 게시 (CSV)
    └── 메인/포트폴리오 페이지에 표시
```

---

## ✅ 체크리스트

완료되면 체크해주세요:

- [ ] 구글 시트 첫 번째 탭 이름: "Contact 문의"
- [ ] Contact 문의 탭 A1~L1: 헤더 12개 입력
- [ ] 두 번째 탭 추가 및 이름: "Portfolio 포트폴리오"
- [ ] Portfolio 포트폴리오 탭 A1~I1: 헤더 9개 입력
- [ ] Portfolio 포트폴리오 탭 웹에 게시 (CSV)
- [ ] 공유 설정: 링크가 있는 모든 사용자 - 뷰어
- [ ] Apps Script 코드 복사 및 저장
- [ ] Apps Script 배포 및 웹 앱 URL 복사
- [ ] 3가지 정보 알려주기 (웹 앱 URL, CSV URL, Portfolio GID)

---

## 📞 도움이 필요하시면

스크린샷과 함께 질문해주세요! 😊

---

**작성일**: 2024년 12월 9일  
**버전**: 1.0.0
