# Selfish AI Lab - 공식 웹사이트

## 프로젝트 개요

**Selfish AI Lab** (구 AI Hunters)의 공식 웹사이트입니다.
AI 시대에 가장 전략적으로 작동하는 크리에이티브를 만들고, 브랜드의 '전환'을 설계하는 전략형 AI 팀의 온라인 프레즌스를 위한 정적 웹사이트입니다.

**최신 버전**: v4.5.0 (Cloudflare D1 + Workers API 구현 - 2026-01-05)

### 📋 최근 변경사항 (v4.5.0) - 🎉 완전한 API 구현
1. **Cloudflare D1 Database + Workers API 구현** ⭐⭐⭐ 중요!
   - **완전한 RESTful API 구현**: GET, POST, PUT, PATCH, DELETE
   - **Cloudflare D1 Database**: 서버리스 SQLite 데이터베이스
   - **모든 사용자가 데이터 확인 가능**: localStorage가 아닌 실제 데이터베이스
   - **완전 무료**: Cloudflare D1 무료 플랜 (5GB, 5백만 읽기/일, 10만 쓰기/일)
   - **CORS 지원**: 모든 도메인에서 API 접근 가능
   - **자동 타임스탬프**: created_at, updated_at 자동 관리
   - **소프트 삭제**: deleted 플래그로 안전한 삭제
   
2. **API 엔드포인트**
   ```
   GET    /api/tables/{table}         - 목록 조회 (페이지네이션, 정렬, 검색)
   GET    /api/tables/{table}/{id}    - 단일 조회
   POST   /api/tables/{table}         - 생성
   PUT    /api/tables/{table}/{id}    - 전체 수정
   PATCH  /api/tables/{table}/{id}    - 부분 수정
   DELETE /api/tables/{table}/{id}    - 삭제 (소프트)
   ```

3. **지원 테이블**
   - `portfolio`: 포트폴리오 (14 필드)
   - `instagram`: 인스타그램 포스트 (5 필드)
   - `announcements`: 공지사항 (8 필드)
   - `contact_inquiries`: 문의 (9 필드)
   - `blog`: 블로그 (13 필드)

