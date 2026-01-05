# 구글 시트 연동 설정 가이드

## 📋 개요

Contact 폼의 신청 데이터를 구글 시트에 자동으로 저장하고, Admin 페이지에서 실시간으로 불러오는 시스템입니다.

## 🔗 구글 시트 URL

```
https://docs.google.com/spreadsheets/d/1oHN_c22IBW8ITFEVvJwBwGPZB2EOc4qSkM5Hf8Oq2KY/edit
```

---

## ⚙️ 초기 설정 (필수)

### 1단계: 구글 시트 헤더 추가

구글 시트의 **첫 번째 행(A1~L1)**에 다음 컬럼명을 정확히 입력하세요:

| A | B | C | D | E | F | G | H | I | J | K | L |
|---|---|---|---|---|---|---|---|---|---|---|---|
| id | company | name | reason | conversion_type | current_conversion | platform | existing_url | schedule_confirmed | phone | email | created_at |

**복사용 텍스트:**
```
id	company	name	reason	conversion_type	current_conversion	platform	existing_url	schedule_confirmed	phone	email	created_at
```

> 💡 **Tip**: 위 텍스트를 복사하여 구글 시트 A1 셀에 붙여넣으면 탭으로 구분되어 자동으로 각 열에 입력됩니다.

---

### 2단계: 공유 설정 확인

1. 구글 시트 우측 상단 **"공유"** 버튼 클릭
2. **"링크가 있는 모든 사용자"** 선택
3. 권한: **"뷰어"** (읽기 전용)으로 설정
   - Admin 페이지는 읽기만 하므로 '뷰어'면 충분합니다
   - 직접 편집하려면 '편집자' 권한도 가능

---

## 📊 컬럼 설명

| 컬럼명 | 설명 | 예시 |
|--------|------|------|
| `id` | 고유 식별자 | `inquiry_1733750400000` |
| `company` | 회사명(브랜드명) | `셀피시 AI 랩` |
| `name` | 담당자 성함과 직책 | `김철수 대리` |
| `reason` | 리뉴얼 하려는 이유 | `전환율 향상을 위해` |
| `conversion_type` | 기대하는 전환 (중복 선택) | `회원 가입, 문의하기` |
| `current_conversion` | 현재 전환율 | `2-5%` |
| `platform` | 발행 플랫폼 | `쿠팡` |
| `existing_url` | 기존 상세페이지 URL | `https://example.com` |
| `schedule_confirmed` | 일정 확인 동의 | `on` |
| `phone` | 연락처 | `010-1234-5678` |
| `email` | 이메일 | `contact@example.com` |
| `created_at` | 신청일시 (ISO 8601) | `2024-12-09T10:30:00.000Z` |

---

## 🔄 데이터 흐름

```
[사용자 폼 제출]
     ↓
[localStorage 백업 저장]
     ↓
[관리자가 수동으로 구글 시트에 추가]
     ↓
[Admin 페이지에서 '새로고침' 클릭]
     ↓
[구글 시트 CSV 자동 파싱]
     ↓
[Admin 페이지 테이블에 표시]
```

---

## 💾 데이터 추가 방법

### 방법 1: 수동 입력 (현재)

1. 사용자가 Contact 폼 제출
2. Admin 페이지 → **"localStorage 확인"** 버튼 클릭
3. 브라우저 콘솔(F12)에서 백업된 데이터 확인
4. 구글 시트에 새 행 추가하여 데이터 입력
5. Admin 페이지에서 **"새로고침"** 버튼 클릭하여 최신 데이터 로드

### 방법 2: Google Apps Script 자동화 (선택)

구글 시트에서 **도구 → Apps Script** 메뉴를 통해 자동화 스크립트를 작성할 수 있습니다.

**예시 코드:**
```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  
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
  
  return ContentService.createTextOutput(JSON.stringify({success: true}));
}
```

이후 **웹 앱으로 배포**하여 엔드포인트 URL을 받고, `js/main.js`의 Contact 폼 제출 부분에 해당 URL로 POST 요청을 보내면 자동화됩니다.

---

## 🛠️ Admin 페이지 사용법

### 1. 로그인
- URL: `https://selfishailab.com/admin.html`
- 비밀번호: `vjsznftprwhk`

### 2. 문의 내역 확인
1. **"구글 시트 열기"** 버튼 클릭 → 원본 데이터 확인
2. **"새로고침"** 버튼 클릭 → 구글 시트에서 최신 데이터 자동 로드
3. **"localStorage 확인"** 버튼 클릭 → 백업 데이터 확인 (디버깅용)

### 3. 상세 내역 보기
- 각 행의 **"상세보기"** 버튼 클릭
- 모달 팝업에서 전체 신청 정보 확인
- **"전화하기"** / **"이메일 보내기"** 버튼으로 즉시 연락 가능

---

## 🐛 트러블슈팅

### 문제: Admin 페이지에 데이터가 안 보여요
**해결:**
1. 구글 시트 첫 번째 행에 헤더가 정확히 입력되었는지 확인
2. 구글 시트 공유 설정이 "링크가 있는 모든 사용자"로 되어 있는지 확인
3. Admin 페이지에서 "새로고침" 버튼 클릭
4. 브라우저 콘솔(F12) 열어서 에러 메시지 확인

### 문제: CSV 파싱 오류 발생
**해결:**
1. 셀 내용에 쉼표(,)가 있으면 큰따옴표("")로 감싸기
2. 셀 내용에 줄바꿈이 있으면 제거하거나 큰따옴표로 감싸기
3. 헤더 행이 정확히 첫 번째 행(A1~L1)에 있는지 확인

### 문제: localStorage에만 데이터가 있고 구글 시트에 없어요
**해결:**
1. Admin 페이지 → "localStorage 확인" 버튼 클릭
2. 콘솔에서 출력된 데이터 복사
3. 구글 시트에 수동으로 행 추가
4. "새로고침" 버튼으로 확인

---

## 📈 향후 개선 사항

- [ ] Google Apps Script를 통한 완전 자동화
- [ ] 구글 시트 → Admin 페이지 실시간 동기화
- [ ] Admin 페이지에서 직접 상태 변경 기능
- [ ] 이메일 알림 시스템 연동

---

## 📞 문의

설정 중 문제가 발생하면:
- **이메일**: contact@selfishai.kr
- **Admin 페이지**: F12 콘솔 스크린샷과 함께 문의

---

**작성일**: 2024년 12월 9일  
**버전**: 1.0.0  
**작성자**: Selfish AI Lab
