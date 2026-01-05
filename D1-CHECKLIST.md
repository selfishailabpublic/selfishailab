# ✅ Cloudflare D1 설정 체크리스트

**예상 소요 시간**: 10분

---

## 📋 단계별 체크리스트

### ☐ 1. D1 데이터베이스 생성
- [ ] Cloudflare Dashboard 접속
- [ ] Workers & Pages → D1 클릭
- [ ] Create database 클릭
- [ ] 이름 입력: `selfishailab-db`
- [ ] Create 버튼 클릭

### ☐ 2. SQL 스키마 실행
- [ ] selfishailab-db 클릭
- [ ] Console 탭 열기
- [ ] `schema.sql` 파일 내용 복사
- [ ] Console에 붙여넣기
- [ ] Execute 버튼 클릭
- [ ] 성공 메시지 확인

### ☐ 3. Pages에 D1 연결
- [ ] Workers & Pages → selfishailab 클릭
- [ ] Settings 탭 클릭
- [ ] Functions → D1 database bindings
- [ ] Add binding 클릭
- [ ] Variable name: `DB` 입력
- [ ] D1 database: `selfishailab-db` 선택
- [ ] Save 클릭

### ☐ 4. 재배포
- [ ] GenSpark Publish 탭
- [ ] `functions/` 폴더 포함 확인
- [ ] Deploy 버튼 클릭
- [ ] 배포 완료 대기

### ☐ 5. API 테스트
- [ ] 브라우저에서 접속: `https://selfishailab.com/api/tables/portfolio`
- [ ] JSON 응답 확인 (빈 배열 OK)

### ☐ 6. Admin 테스트
- [ ] Admin 접속: `https://selfishailab.com/admin.html`
- [ ] 포트폴리오 추가
- [ ] 저장 성공 확인
- [ ] 콘솔에서 "API Success" 로그 확인

### ☐ 7. 실제 확인
- [ ] 다른 기기/핸드폰에서 접속
- [ ] 포트폴리오 표시 확인
- [ ] 🎉 **완료!**

---

## 🆘 문제 발생 시

| 문제 | 해결 방법 |
|------|-----------|
| Database not found | D1 binding 다시 확인 (Variable name = `DB`) |
| Function not found | functions/ 폴더 포함하여 재배포 |
| 405 Error | Cloudflare Dashboard에서 D1 binding 확인 |
| localStorage 사용됨 | 캐시 강력 새로고침 (Ctrl+Shift+R) |

---

## 📄 참고 문서

- **상세 가이드**: [CLOUDFLARE-D1-SETUP.md](CLOUDFLARE-D1-SETUP.md)
- **SQL 스키마**: [schema.sql](schema.sql)
- **API 코드**: [functions/api/tables/[table]/[[id]].js](functions/api/tables/[table]/[[id]].js)