4. **설정 가이드**
   - 📄 **CLOUDFLARE-D1-SETUP.md**: 10분 설정 가이드
   - 📄 **schema.sql**: D1 데이터베이스 스키마
   - 📄 **wrangler.toml**: Cloudflare Pages 설정
   - 📂 **functions/api/**: Workers API 함수

### 🚀 배포 방법

1. **D1 데이터베이스 생성** (Cloudflare Dashboard)
2. **SQL 스키마 실행** (schema.sql)
3. **Pages 프로젝트에 D1 연결**
4. **재배포** (functions/ 폴더 포함)

**자세한 내용**: [CLOUDFLARE-D1-SETUP.md](CLOUDFLARE-D1-SETUP.md) 참고

### 🆘 이전 버전 (localStorage) 제거

- localStorage 백업 시스템은 **임시방편**이었습니다
- 이제 **D1 Database**를 사용하여 **모든 사용자가 데이터를 볼 수 있습니다**
- localStorage 코드는 **폴백으로 유지** (API 실패 시 대비)

### 📋 최근 변경사항 (v4.4.0)
1. **인스타그램 피드 섹션 추가** ⭐ NEW
   - Contact 섹션 위에 Instagram 피드 섹션 추가
   - @zemma.selfishclub 계정 연결
   - 6개 포스트 그리드 레이아웃 (모바일: 2열, 데스크톱: 3열)
   - **Admin 페이지에서 관리 가능**
   - Instagram 테이블 API 연동 (RESTful)
   - 표시 순서, 노출 여부 관리
   - Instagram 임베드 스크립트 자동 로드
   - 최대 6개 포스트 제한

2. **서비스 섹션 대폭 개선**
   - 배경을 밝은 회색에서 어두운 회색(`#1a1a1a`)으로 변경
   - AI크리에이티브 + 전체 워크플로우: 표 형식 어두운 배경 적용
   - 컨설팅/교육: 카드에서 표 형식으로 변경, 3열 구조
   - 모든 내용을 이미지 원본과 완전히 동일하게 수정

3. **블로그 섹션 완전 제거**
   - 메인 페이지에서 블로그 섹션 및 관련 코드 모두 삭제
   - Admin 페이지에서 블로그 탭 및 관리 기능 제거
   - JavaScript에서 블로그 로드 함수 제거

4. **프로젝트 리뷰 섹션 이동**
   - 어두운 배경에서 밝은 배경(`#f5f5f5`)으로 변경
   - 서비스 섹션 바로 아래로 위치 이동
   - 카드 스타일을 밝은 배경에 맞게 조정

### 📋 최근 변경사항 (v4.3.0)
1. **팀 멤버 섹션 모바일 레이아웃 개선** ⭐ NEW
   - 모든 팀 멤버에 일관된 모바일 반응형 레이아웃 적용
   - 모바일에서 순서: 이름/직책 → 소개 텍스트 → 사진
   - 데스크톱: 젬마/릴리(왼쪽 사진), 비비안/다니(오른쪽 사진)
   - Flexbox `order` 속성으로 반응형 순서 제어
   - 전체 너비 컬러 블록 섹션 (width: 100%)
   - 사진이 섹션 하단까지 확장 (negative margin)

### 📋 최근 변경사항 (v4.2.1)
1. **Admin 포트폴리오 렌더링 개선**
   - `video_url` → `thumbnail_url` 기반으로 변경
   - Quill 에디터 데이터 구조 완전 지원

2. **API 저장 실패 시 에러 핸들링 강화**
   - 구체적인 HTTP 상태 코드 표시
   - 에러 응답 본문 내용 표시
   - 사용자에게 명확한 실패 원인 안내

3. **디버깅 로그 추가**
   - HTML 콘텐츠 미리보기 (최대 1000자)
   - YouTube 임베드 수 자동 카운트
   - 전체 데이터 크기 (MB 단위)
   - API 요청/응답 상태 상세 로그

4. **localStorage 백업 경고 개선**
   - API 실패 시 localStorage 저장 알림
   - ⚠️ localStorage 백업은 사이트에 노출되지 않음을 명시
   - API 문제 해결 후 재저장 안내

5. **Quill YouTube 임베드 검증**
   - YouTube URL 자동 감지 개선
   - iframe 카운트 로직 추가
   - 상세 페이지에서 정상 재생 확인

## 주요 기능

### ✅ 완료된 기능

1. **브랜드 아이덴티티**
   - 브랜드명: SELFISH AI LAB
   - 브랜드 컬러: #DEE331 (밝은 라임/옐로우)
   - 다크 테마 디자인으로 브랜드 컬러 강조
   - 모던하고 전문적인 디자인

2. **메인 섹션**
   - Hero 섹션: 배경 영상 + "SELFISH AI LAB" 다이어그램
   - 띠배너: 모집 공고 등 중요 공지 강조 (클릭 시 해당 공지사항 모달 오픈)
   - 공지사항: 최신 소식과 이벤트 공지 (다크 테마, DB 기반 동적 로딩)
   - About: 팀 소개 및 핵심 가치
   - 팀 멤버: 4명의 팀원 소개 (젬마, 비비안, 릴리, 다니) ⭐ 모바일 최적화
   - 차별점: 3가지 핵심 차별화 요소
   - Service & Process: 표 형식의 서비스 소개 (AI크리에이티브 + 컨설팅/교육) ⭐ 어두운 배경
   - 포트폴리오: 진행 프로젝트 소개 (DB 기반 동적 로딩, 6개 항목 가로 배치, **order 낮은 순 정렬**)
   - 프로젝트 리뷰: 클라이언트 후기 슬라이더 ⭐ 밝은 배경으로 이동
   - Instagram: @zemma.selfishclub 피드 임베드 ⭐ NEW
   - Contact: 문의 폼 + 연락처 정보

3. **상담하기 페이지** (`/consulting.html`) ⭐ NEW
   - 3가지 상담 패키지 제공
     - 사전 논의: 100원 (15-20분 온라인 미팅)
     - 집중 상담 30분: 300,000원 (핵심 이슈 분석)
     - 심층 상담 60분: 500,000원 (전략 수립 및 실행 가이드)
   - **토스페이먼츠 결제 연동**
     - 실제 운영 키 적용: `live_ck_7DLJOpm5Qrlq5RQyqYo8PNdxbWnY`
     - 신용/체크카드, 간편결제(카카오페이, 네이버페이) 지원
   - **결제 전 정보 수집 팝업**
     - 성함, 연락처, 이메일, 상담 희망 내용 입력
     - 입력한 정보는 localStorage 및 Admin 페이지에 자동 저장
   - 결제 성공/실패 페이지 자동 연결
   - 네비게이션 '상담하기' 메뉴 추가
   - **간소화된 UI**: 패키지 선택 → 결제로 직진하는 깔끔한 구조

4. **결제 시스템** ⭐ NEW
   - 토스페이먼츠 실제 결제 기능 구현
   - 결제 전 필수 정보 수집 (성함, 연락처, 이메일, 상담 내용)
   - 결제 성공 시:
     - payment-success.html로 리다이렉트
     - 주문 정보 localStorage 저장
     - 상담 신청 상태 '결제완료'로 자동 업데이트
     - Admin 페이지에서 실시간 확인 가능
   - 결제 실패 시:
     - payment-fail.html로 리다이렉트
     - 실패 사유 표시 및 재시도 안내
   - PG 수수료: 2.5~3.5%
   - 정산: 토스페이먼츠 대시보드에서 관리

5. **공지사항 게시판**
   - RESTful API 기반 동적 데이터 로딩
   - 카테고리별 분류 (공지, 이벤트)
   - 고정 기능 (Pinned)
   - 공개/비공개 설정
   - 조회수 카운팅
   - 모달 팝업으로 상세 내용 표시
   - 반응형 디자인

6. **포트폴리오 시스템** ⭐ 완전 리뉴얼 (v4.1.0)
   - **데이터 소스 통일**: Google Sheets 제거, **API/localStorage 단일 소스**
   - **블로그형 포트폴리오 리스트** (`/portfolio.html`)
     - 전체 포트폴리오 카드 뷰
     - 카테고리별 필터 (전체/애니메이션/3D/실사 기반/상세페이지)
     - 썸네일 비율: **16:9 (PC/모바일 동일)**
     - 카테고리별 설명 표시
     - 영상 팝업 제거 → **상세 페이지로 직접 이동**
     - **order 낮은 순 정렬** (노출 우선순위)
   - **포트폴리오 상세 페이지** (`/portfolio-detail.html?id=xxx`)
     - 개별 URL로 접근 가능
     - 썸네일 이미지, 제목, 카테고리, 클라이언트, 날짜
     - 리치 텍스트 콘텐츠 (HTML 형식)
     - 추가 이미지 갤러리 (여러 장)
     - 유튜브 영상 임베드 (여러 개)
     - SEO 최적화 (Open Graph 메타 태그)
   - **Admin 페이지 에디터** ⭐ 대규모 리뉴얼 (v4.2.0)
     - **Quill WYSIWYG 에디터** (네이버 블로그처럼 직관적)
     - **이미지 직접 업로드** (파일 선택 또는 드래그 앤 드롭)
     - **본문 중간에 이미지/영상 삽입**
     - **유튜브 영상 임베드** (에디터 툴바에서 직접 삽입)
     - 썸네일 이미지 업로드 또는 URL 입력
     - 클라이언트명, 프로젝트 날짜 입력
     - Google Sheets 연동 완전 제거
     - API 우선 저장, localStorage 백업
   - **메인 페이지 포트폴리오 섹션**
     - 최대 6개 항목 표시 (카테고리별 3개)
     - 클릭 시 상세 페이지로 이동
     - 썸네일 16:9 비율
     - "전체 포트폴리오 보기" 버튼 → portfolio.html
   - **정렬 로직**: `order` (또는 `display_order`) **낮은 숫자 우선 노출**

8. **어드민 페이지** (`/admin.html`)
   - 비밀번호 인증 (vjsznftprwhk)
   - 6개 탭: 상담 신청, 결제 내역, 문의 관리, 포트폴리오 관리, 블로그 관리, 공지사항 관리
   
   **상담 신청 관리:** ⭐ NEW
   - 상담 신청 내역 실시간 조회
   - 신청일시, 성함, 연락처, 이메일, 패키지, 금액, 상담내용, 결제상태 표시
   - 통계: 총 상담 신청, 결제 완료, 결제 대기
   - CSV 다운로드 (엑셀에서 열람 가능)
   - localStorage 기반 데이터 저장
   
   **결제 내역 관리:**
   - 결제 내역 실시간 조회
   - 결제일시, 주문번호, 패키지명, 금액, 결제키, 상태
   - 통계: 총 결제 건수, 총 결제 금액, 결제 실패
   - CSV 다운로드
   
   **문의 관리:**
   - 문의 목록 조회 (테이블)
   - 신청 통계 (총 신청 건수)
   - 상세 내용 모달
   - localStorage 확인 버튼 (디버깅용)
   
   **포트폴리오 관리:** ⭐ 대규모 리뉴얼 (v4.2.0)
   - **Google Sheets 연동 완전 제거**
   - **Admin에서 직접 등록/수정/삭제**
   - **Quill WYSIWYG 에디터** (네이버 블로그 스타일)
     - 리치 텍스트 편집 (볼드, 이탤릭, 리스트 등)
     - **이미지 직접 업로드** (툴바 아이콘 클릭 또는 드래그 앤 드롭)
     - **본문 중간에 이미지 삽입** (Base64 인코딩)
     - **유튜브 영상 임베드** (툴바 비디오 아이콘)
     - 텍스트 정렬, 색상, 배경색 지정
   - 썸네일 이미지 업로드 또는 URL 입력 (16:9 권장)
   - 카테고리 선택 (애니메이션/3D/실사 기반/상세페이지)
   - 제목, 설명, 클라이언트명, 프로젝트 날짜 입력
   - **정렬 순서 제어** (order - 낮은 숫자가 먼저 노출)
   - 공개/비공개 설정
   - 추천 포트폴리오 설정
   - **API 우선 저장, localStorage 백업**
   
   **블로그 관리:**
   - 블로그 추가/수정/삭제
   - 리치 에디터
   - 썸네일 이미지
   - 태그 관리
   
   **공지사항 관리:**
   - 공지사항 추가/수정/삭제
   - 카테고리 설정 (공지, 이벤트)
   - 상단 고정 설정
   - 공개/비공개 토글
   - 조회수 확인
   
   **인스타그램 관리:** ⭐ NEW
   - 인스타그램 포스트 추가/수정/삭제
   - 임베드 코드 입력
   - 표시 순서 설정
   - 공개/비공개 토글
   - 최대 6개 포스트 관리

9. **인터랙티브 기능**
   - 스무스 스크롤
   - 네비게이션 자동 숨김/표시
   - 스크롤 애니메이션
   - 호버 효과
   - 모바일 메뉴
   - 플로팅 문의 버튼 (화면 왼쪽 하단)

10. **반응형 디자인**
   - 모바일, 태블릿, 데스크톱 최적화
   - Tailwind CSS 활용
   - 포트폴리오 비디오 썸네일 반응형 (PC: 정사각형, 모바일: 16:9)
   - 팀 멤버 섹션 모바일 최적화 (이름/직책 → 소개 → 사진 순서)

## 팀 멤버 섹션 ⭐ NEW (v4.3.0)

### 디자인 컨셉
- **전체 너비 컬러 블록 섹션**: 각 팀원마다 고유한 배경색
- **클린한 레이아웃**: 사진, 이름/직책, 소개 텍스트의 깔끔한 배치
- **엔트리 애니메이션만 사용**: 호버 효과 제거, 페이드인/슬라이드인 애니메이션
- **그림자 없음**: 투명 PNG 이미지 자연스럽게 표시
- **사진이 섹션 하단까지 확장**: negative margin으로 시각적 임팩트

### 팀원 구성 (4명)
1. **젬마** (Gemma)
   - 배경색: #DEE331 (밝은 옐로우)
   - 직책: AI 비즈니스 디렉터/AX 컨설턴트
   - 레이아웃: 데스크톱 - 왼쪽 사진+이름, 오른쪽 소개
   - 사진: 배경 제거 PNG (https://www.genspark.ai/api/files/s/yml3UWl5)

2. **비비안** (Vivian)
   - 배경색: #2a2a2a (다크 그레이)
   - 직책: 크리에이티브 디렉터
   - 레이아웃: 데스크톱 - 오른쪽 사진+이름, 왼쪽 소개
   - 사진: assets/team/vivian.jpg

3. **릴리** (Lily)
   - 배경색: #1a1a1a (미디엄 다크)
   - 직책: AI 크리에이터 / AI 마케팅 PM
   - 레이아웃: 데스크톱 - 왼쪽 사진+이름, 오른쪽 소개
   - 상태: Coming Soon (플레이스홀더)

4. **다니** (Danny)
   - 배경색: #0a0a0a (거의 블랙)
   - 직책: Role TBD
   - 레이아웃: 데스크톱 - 오른쪽 사진+이름, 왼쪽 소개
   - 상태: Coming Soon (플레이스홀더)

### 반응형 레이아웃

**모바일 (< 1024px):**
1. 이름 및 직책 (맨 위)
2. 소개 텍스트
3. 사진 (맨 아래)

**데스크톱 (≥ 1024px):**
- 젬마/릴리: 왼쪽에 사진+이름, 오른쪽에 소개 (text-right)
- 비비안/다니: 오른쪽에 사진+이름, 왼쪽에 소개 (text-left)

### 기술 구현
- **Flexbox Ordering**: `order-1 lg:order-2` / `order-2 lg:order-1`
- **반응형 가시성**: `lg:hidden` / `hidden lg:block`
- **전체 너비**: `width: 100%` + `px-6 md:px-12 lg:px-20`
- **사진 확장**: `margin-bottom: -6rem`
- **이미지 정렬**: `object-cover object-bottom`

### 애니메이션
- `team-member-card`: 슬라이드업 (0.8s)
- `team-content-animate`: 페이드인 (0.6s, stagger delays)
- `team-image-wrapper`: 줌인페이드 (1s)

### 팀원 정보 업데이트 방법

**1. 사진 변경:**
```html
<img src="YOUR_IMAGE_URL" alt="팀원명" class="w-72 h-auto md:w-96 object-cover object-bottom">
```

**2. 이름 및 직책 변경:**
- 두 곳에서 동일하게 수정 필요 (모바일용 + 데스크톱용)
```html
<!-- Mobile version -->
<div class="w-full lg:hidden team-content-animate">
    <h3>이름</h3>
    <p>직책</p>
</div>

<!-- Desktop version -->
<div class="mb-6 team-content-animate hidden lg:block">
    <h3>이름</h3>
    <p>직책</p>
</div>
```

**3. 소개 텍스트 변경:**
```html
<div class="mb-10 team-content-animate" style="animation-delay: 0.1s;">
    <p class="text-xl md:text-2xl font-semibold leading-relaxed" style="color: #000000; line-height: 1.6;">
        주요 강조 문구<br>
        두 번째 줄
    </p>
</div>

<div class="space-y-3 team-content-animate" style="color: #333333; animation-delay: 0.2s;">
    <p class="text-base md:text-lg font-light leading-relaxed" style="line-height: 1.7;">• 상세 설명 1</p>
    <p class="text-base md:text-lg font-light leading-relaxed" style="line-height: 1.7;">• 상세 설명 2</p>
</div>
```

## 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: 
  - Tailwind CSS (CDN)
  - 커스텀 애니메이션
  - 반응형 디자인
- **JavaScript (Vanilla)**: 
  - RESTful API 통신
  - DOM 조작
  - 이벤트 핸들링
- **Font Awesome**: 아이콘
- **Google Fonts**: Noto Sans KR, Inter

## 파일 구조

```
.
├── index.html              # 메인 페이지
├── portfolio-detail.html   # 포트폴리오 상세 페이지 ⭐ NEW
├── consulting.html         # 상담 신청 페이지 (결제 포함)
├── payment-success.html    # 결제 성공 페이지
├── payment-fail.html       # 결제 실패 페이지
├── admin.html              # 관리자 페이지
├── js/
│   └── main.js            # JavaScript 로직
├── EDITING-GUIDE.md       # 컨텐츠 수정 가이드
└── README.md              # 프로젝트 문서
```

## API 엔드포인트

### 1. 공지사항 (announcements)

**테이블 스키마:**
- `id` (text): 고유 식별자
- `title` (text): 공지 제목
- `content` (rich_text): 공지 내용
- `category` (text): 카테고리 (공지, 이벤트, 기타)
- `is_pinned` (bool): 상단 고정 여부
- `is_visible` (bool): 표시 여부
- `views` (number): 조회수
- `order` (number): 정렬 순서

**사용 예시:**
```javascript
// 공지사항 목록 가져오기 (고정 우선, 최신순)
fetch('tables/announcements?sort=-is_pinned,-created_at&limit=10')
  .then(res => res.json())
  .then(data => console.log(data));

// 공지사항 추가
fetch('tables/announcements', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: '새로운 공지',
    content: '내용',
    category: '공지',
    is_pinned: false,
    is_visible: true,
    views: 0,
    order: 0
  })
});
```

### 2. 포트폴리오 (portfolio) ⭐ 완전 리뉴얼 (v4.1.0)

**테이블 스키마:**
- `id` (text): 고유 식별자
- `title` (text): 프로젝트 제목
- `description` (text): 짧은 설명 (목록에 표시)
- `thumbnail_url` (text): 썸네일 이미지 URL (16:9 권장)
- `content` (rich_text): 포트폴리오 상세 내용 (HTML 형식)
- `images` (array): 추가 이미지 URL 배열
- `youtube_embeds` (array): 유튜브 임베드 URL 배열
- `category` (text): 카테고리 (애니메이션, 3D, 실사 기반, 상세페이지)
- `tags` (text): 태그 (쉼표로 구분)
- `client` (text): 클라이언트명
- `project_date` (text): 프로젝트 날짜
- `order` (number): **정렬 순서 (낮은 숫자가 먼저 노출)**
- `is_visible` (bool): 표시 여부
- `is_featured` (bool): 추천 여부
- `created_at` (datetime): 생성일

**데이터 소스:**
- **Primary**: RESTful API (`tables/portfolio`)
- **Backup**: localStorage (`selfishailab_portfolios`)
- **제거됨**: Google Sheets 연동 완전 제거

**사용 예시:**
```javascript
// 포트폴리오 목록 가져오기 (order 낮은 순)
fetch('tables/portfolio?sort=order&limit=1000')
  .then(res => res.json())
  .then(data => console.log(data));

// 포트폴리오 상세 가져오기
fetch('tables/portfolio/portfolio_123')
  .then(res => res.json())
  .then(data => console.log(data));

// 포트폴리오 추가
fetch('tables/portfolio', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: '프로젝트 제목',
    description: '짧은 설명',
    thumbnail_url: 'https://example.com/thumb.jpg',
    content: '<h2>프로젝트 개요</h2><p>상세 내용...</p>',
    images: ['https://example.com/img1.jpg', 'https://example.com/img2.jpg'],
    youtube_embeds: ['https://youtube.com/watch?v=xxx'],
    category: '애니메이션',
    tags: '애니메이션, 제품홍보',
    client: '삼성전자',
    project_date: '2024년 12월',
    order: 1,  // 낮은 숫자가 먼저 노출됨
    is_visible: true,
    is_featured: false
  })
});
```

### 3. 문의 (contact_inquiries)
8. `existing_url` - 기존 상세페이지 URL
9. `schedule_confirmed` - 일정 확인 동의
10. `phone` - 연락처
11. `email` - 이메일
12. `created_at` - 신청일시 (ISO 8601)

**데이터 흐름:**
1. 사용자가 Contact 폼 제출
2. 데이터가 localStorage에 백업 저장
3. 관리자가 수동으로 구글 시트에 추가 (또는 자동화 도구 사용)
4. Admin 페이지에서 '새로고침' 버튼 클릭
5. 구글 시트 CSV 자동 파싱 및 표시

**백업 시스템:**
- localStorage에 자동 저장: `selfishailab_inquiries`
- Admin 페이지에서 'localStorage 확인' 버튼으로 백업 데이터 확인 가능

## 주요 기능 URI

### 메인 페이지 (`/index.html` 또는 `/`)
전체 사이트 컨텐츠를 포함한 싱글 페이지 애플리케이션

**섹션별 앵커:**
- `#home` - Hero 섹션
- `#announcements` - 공지사항
- `#portfolio` - 포트폴리오
- `#about` - 팀 소개
- `#services` - 서비스 & 프로세스
- `#clients` - 클라이언트 & 후기
- `#instagram` - 인스타그램
- `#contact` - 문의하기

### 상담하기 페이지 (`/consulting.html`) ⭐ NEW

**접속 방법:**
1. 메인 페이지 네비게이션에서 '상담하기' 클릭
2. 또는 `/consulting.html` 직접 접속

**제공 패키지:**
- 사전 논의: 100원
- 집중 상담 30분: 300,000원
- 심층 상담 60분: 500,000원

**결제 프로세스:**
1. 패키지 선택 → 결제 버튼 클릭
2. 정보 입력 팝업: 성함, 연락처, 이메일, 상담 내용
3. 토스페이먼츠 결제창 → 결제 완료
4. payment-success.html로 리다이렉트
5. Admin 페이지에서 상담 신청 내역 확인 가능

### 관리자 페이지 (`/admin.html`)

**접속 방법:**
1. `/admin.html` 접속
2. 비밀번호 입력: `vjsznftprwhk`
3. 로그인 후 관리 기능 사용

**제공 기능:**
- **상담 신청 탭** ⭐ NEW: 상담 신청 내역 조회, CSV 다운로드, 결제 상태 확인
- **결제 내역 탭**: 결제 내역 조회, CSV 다운로드, 통계 대시보드
- **문의 관리 탭**: 문의 내역 조회, 상태 변경, 상세 보기
- **포트폴리오 관리 탭**: 포트폴리오 추가/수정/삭제, 공개/비공개 설정, **Google Sheets 연동 제거**
- **블로그 관리 탭**: 블로그 추가/수정/삭제
- **공지사항 관리 탭**: 공지사항 추가/수정/삭제, 고정/공개 설정

## 관리자 페이지 사용 가이드

### 상담 신청 내역 확인하기 ⭐ NEW
1. `/admin.html` 접속 및 로그인
2. "상담 신청" 탭 (기본 표시)
3. 내역 확인:
   - 신청일시, 성함, 연락처, 이메일
   - 패키지, 금액, 상담 내용
   - 결제 상태 (결제완료, 결제대기, 결제취소)
4. **"CSV 다운로드"** 버튼으로 엑셀 파일 다운로드
5. **"새로고침"** 버튼으로 최신 데이터 로드

**통계 대시보드:**
- 총 상담 신청 (전체 건수)
- 결제 완료 (성공적으로 결제된 건수)
- 결제 대기 (결제 전 또는 대기 중인 건수)

**데이터 저장 위치:**
- localStorage: `selfishailab_consultings`
- 브라우저별로 독립 저장
- 영구 보관 (사용자가 삭제하지 않는 한)

### 공지사항 등록하기
1. `/admin.html` 접속 및 로그인
2. "공지사항 관리" 탭 클릭
3. "공지사항 추가" 버튼 클릭
4. 제목, 내용, 카테고리 입력
5. 상단 고정 여부 선택 (체크박스)
6. "저장" 버튼 클릭
7. 메인 페이지에 자동 반영

### 포트폴리오 추가하기 ⭐ 대규모 리뉴얼 (v4.2.0)

1. `/admin.html` 접속 및 로그인
2. "포트폴리오 관리" 탭 클릭
3. **"포트폴리오 추가"** 버튼 클릭 (좌상단)
4. 프로젝트 정보 입력:
   - **제목** (예: 바이럴 없이, 467만 조회 달성!)
   - **카테고리** (애니메이션, 3D, 실사 기반, 상세페이지)
   - **짧은 설명** (목록에 표시, 예: 2D 캐릭터로 3D 애니메이션 제작)
   - **클라이언트명** (선택, 예: 삼성전자)
   - **프로젝트 날짜** (선택, 예: 2024년 12월)
   
5. **썸네일 이미지 설정**:
   - 방법 1: **파일 업로드** (추천)
     - "이미지 업로드" 영역 클릭
     - 이미지 파일 선택 (JPG, PNG 등)
     - Base64로 자동 인코딩되어 저장
     - 미리보기 자동 표시
   - 방법 2: **URL 직접 입력**
     - 이미지 URL 입력 (https://...)
   - 권장 비율: 16:9 (예: 1920x1080)
   
6. **태그 입력**:
   - 쉼표로 구분 (예: 애니메이션, 제품홍보, 브랜딩)
   
7. **상세 내용 작성 (Quill WYSIWYG 에디터)**:
   - 일반 텍스트처럼 자유롭게 작성
   - **텍스트 서식**: 툴바에서 볼드, 이탤릭, 리스트 등 선택
   - **이미지 삽입** (3가지 방법):
     - 방법 1: 툴바의 이미지 아이콘 클릭 → 파일 선택
     - 방법 2: 이미지 파일을 에디터에 드래그 앤 드롭
     - 방법 3: 복사한 이미지를 Ctrl+V로 붙여넣기
   - **유튜브 영상 삽입**:
     - 툴바의 비디오 아이콘 클릭
     - 유튜브 URL 입력 (예: https://www.youtube.com/watch?v=xxx)
     - 자동으로 임베드 영상으로 변환
   - **기타 서식**:
     - 제목 (H1, H2, H3)
     - 텍스트 정렬 (왼쪽, 가운데, 오른쪽)
     - 텍스트 색상, 배경색
     - 링크 삽입
   
8. **설정**:
   - **표시 순서** (order, 낮은 숫자가 먼저 노출, 기본값 0)
   - **웹사이트에 노출** 체크박스 (기본 체크됨)
   - **추천 포트폴리오** 체크박스
   
9. **"저장"** 버튼 클릭

**데이터 저장 위치:**
- **API 우선** (`tables/portfolio`)
- **localStorage 백업** (`selfishailab_portfolios`)
- ~~Google Sheets 연동 제거~~ (더 이상 사용하지 않음)

## Instagram 피드 관리 가이드 ⭐ NEW (v4.4.0)

### Admin 페이지에서 관리

Instagram 포스트는 **Admin 페이지**에서 쉽게 관리할 수 있습니다!

#### 1. Admin 페이지 접속
- `/admin.html` 접속
- 비밀번호 입력
- "인스타그램 관리" 탭 클릭

#### 2. 인스타그램 포스트 추가하기

**Step 1: 인스타그램에서 포스트 URL 복사**
1. 인스타그램에서 원하는 포스트 열기
2. 우측 상단 점 3개 메뉴(⋯) → "링크 복사" 클릭
3. 또는 브라우저 주소창의 URL 복사

**Step 2: Admin에서 포스트 등록**
1. "인스타그램 포스트 추가" 버튼 클릭
2. **포스트 설명**: 관리용 제목 입력 (예: "AI 마케팅 팁 - 2024년 1월")
3. **인스타그램 포스트 URL**: 복사한 URL 붙여넣기
   - 예시: `https://www.instagram.com/reel/DTHSM-CAcII/`
   - 지원 형식: `/p/`, `/reel/`, `/tv/` 등 모든 인스타그램 포스트
4. **표시 순서**: 낮은 숫자가 먼저 표시됨 (0이 가장 위)
5. **웹사이트에 노출**: 체크 (기본값)
6. "저장" 클릭

> 💡 **자동 변환**: 입력한 URL이 자동으로 인스타그램 임베드 코드로 변환되어 저장됩니다.

#### 3. 포스트 수정/삭제
- **수정**: 파란색 연필 아이콘 클릭
- **공개/비공개 전환**: 눈 아이콘 클릭
- **삭제**: 빨간색 휴지통 아이콘 클릭

#### 4. 제한사항
- **최대 6개** 포스트만 추가 가능
- 데스크톱: 3열 × 2행
- 모바일: 2열 × 3행

### 위치
- Contact 섹션 바로 위
- 섹션 ID: `#instagram`
- 배경색: 밝은 회색 (`#f5f5f5`)

### 데이터 구조

**테이블**: `instagram`

**필드**:
- `id` (text): 고유 ID
- `description` (text): 포스트 설명 (관리용, 웹사이트에 노출되지 않음)
- `embed_code` (rich_text): 인스타그램 임베드 HTML 코드
- `order` (number): 표시 순서 (낮은 숫자가 먼저 표시)
- `is_visible` (bool): 웹사이트 노출 여부

**API 엔드포인트**:
```javascript
// 목록 조회 (순서대로 정렬, 최대 6개)
fetch('tables/instagram?sort=order&limit=6')

// 포스트 추가
fetch('tables/instagram', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    description: 'AI 마케팅 팁 - 2024년 1월',
    embed_code: '<blockquote class="instagram-media"...></blockquote>',
    order: 0,
    is_visible: true
  })
})

// 포스트 수정
fetch('tables/instagram/{id}', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ ... })
})

// 포스트 삭제
fetch('tables/instagram/{id}', { method: 'DELETE' })
```

### 주의사항
- 인스타그램 임베드는 외부 스크립트에 의존하므로 로딩 시간이 있을 수 있음
- 비공개 계정이나 삭제된 포스트는 임베드되지 않음
- 임베드 스크립트는 페이지당 한 번만 로드하면 됨 (이미 포함됨)

---

## Instagram 피드 임베드 가이드 (구버전 - 수동 방식)

> ⚠️ **더 이상 필요 없음**: 이제 Admin 페이지에서 관리하세요!

<details>
<summary>수동으로 index.html을 수정하는 방법 (클릭하여 펼치기)</summary>

### 위치
- Contact 섹션 바로 위
- 섹션 ID: `#instagram`
- 배경색: 밝은 회색 (`#f5f5f5`)

### 레이아웃
- **데스크톱**: 3열 그리드 (6개 포스트)
- **모바일**: 2열 그리드 (처음 2개만 보임, 나머지는 스크롤로 확인)
- 각 포스트: 정사각형 비율 (aspect-square)

### 인스타그램 포스트 임베드하는 방법

1. **인스타그램에서 포스트 선택**
   - [@zemma.selfishclub](https://www.instagram.com/zemma.selfishclub/) 계정에 접속
   - 임베드하고 싶은 포스트를 클릭하여 열기

2. **임베드 코드 복사**
   - 포스트 우측 상단의 점 3개 메뉴(⋯) 클릭
   - "임베드" 선택
   - "임베드 코드 복사" 버튼 클릭

3. **index.html에 코드 붙여넣기**
   - `index.html` 파일 열기
   - Instagram Feed Section에서 플레이스홀더 div 찾기
   ```html
   <!-- Post 1 - Placeholder -->
   <div class="instagram-post-wrapper bg-white rounded-lg overflow-hidden shadow-lg aspect-square flex items-center justify-center">
       <!-- 이 div를 인스타그램 임베드 코드로 교체 -->
   </div>
   ```
   - 플레이스홀더 div를 삭제하고 복사한 임베드 코드 붙여넣기

4. **자동 로드**
   - 페이지 하단에 Instagram 임베드 스크립트가 자동으로 포함됨
   - 페이지를 새로고침하면 실제 포스트가 표시됨

### 임베드 코드 예시
```html
<blockquote class="instagram-media" data-instgrm-permalink="https://www.instagram.com/p/ABC123/?utm_source=ig_embed&amp;utm_campaign=loading" 
            data-instgrm-version="14">
    <!-- Instagram 자동 생성 콘텐츠 -->
</blockquote>
```

### 주의사항
- 인스타그램 임베드는 외부 스크립트에 의존하므로 로딩 시간이 있을 수 있음
- 비공개 계정이나 삭제된 포스트는 임베드되지 않음
- 임베드 스크립트는 페이지당 한 번만 로드하면 됨 (이미 포함됨)

</details>

**주요 변경사항 (v4.2.0):**
- ✅ **Quill WYSIWYG 에디터** (네이버 블로그처럼 직관적)
- ✅ **이미지 직접 업로드** (Base64 인코딩)
- ✅ **드래그 앤 드롭으로 이미지 삽입**
- ✅ **본문 중간에 이미지/영상 자유롭게 배치**
- ✅ **HTML 직접 작성 불필요** (WYSIWYG 자동 생성)
- ✅ 썸네일 업로드 또는 URL 입력 선택 가능
- ✅ 미리보기 기능

**이전 버전과의 차이:**
- **이전 (v4.1)**: HTML 태그 직접 작성, 이미지/영상 URL 별도 입력
- **현재 (v4.2)**: 네이버 블로그처럼 직관적인 에디터, 이미지 드래그 앤 드롭

**페이지 구조:**
- 메인 페이지 포트폴리오 섹션 → 최대 6개 카드
- "전체 포트폴리오 보기" 버튼 → `/portfolio.html`
- 포트폴리오 리스트 페이지 → 전체 포트폴리오 블로그형 카드
- 카드 클릭 → `/portfolio-detail.html?id=xxx`

### 문의 관리하기
1. `/admin.html` 접속 및 로그인
2. "문의 관리" 탭 클릭
3. **"새로고침"** 버튼으로 최신 데이터 불러오기
4. "상세보기" 버튼으로 문의 내용 확인
5. 전화/이메일 버튼으로 직접 연락 가능

**데이터 관리:**
- 신청 데이터가 localStorage에 백업 저장됨
- Admin 페이지에서 "localStorage 확인" 버튼으로 백업 데이터 확인

## 브랜드 가이드

### 컬러 팔레트
- **Primary**: #DEE331 (브랜드 메인 컬러)
- **Secondary**: #c5ca28 (호버 상태)
- **Background Dark**: #0a0a0a (메인 배경)
- **Background Alt**: #1a1a1a (대체 배경)
- **Text**: #f3f4f6 (본문), #9ca3af (보조 텍스트)

### 타이포그래피
- **한글**: Noto Sans KR (300, 400, 500, 700, 900)
- **영문**: Inter (300-900)

## 영상 교체 방법

Hero 섹션의 배경 영상을 교체하려면:

1. **영상 파일 업로드**
   - 영상 파일을 공개 URL로 호스팅 (예: YouTube, Vimeo, 또는 CDN)
   - 권장 형식: MP4 (호환성이 가장 좋음)
   - 권장 해상도: 1920x1080 이상
   - 파일 크기: 20MB 이하 권장

2. **코드 수정**
   - `index.html` 파일에서 다음 부분 찾기:
   ```html
   <video autoplay muted loop playsinline class="hero-video">
       <source src="여기에_영상_URL_입력" type="video/mp4">
   </video>
   ```
   - `src` 속성의 URL을 새 영상 URL로 교체

3. **투명도 조절**
   - 텍스트 가독성을 위해 오버레이 투명도 조절:
   - `index.html`의 `.hero-video-overlay` 스타일에서 `rgba` 값 조정
   - 현재 설정: `rgba(26, 26, 26, 0.85)` (85% 어둡게)
   - 더 밝게: `0.85` → `0.7` (70% 어둡게)
   - 더 어둡게: `0.85` → `0.95` (95% 어둡게)

## 콘텐츠 수정 방법

### 방법 1: 어드민 페이지 활용 (권장)
- `/admin.html`에서 로그인 후 관리
- **공지사항:** 추가/수정/삭제, 고정/공개 설정
- **포트폴리오:** YouTube/Vimeo/MP4 링크로 추가/수정/삭제
- **문의:** 상태 관리, 상세 보기

### 방법 2: 코드 직접 수정
- `EDITING-GUIDE.md` 파일 참조
- 각 섹션별 수정 가이드 제공
- HTML/CSS 지식 필요

### 방법 3: AI 어시스턴트 요청
- "섹션 내용 수정해줘" 등 자연어로 요청
- 구체적으로 요청할수록 정확한 결과

## 추후 개발 예정 기능

### 우선순위 높음
1. **인스타그램 API 연동**
   - 실시간 인스타그램 피드 표시
   - 최신 포스트 자동 업데이트

2. **이메일 알림 시스템**
   - 새 문의 발생 시 이메일 전송
   - 자동 응답 메일

3. **통계 대시보드**
   - 방문자 분석
   - 문의 통계
   - 인기 포트폴리오 추적

### 우선순위 중간
4. **블로그/인사이트 섹션**
   - AI 크리에이티브 관련 아티클
   - 산업 인사이트 공유
   - 어드민 페이지에서 관리

5. **팀원 소개 페이지**
   - 팀 멤버 프로필
   - 전문 분야 및 경력

6. **서비스 상세 페이지**
   - 각 서비스별 상세 설명
   - 프로세스 다이어그램
   - 가격 정책

### 우선순위 낮음
7. **다국어 지원 (EN)**
8. **SEO 최적화**
9. **뉴스레터 구독**
10. **실시간 채팅 상담**

## 배포 방법

이 프로젝트는 정적 웹사이트이므로 다음과 같은 방법으로 배포할 수 있습니다:

1. **Publish 탭 사용** (권장)
   - 프로젝트 내 Publish 탭에서 원클릭 배포
   - 자동으로 라이브 URL 생성

2. **다른 호스팅 서비스**
   - Netlify, Vercel, GitHub Pages 등
   - 정적 파일 업로드만으로 즉시 배포 가능

## 연락처

- **이메일**: contact@selfishai.kr
- **포트폴리오**: [Notion 페이지](https://sepia-quartz-81f.notion.site/AI-AI-HUNTERS-21a5c0a0464680aca659e619e3671efc?pvs=74)

## 라이선스

© 2024 Selfish AI Lab. All rights reserved.

## 자주 묻는 질문 (FAQ)

### Q: 어드민 페이지 비밀번호를 잊어버렸어요
A: 현재 비밀번호는 `vjsznftprwhk` 입니다. `admin.html` 파일의 `ADMIN_PASSWORD` 상수에서 변경 가능합니다.

### Q: 결제 기능은 어떻게 작동하나요? ⭐ NEW
A: 
1. 사용자가 consulting.html에서 패키지 선택
2. 결제 전 팝업에서 성함, 연락처, 이메일, 상담 내용 입력
3. 토스페이먼츠 결제창에서 결제 진행
4. 결제 성공 시 payment-success.html로 이동
5. 상담 신청 정보가 localStorage에 자동 저장
6. Admin 페이지에서 실시간 확인 가능

### Q: 결제 내역은 어디서 확인하나요? ⭐ NEW
A:
1. `/admin.html` 접속 후 로그인
2. **"상담 신청"** 탭에서 상담 신청 내역 확인
3. **"결제 내역"** 탭에서 결제 정보 확인
4. CSV 다운로드 버튼으로 엑셀 파일로 저장 가능
5. 토스페이먼츠 대시보드에서도 확인 가능

### Q: 결제가 실패했어요 ⭐ NEW
A:
1. payment-fail.html에서 실패 사유 확인
2. "다시 시도" 버튼으로 재결제
3. 문제가 계속되면:
   - 토스페이먼츠 대시보드에서 라이브 키 활성화 확인
   - 도메인 허용 목록에 등록 여부 확인
   - 카드 한도 및 결제 가능 여부 확인

### Q: 상담 신청 데이터가 Admin에서 안 보여요 ⭐ NEW
A:
1. 같은 브라우저, 같은 도메인에서 접속했는지 확인 (localStorage 공유)
2. "새로고침" 버튼 클릭
3. 브라우저 개발자 도구(F12) → Application → Local Storage → `selfishailab_consultings` 확인
4. 시크릿 모드에서는 localStorage가 분리되므로 일반 모드에서 확인

### Q: 포트폴리오를 어떻게 추가하나요? ⭐ 대규모 리뉴얼 (v4.2.0)
A: 
1. 어드민 페이지(`/admin.html`)에서 "포트폴리오 관리" 탭 클릭
2. "포트폴리오 추가" 버튼 클릭
3. 필수 정보 입력:
   - 제목, 카테고리, 짧은 설명
   - **썸네일 이미지**: 파일 업로드 또는 URL 입력
   - 태그, 정렬 순서 (order - 낮은 숫자가 먼저 노출)
4. **Quill 에디터로 상세 내용 작성**:
   - 일반 텍스트처럼 작성
   - 이미지는 드래그 앤 드롭 또는 툴바 아이콘 클릭
   - 유튜브 영상은 툴바 비디오 아이콘 클릭 후 URL 입력
5. "저장" 클릭
6. **메인 페이지와 /portfolio.html에 즉시 반영**

**변경사항 (v4.2.0):**
- ✅ **Quill WYSIWYG 에디터** (네이버 블로그처럼 직관적)
- ✅ **이미지 직접 업로드** (Base64 인코딩)
- ✅ **드래그 앤 드롭으로 이미지 삽입**
- ✅ **본문 중간에 이미지/영상 자유롭게 배치**
- ✅ Admin에서 직접 관리
- ✅ API 우선, localStorage 백업

### Q: 포트폴리오 이미지를 어떻게 추가하나요? ⭐ NEW (v4.2.0)
A:
**썸네일 이미지:**
- 방법 1: "이미지 업로드" 영역 클릭 → 파일 선택
- 방법 2: URL 직접 입력
- 미리보기 자동 표시

**본문 이미지 (3가지 방법):**
1. **드래그 앤 드롭**: 이미지 파일을 에디터에 드래그
2. **툴바 아이콘**: 툴바의 이미지 아이콘 클릭 → 파일 선택
3. **복사 & 붙여넣기**: Ctrl+C로 복사한 이미지를 Ctrl+V로 붙여넣기

**유튜브 영상:**
- 툴바의 비디오 아이콘 클릭
- 유튜브 URL 입력 (예: https://www.youtube.com/watch?v=xxx)
- 자동으로 임베드 영상으로 변환

### Q: 이미지 업로드는 어디에 저장되나요? ⭐ NEW (v4.2.0)
A:
- **Base64 인코딩**으로 데이터베이스에 직접 저장
- 별도의 이미지 호스팅 서비스 불필요
- 장점: 간편함, 외부 링크 깨짐 걱정 없음
- 단점: 이미지 크기가 크면 데이터베이스 용량 증가
- 권장: 이미지 파일 크기 1MB 이하 (압축 권장)

### Q: 포트폴리오 저장 시 "API 저장 실패" 메시지가 떠요 ⭐ NEW (v4.2.0)
A:
**가능한 원인:**
1. **이미지 파일 크기가 너무 큼**
   - Base64 이미지는 원본보다 약 33% 커집니다
   - 전체 데이터 크기가 10MB를 초과하면 저장 실패
   
2. **API 서버 응답 지연 또는 오류**
   - 네트워크 연결 상태 확인
   - 브라우저 콘솔(F12)에서 상세 오류 확인

**해결 방법:**
1. **이미지 파일 압축**
   - TinyPNG (https://tinypng.com/) 사용
   - Squoosh (https://squoosh.app/) 사용
   - 권장 크기: 썸네일 1MB 이하, 본문 이미지 각 2MB 이하

2. **브라우저 콘솔 로그 확인**
   - F12 → Console 탭
   - 에러 메시지와 함께 표시되는 원인 확인
   - 데이터 크기(MB) 확인

3. **localStorage 백업 확인**
   - API 저장 실패 시 자동으로 localStorage에 백업됨
   - ⚠️ **주의**: localStorage 백업은 사이트에 노출되지 않음
   - API 문제 해결 후 다시 저장 필요

4. **재시도**
   - 이미지 압축 후 다시 저장
   - 또는 외부 이미지 호스팅 URL 사용 (Imgur, Cloudinary 등)

**디버깅 팁:**
- 저장 시 콘솔에 표시되는 로그:
  - 📄 HTML Content length: xxx
  - 🎥 YouTube embeds detected: x
  - 📊 Total data size: x.xx MB
  - Response status: xxx
  - ✅ 성공 또는 ❌ 실패 메시지

### Q: 유튜브 영상을 추가했는데 링크로만 표시돼요 ⭐ NEW (v4.2.0)
A:
**이유:**
- Admin 페이지에서는 YouTube의 X-Frame-Options 정책으로 인해 미리보기가 제한될 수 있음
- 하지만 **상세 페이지에서는 정상적으로 재생됨**

**확인 방법:**
1. Admin에서 저장 후 포트폴리오 상세 페이지 확인 (`/portfolio-detail.html?id=xxx`)
2. 상세 페이지에서 유튜브 영상이 임베드되어 재생 가능

**Admin에서 YouTube 추가하는 방법:**
- 툴바의 비디오 아이콘 클릭 → URL 입력
- 또는 유튜브 URL을 복사하여 에디터에 붙여넣기
- 자동으로 임베드로 변환됨

**디버깅:**
- 브라우저 콘솔(F12)에서 YouTube 임베드 수 확인:
  - 🎥 YouTube embeds detected: x

### Q: 메인 페이지와 포트폴리오 페이지가 동기화 안 돼요 ⭐ 해결됨 (v4.1.0)
A:
- **이전**: Google Sheets와 API/localStorage 분리로 데이터 불일치
- **현재 (v4.1.0)**: 단일 데이터 소스 (API/localStorage)
- **해결**:
  1. Admin에서 포트폴리오 등록/수정/삭제
  2. 브라우저 캐시 삭제 (Ctrl+Shift+R 또는 Cmd+Shift+R)
  3. 페이지 새로고침
  4. 메인과 하위 페이지 모두 동일한 포트폴리오 표시
  5. 정렬 순서: **order 낮은 순**

### Q: 포트폴리오 순서를 어떻게 바꾸나요? ⭐ NEW
A:
1. Admin → 포트폴리오 관리
2. 수정할 포트폴리오 카드 하단의 "수정" 버튼 클릭
3. "표시 순서" (order) 필드 수정
   - **낮은 숫자 = 먼저 노출**
   - 예: 0, 1, 2, 3...
4. "저장" 클릭
5. 메인/하위 페이지 모두 자동 반영

### Q: 포트폴리오 썸네일이 안 보여요
A:
**파일 업로드한 경우:**
- 파일이 정상적으로 업로드되었는지 확인
- 미리보기가 표시되면 정상
- 브라우저 새로고침 후 확인

**URL 입력한 경우:**
1. 썸네일 URL이 유효한지 확인
2. 16:9 비율 이미지 권장 (예: 1920x1080)
3. HTTPS URL 사용 (HTTP는 브라우저에서 차단될 수 있음)
4. 이미지 호스팅: Imgur, Cloudinary 등 사용

### Q: 포트폴리오 클릭 시 영상이 재생되지 않아요
A:
- **이전 (v4.0 이하)**: 클릭 시 영상 팝업
- **현재 (v4.2.0)**: 클릭 시 상세 페이지로 이동 (`/portfolio-detail.html?id=xxx`)
- 상세 페이지에서 본문에 삽입된 유튜브 임베드 영상 시청 가능

### Q: 포트폴리오를 어떻게 삭제하나요?
A:
1. Admin → 포트폴리오 관리
2. 삭제할 포트폴리오 카드 하단의 "삭제" 버튼 클릭
3. 확인 팝업에서 "확인" 클릭
4. API와 localStorage에서 모두 삭제됨
5. 메인/하위 페이지에서 즉시 사라짐

### Q: 포트폴리오 영상이 재생되지 않아요 ⭐ 변경됨
A:
- 포트폴리오는 이제 개별 상세 페이지로 표시됩니다
- 유튜브 영상은 상세 페이지에서 임베드로 재생됩니다
- 여러 개의 영상을 추가할 수 있습니다

### Q: 띠배너 문구를 변경하고 싶어요
A: `index.html`에서 "상세페이지 리뉴얼" 텍스트를 찾아 수정하거나, 어드민에서 해당 제목의 공지사항을 수정하세요.

### Q: 포트폴리오 썸네일 비율이 이상해요
A: PC/태블릿에서는 정사각형(1:1), 모바일에서는 16:9로 자동 조정됩니다. CSS가 제대로 로드되지 않았다면 브라우저 캐시를 삭제해보세요.

### Q: 메인 페이지에 공지사항/포트폴리오가 안 보여요
A: 어드민 페이지에서 해당 항목의 "공개" 설정을 확인하세요. `is_visible`이 체크되어 있어야 메인 페이지에 표시됩니다.

### Q: Contact 폼 신청 데이터가 Admin에서 안 보여요
A: 
1. **구글 시트 확인**: Admin 페이지에서 "구글 시트 열기" 버튼 클릭
2. **localStorage 확인**: Admin 페이지에서 "localStorage 확인" 버튼으로 백업 데이터 확인
3. **새로고침**: Admin 페이지에서 "새로고침" 버튼 클릭하여 최신 데이터 로드
4. **브라우저**: 같은 브라우저, 같은 도메인에서 접속했는지 확인 (localStorage 공유 위해)

## 트러블슈팅

### 문제: 어드민 페이지에 로그인할 수 없음
**해결:** 
1. 비밀번호 확인: `vjsznftprwhk`
2. 브라우저 캐시 삭제 후 재시도
3. 다른 브라우저에서 시도

### 문제: 데이터가 저장되지 않음
**해결:**
1. 브라우저 콘솔(F12)에서 에러 확인
2. 필수 입력 항목이 모두 작성되었는지 확인
3. 네트워크 연결 상태 확인

### 문제: 비디오가 재생되지 않음
**해결:**
1. 영상 URL이 유효한지 확인
2. 영상이 공개 접근 가능한지 확인
3. MP4 형식 사용 권장
4. CORS 정책 확인

---

**최종 업데이트**: 2024년 12월 30일
**버전**: 4.0.0
**개발**: Selfish AI Lab

**주요 변경사항 (v4.0.0):** ⭐ 포트폴리오 시스템 대규모 개편
- ✅ **포트폴리오 상세 페이지** - portfolio-detail.html 신규 생성
- ✅ **개별 URL 접근** - 각 포트폴리오마다 고유 페이지 (/portfolio-detail.html?id=xxx)
- ✅ **리치 콘텐츠 에디터** - HTML 직접 작성 가능한 상세 내용 필드
- ✅ **다중 이미지 지원** - 여러 이미지 URL 추가 가능
- ✅ **다중 유튜브 임베드** - 여러 유튜브 영상 임베드 가능
- ✅ **클라이언트 & 날짜 정보** - 프로젝트 메타 정보 추가
- ✅ **Admin 에디터 개선** - 블로그 수준의 포트폴리오 작성 도구
- ✅ **SEO 최적화** - Open Graph 메타 태그 자동 생성
- ✅ **메인 페이지 연동** - 클릭 시 상세 페이지로 이동 (팝업 제거)
- ✅ **데이터 스키마 업데이트** - content, images, youtube_embeds 필드 추가
- ✅ **Google Sheets 연동 제거** - Admin에서 직접 등록/수정/삭제 (더 간편함)

**주요 변경사항 (v3.0.0):** ⭐ 대규모 업데이트
- ✅ **상담하기 페이지 추가** - consulting.html 신규 생성
- ✅ **토스페이먼츠 결제 연동** - 실제 운영 키로 결제 가능
- ✅ **결제 전 정보 수집 팝업** - 성함, 연락처, 이메일, 상담 내용 입력
- ✅ **상담 신청 관리 시스템** - Admin 페이지에 상담 신청 탭 추가
- ✅ **결제 내역 관리 시스템** - Admin 페이지에 결제 내역 탭 추가
- ✅ **CSV 다운로드 기능** - 상담 신청 및 결제 내역 CSV로 내보내기
- ✅ **결제 성공/실패 페이지** - payment-success.html, payment-fail.html
- ✅ **네비게이션 업데이트** - 상담하기 메뉴 추가
- ✅ **localStorage 기반 데이터 저장** - 상담 신청 및 결제 내역 자동 저장
- ✅ **실시간 통계 대시보드** - 총 상담 신청, 결제 완료, 결제 대기
- ✅ **UI 간소화** - 불필요한 상담 신청 폼 제거, 패키지 선택 → 결제로 직진

**주요 변경사항 (v2.1.0):**
- ✅ **구글 시트 연동** - Contact 폼 데이터 자동 저장 및 불러오기
- ✅ **localStorage 백업** - 브라우저 로컬 스토리지에 자동 백업
- ✅ Admin 페이지 "구글 시트 열기" 버튼 추가
- ✅ 포트폴리오 썸네일 정사각형 fit (object-fit: cover)
- ✅ 포트폴리오 태그 스타일 변경 (#태그명)
- ✅ 메인 배너 배경 이미지 최적화 (27KB)
- ✅ 공지사항 섹션 반응형 개선 (1개/2개/0개 처리)
- ✅ Admin 상태 관리 단순화

**주요 변경사항 (v2.0.0):**
- ✅ 어드민 페이지 추가 (비밀번호 인증)
- ✅ 공지사항 관리 시스템 구현
- ✅ 포트폴리오 관리 시스템 구현
- ✅ 문의 관리 시스템 구현
- ✅ DB 기반 동적 콘텐츠 로딩
- ✅ 띠배너-공지사항 연동
- ✅ 비디오 팝업 재생 기능
- ✅ 반응형 비디오 썸네일
