# 🎨 Selfish AI Lab 웹사이트 수정 가이드

이 문서는 웹사이트의 각 섹션을 수정하는 방법을 안내합니다.

## 📍 주요 섹션 위치 및 수정 방법

### 1️⃣ 메인 배너 (Hero Section)
**위치:** `index.html` - `<!-- Hero Section -->`

**수정 가능 항목:**
- 메인 타이틀: `전환을 설계하는 전략형 AI 팀`
- 설명 문구: `AI 시대에 가장 전략적으로 작동하는...`
- 버튼 텍스트 및 링크

**예시:**
```html
<h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight">
    전환을 설계하는 전략형 AI 팀  <!-- 이 부분을 수정 -->
</h1>
```

---

### 2️⃣ 전광판 배너 (Marquee Banner)
**위치:** `index.html` - `<!-- Marquee Banner Section -->`

**수정 방법:**
```html
<span class="marquee-text text-4xl md:text-5xl font-bold">
    ✨ Selfish AI Lab 오픈 ✨  <!-- 여기 텍스트 수정 -->
</span>
```

---

### 3️⃣ 공지사항 (Announcements)
**위치:** RESTful API를 통해 관리됩니다.

**수정 방법:**
공지사항은 데이터베이스에 저장되어 있습니다. 새 공지를 추가하려면:

```javascript
// 브라우저 콘솔에서 실행 또는 API 호출
await fetch('tables/announcements', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
        title: '새로운 공지 제목',
        content: '공지 내용입니다.',
        category: 'notice', // 'notice' 또는 'event'
        is_pinned: false,
        date: new Date().toISOString()
    })
});
```

**또는 저에게 요청:**
"공지사항에 '~~' 제목으로 새 공지 추가해줘"

---

### 4️⃣ 포트폴리오 프로젝트
**위치:** `index.html` - `<!-- Portfolio Section -->`

**현재 상태:** 3개의 샘플 프로젝트 카드

**수정 방법:**
```html
<div class="dark-card rounded-2xl shadow-lg overflow-hidden hover-lift border">
    <div class="h-48 bg-gradient-to-br from-primary/20 to-primary/30 flex items-center justify-center">
        <i class="fas fa-briefcase text-6xl text-gray-900 opacity-50"></i>
    </div>
    <div class="p-6">
        <h3 class="text-xl font-bold mb-2 text-gray-100">프로젝트 제목</h3> <!-- 수정 -->
        <p class="text-gray-400 mb-4">프로젝트 설명</p> <!-- 수정 -->
        <div class="flex flex-wrap gap-2">
            <span class="px-3 py-1 bg-primary/20 text-gray-900 rounded-full text-sm font-semibold">태그1</span> <!-- 수정 -->
        </div>
    </div>
</div>
```

---

### 5️⃣ 소개 섹션 (About)
**위치:** `index.html` - `<!-- About + Differentiators Section -->`

**수정 가능 항목:**
- 팀 소개 문구
- 차별점 3가지 (전환 중심 설계, AI 도구 전략적 활용, 워크플로우 이전)

**예시:**
```html
<p class="text-xl md:text-2xl font-medium text-gray-100">
    우리는 2014~2022년, AI 이전의 디지털 마케팅 시대부터<br>
    다양한 서비스·커머스·교육 시장에서 <strong class="gradient-text">전환이 일어나는 패턴을 직접 경험한 팀</strong>입니다.
    <!-- 이 부분 수정 가능 -->
</p>
```

---

### 6️⃣ 서비스 & 프로세스 (Service & Process)
**위치:** `index.html` - `<!-- Service & Process Section -->`

**프로세스 4단계:**
1. 전환 목표 분석
2. 전략 설계
3. 실행 및 제작
4. 이전 및 교육

**서비스 4가지:**
1. 전략 크리에이티브 설계
2. AI 콘텐츠 제작
3. 워크플로우 구축
4. 내부 팀 교육

**수정 예시:**
```html
<h4 class="text-xl font-bold mb-2 text-gray-100">전환 목표 분석</h4> <!-- 제목 수정 -->
<p class="text-gray-400">브랜드의 핵심 전환 목표와 타겟 유저 분석</p> <!-- 설명 수정 -->
```

