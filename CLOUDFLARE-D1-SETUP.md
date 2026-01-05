# 🚀 Cloudflare D1 + Workers 설정 가이드

이 가이드를 따라하면 **10분 안에** API가 정상 작동합니다!

---

## ✅ 사전 준비

1. **Cloudflare 계정** (이미 있음 ✓)
2. **selfishailab.com** 프로젝트 (이미 배포됨 ✓)

---

## 📋 설정 단계 (총 5단계)

### **1단계: D1 데이터베이스 생성** (2분)

1. **Cloudflare Dashboard** 접속: https://dash.cloudflare.com
2. 왼쪽 메뉴에서 **Workers & Pages** 클릭
3. **D1** 탭 클릭
4. **Create database** 버튼 클릭
5. Database name 입력: `selfishailab-db`
6. **Create** 버튼 클릭

✅ **완료!** D1 데이터베이스가 생성되었습니다.

---

### **2단계: 데이터베이스 스키마 생성** (2분)

1. 방금 생성한 **selfishailab-db** 클릭
2. **Console** 탭 클릭
3. 아래 SQL을 **복사해서 붙여넣기**:

```sql
-- 이 파일은 프로젝트의 schema.sql 파일 내용입니다
```

4. **Execute** 버튼 클릭
5. 성공 메시지 확인: "Database schema created successfully!"

✅ **완료!** 테이블이 생성되었습니다.

---

### **3단계: Pages 프로젝트에 D1 연결** (2분)

1. Cloudflare Dashboard에서 **Workers & Pages** 클릭
2. **selfishailab** 프로젝트 클릭
3. **Settings** 탭 클릭
4. **Functions** 섹션 찾기
5. **D1 database bindings** 영역에서 **Add binding** 클릭
6. 다음 정보 입력:
   - **Variable name**: `DB`
   - **D1 database**: `selfishailab-db` 선택
7. **Save** 버튼 클릭

✅ **완료!** D1이 프로젝트에 연결되었습니다.

---

### **4단계: 재배포** (1분)

1. GenSpark으로 돌아오기
2. **Publish** 탭 클릭
3. 프로젝트 파일 전체 업로드 (또는 Git 연동)
4. **Deploy** 버튼 클릭

⚠️ **중요**: `functions/` 폴더가 포함되어야 합니다!

✅ **완료!** API가 활성화되었습니다.

---

### **5단계: 테스트** (3분)

#### **5-1. API 직접 테스트**

브라우저에서 접속:
```
https://selfishailab.com/api/tables/portfolio
```

**예상 결과**:
```json
{
  "data": [],
  "total": 0,
  "page": 1,
  "limit": 100,
  "table": "portfolio"
}
```

빈 배열이 나오면 **성공!** ✅

---

#### **5-2. Admin에서 포트폴리오 추가**

1. https://selfishailab.com/admin.html 접속
2. 비밀번호: `vjsznftprwhk`
3. **포트폴리오 관리** 탭
4. **포트폴리오 추가** 클릭
5. 테스트 데이터 입력:
   - 제목: "테스트 포트폴리오"
   - 설명: "D1 API 테스트"
   - 썸네일: 아무 이미지 URL
   - 카테고리: 애니메이션
   - 태그: 테스트
6. **저장** 클릭

**예상 결과**: 
- ✅ "저장되었습니다!" 메시지
- ✅ Admin 리스트에 추가됨
- ✅ **localStorage가 아닌 API 저장 성공 로그**

---

#### **5-3. 다른 기기에서 확인**

1. **핸드폰** 또는 **다른 컴퓨터**에서 접속
2. https://selfishailab.com 열기
3. 포트폴리오 섹션 확인

**포트폴리오가 보이면 완전 성공!** 🎉

---

## 🆘 문제 해결

### ❌ "Database not found"
→ **3단계** D1 binding 다시 확인
→ Variable name이 정확히 `DB`인지 확인

### ❌ "Function not found"
→ `functions/api/tables/[table]/[[id]].js` 파일이 배포되었는지 확인
→ 재배포 시도

### ❌ 여전히 localStorage 사용됨
→ 브라우저 캐시 강력 새로고침: `Ctrl + Shift + R`
→ 시크릿 모드로 테스트

---

## 📊 확인 체크리스트

- [ ] D1 데이터베이스 생성
- [ ] SQL 스키마 실행
- [ ] Pages 프로젝트에 D1 binding 추가
- [ ] functions/ 폴더 포함하여 재배포
- [ ] API 엔드포인트 직접 접속 테스트
- [ ] Admin에서 데이터 추가 테스트
- [ ] 다른 기기에서 확인

---

## 💡 추가 정보

### API 엔드포인트
```
GET    /api/tables/portfolio       - 포트폴리오 목록
GET    /api/tables/instagram       - 인스타그램 목록
GET    /api/tables/announcements   - 공지사항 목록
POST   /api/tables/portfolio       - 포트폴리오 추가
PUT    /api/tables/portfolio/{id}  - 포트폴리오 수정
DELETE /api/tables/portfolio/{id}  - 포트폴리오 삭제
```

### D1 Dashboard 경로
```
Cloudflare Dashboard
→ Workers & Pages
→ D1
→ selfishailab-db
```

---

## 🎉 완료!

모든 단계를 완료하면:
- ✅ 포트폴리오 추가/수정/삭제 가능
- ✅ 인스타그램 포스트 관리 가능
- ✅ 모든 사용자가 데이터 확인 가능
- ✅ 완전 무료 (D1 무료 플랜)

**문제가 있으면 스크린샷과 함께 문의주세요!** 📸
