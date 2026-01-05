# 🚀 배포 체크리스트 - 최종 완료!

## ✅ 모든 설정 완료!

축하합니다! 구글 시트 통합 및 자동화가 완료되었습니다! 🎉

---

## 📊 최종 구성

### 🔗 구글 시트 (1개로 통합)
```
https://docs.google.com/spreadsheets/d/1oHN_c22IBW8ITFEVvJwBwGPZB2EOc4qSkM5Hf8Oq2KY/edit
```

#### 📝 탭1: "Contact 문의"
- **헤더 (A1~L1)**: 12개 컬럼
- **데이터 저장**: Apps Script 자동 추가
- **용도**: Contact 폼 신청 내역

#### 🎨 탭2: "Portfolio 포트폴리오"
- **헤더 (A1~I1)**: 9개 컬럼
- **데이터 저장**: 직접 추가/수정
- **CSV URL**: `https://docs.google.com/spreadsheets/d/e/2PACX-1vQH2S0WOBBEtdjI0JZ_vfvtKpgNyX3QMxKHQch6F-K7J4cEoJv1KphJ0jgfgCNGlWdKkUH8ZX586Uf5/pub?gid=1753428385&single=true&output=csv`
- **GID**: `1753428385`

### 🤖 Apps Script API
```
https://script.google.com/macros/s/AKfycbyQ2rq0XfUf0sRl3noZCdyFJWfKXEQMkto8qzbNU83NYZAUIuVy8wKCunTeqr0EQieu/exec
```

---

## 📦 배포할 파일 목록

다음 파일들을 다운로드하세요:

### ✅ 필수 파일
- `index.html` (캐시 버전 v6)
- `admin.html` (Contact/Portfolio 통합)
- `js/main.js` (Apps Script 연동)
- `js/portfolio-data.js` (Portfolio CSV URL 업데이트)

### 📚 문서 파일 (선택)
- `README.md` (프로젝트 전체 문서)
- `SETUP-INSTRUCTIONS.md` (구글 시트 설정 가이드)
- `DEPLOYMENT-CHECKLIST.md` (이 파일)
- `google-apps-script.js` (Apps Script 코드 백업)

### 🎨 기존 파일 (그대로 유지)
- `portfolio.html`
- `announcements.html`
- `js/portfolio.js`
- `js/announcements.js`
- `assets/` 폴더 전체

---

## 🔄 데이터 흐름

### 📝 Contact 문의 (완전 자동화!)
```
[사용자 폼 제출]
     ↓
[Apps Script API 호출] 🚀
     ↓
[구글 시트 "Contact 문의" 탭에 자동 추가] ✅
     ↓
[localStorage에도 백업 저장] 💾
     ↓
[성공 메시지 표시] 🎉
     ↓
[Admin 페이지 → "새로고침" 클릭 → 자동 표시] 📊
```

### 🎨 Portfolio 포트폴리오
```
[구글 시트에서 직접 추가/수정]
     ↓
[자동으로 웹에 게시 (CSV)]
     ↓
[메인 페이지/포트폴리오 페이지 자동 로드] 📺
     ↓
[Admin 페이지 → "새로고침" 버튼으로 최신 데이터 확인]
```

---

## 🧪 배포 후 테스트 순서

### 1️⃣ Contact 폼 테스트

1. **메인 페이지 접속**
   ```
   selfishailab.com
   ```

2. **F12 콘솔 열기**

3. **Contact 폼 작성 및 제출**
   - 모든 필수 항목 입력
   - "신청하기" 버튼 클릭

4. **콘솔 확인**
   ```
   🚀 Form submitted!
   📤 Submitting to Google Sheets via Apps Script...
   ✅ Saved to localStorage (backup)
   🎉 Form submitted to Google Sheets!
   ✅ 구글 시트에 자동 저장 완료!
   ```

5. **구글 시트 확인**
   - "Contact 문의" 탭 열기
   - 새 행이 자동으로 추가되었는지 확인!