---

### 7️⃣ 클라이언트 & 후기 (Clients & Testimonials)
**위치:** `index.html` - `<!-- Clients & Testimonials Section -->`

**클라이언트 로고:**
- 현재: `assets/client-logo.png` (15개 반복)
- 수정: 각 로고 이미지를 실제 클라이언트 로고로 교체

**후기 수정 예시:**
```html
<p class="text-gray-300 text-lg leading-relaxed mb-6">
    "단순히 영상만 제작하는 게 아니라..." <!-- 후기 내용 수정 -->
</p>
<div class="border-t border-primary/20 pt-4">
    <p class="text-gray-100 font-semibold">A사 마케팅 팀장</p> <!-- 이름/직함 수정 -->
    <p class="text-gray-400 text-sm">커머스 업종</p> <!-- 업종 수정 -->
</div>
```

---

### 8️⃣ 인스타그램 (Instagram)
**위치:** `index.html` - `<!-- Instagram Section -->`

**수정 가능 항목:**
- 인스타그램 계정: `@selfishai.lab`
- 인스타그램 URL: `https://www.instagram.com/selfishai.lab`
- 포스트 플레이스홀더 (실제 임베드로 교체 가능)

---

### 9️⃣ 문의 (Contact)
**위치:** `index.html` - `<!-- Contact Section -->`

**수정 가능 항목:**
- 이메일: `contact@aihunters.kr`
- 연락처 정보

**예시:**
```html
<a href="mailto:contact@aihunters.kr" class="text-3xl font-semibold text-primary hover:text-secondary transition">
    contact@aihunters.kr <!-- 이메일 수정 -->
</a>
```

---

## 🎨 디자인 요소 수정

### 브랜드 컬러 변경
**위치:** `index.html` - `<script>` 태그 내

```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: '#DEE331',   // 메인 브랜드 컬러
                secondary: '#c5ca28', // 보조 컬러
                dark: '#1a1a1a',      // 다크 배경
            }
        }
    }
}
```

### 브랜드 이름 변경
**네비게이션:** `Selfish AI Lab`
**푸터:** 저작권 정보

---

## 🖼️ 이미지 교체

### 1. 팀 사진 배경
**파일:** `assets/team-photo.jpg`
**위치:** About 섹션 배경
**교체 방법:** 새 이미지를 같은 이름으로 업로드

### 2. 클라이언트 로고
**파일:** `assets/client-logo.png`
**개수:** 15개 (3줄 × 5개)
**교체 방법:**
- 개별 로고 파일 업로드 (예: `client-1.png`, `client-2.png`, ...)
- HTML에서 각 이미지 경로 수정

---

## ⚙️ JavaScript 기능 수정

### 공지사항 표시 개수
**파일:** `js/main.js`

```javascript
const response = await fetch(`tables/announcements?limit=2&sort=-date`);
// limit=2 를 원하는 개수로 변경
```

### 전광판 속도 조절
**위치:** `index.html` - `@keyframes marquee`

```css
.marquee-content {
    animation: marquee 40s linear infinite; /* 40s를 원하는 속도로 변경 */
}
```

---

## 🚀 빠른 수정 요청 템플릿

저에게 이렇게 요청하시면 바로 수정해드립니다:

1. **"메인 배너 문구를 '[새 문구]'로 바꿔줘"**
2. **"포트폴리오 프로젝트를 [프로젝트명1, 2, 3]으로 바꿔줘"**
3. **"클라이언트 후기를 [실제 후기]로 교체해줘"**
4. **"서비스 내용을 [구체적 내용]으로 수정해줘"**
5. **"이메일 주소를 [새 이메일]로 바꿔줘"**
6. **"브랜드 컬러를 [새 컬러 코드]로 바꿔줘"**

---

## 📞 도움이 필요하신가요?

구체적으로 어떤 부분을 수정하고 싶으신지 말씀해주시면, 제가 직접 수정해드리겠습니다! 😊