6. **Admin 페이지 확인**
   ```
   selfishailab.com/admin.html
   ```
   - 비밀번호: `vjsznftprwhk`
   - "새로고침" 버튼 클릭
   - 테이블에 신청 내역 표시 확인!

---

### 2️⃣ Portfolio 테스트

1. **구글 시트 "Portfolio 포트폴리오" 탭 열기**

2. **테스트 포트폴리오 추가**
   ```
   A2: portfolio_001
   B2: 테스트 제목
   C2: 테스트 설명
   D2: https://www.youtube.com/watch?v=dQw4w9WgXcQ
   E2: 애니메이션
   F2: 테스트, 샘플
   G2: 1
   H2: TRUE
   I2: 2024-12-09T10:00:00Z
   ```

3. **메인 페이지 새로고침**
   ```
   selfishailab.com
   ```
   - Portfolio 섹션에 새 항목이 표시되는지 확인

4. **Admin 페이지 확인**
   ```
   selfishailab.com/admin.html
   ```
   - "포트폴리오 관리" 탭
   - "새로고침 (Sheets 동기화)" 버튼 클릭
   - 테스트 포트폴리오가 표시되는지 확인

---

## 🎯 배포 체크리스트

### ✅ 배포 전
- [ ] `index.html` 다운로드 (v6)
- [ ] `admin.html` 다운로드
- [ ] `js/main.js` 다운로드
- [ ] `js/portfolio-data.js` 다운로드
- [ ] 전체 프로젝트 구조 유지 확인
- [ ] ZIP 파일 생성

### ✅ 배포 후
- [ ] Cloudflare Pages 업로드
- [ ] 배포 완료 대기 (1-2분)
- [ ] 브라우저 캐시 삭제 (Ctrl+Shift+Delete)
- [ ] 강력 새로고침 (Ctrl+Shift+R)

### ✅ 테스트
- [ ] Contact 폼 제출 테스트
- [ ] F12 콘솔에서 성공 로그 확인
- [ ] 구글 시트 "Contact 문의" 탭에 데이터 추가 확인
- [ ] Admin 페이지에서 신청 내역 확인
- [ ] Portfolio 추가 테스트 (구글 시트)
- [ ] 메인 페이지 Portfolio 섹션 표시 확인
- [ ] Admin 페이지 Portfolio 관리 확인

---

## 🐛 트러블슈팅

### 문제: Contact 폼 제출 시 구글 시트에 데이터가 안 들어감

**해결:**
1. F12 콘솔 확인 - Apps Script 에러 확인
2. Apps Script 배포 URL이 정확한지 확인
3. Apps Script 권한이 승인되었는지 확인
4. localStorage에는 백업되었는지 확인 (Admin → "localStorage 확인")

### 문제: Portfolio가 메인 페이지에 안 보임

**해결:**
1. 구글 시트 "Portfolio 포트폴리오" 탭 확인
2. `is_visible` 컬럼이 `TRUE`인지 확인
3. CSV 웹 게시가 활성화되었는지 확인
4. 브라우저 캐시 삭제 후 재시도

### 문제: Admin 페이지에서 데이터 안 보임

**해결:**
1. "새로고침" 버튼 클릭
2. F12 콘솔에서 에러 확인
3. 구글 시트 공유 설정 확인 (링크가 있는 모든 사용자 - 뷰어)

---

## 🎉 완료!

모든 설정이 완료되었습니다!

### 📊 주요 기능
- ✅ Contact 폼 → 구글 시트 자동 저장
- ✅ Portfolio → 구글 시트 직접 관리
- ✅ Admin 페이지 → 실시간 조회
- ✅ localStorage 백업
- ✅ 하나의 시트로 통합 관리

### 🚀 다음 단계
1. ZIP 파일 생성
2. Cloudflare Pages 배포
3. 테스트
4. 실제 사용!

---

**작성일**: 2024년 12월 9일  
**버전**: 1.0.0 - Final  
**상태**: 배포 준비 완료 ✅
