# 포토 드림 트래블 SEO·GEO 업데이트 안내

업데이트 날짜: 2026-12-18

## 이번 업데이트의 핵심

- **검색 의도에 맞춘 메인 페이지 최적화**: 무료 AI 배경 제거, 세계 명소 사진 합성, 방구석 여행 인생샷을 자연스럽게 담은 제목·설명·OG/Twitter 카드로 정리했습니다.
- **중복 영문 문단 제거 및 한국어 본문 정리**: 메인 페이지의 영문 중복 문단을 제거하고, `lang="ko"`에 맞는 한국어 본문으로 통일했습니다.
- **구조화 데이터 강화**: `WebSite`, `Organization`, `WebApplication`, `HowTo`, `FAQPage`, `BreadcrumbList` JSON-LD를 추가·보강했습니다.
- **랜드마크 전용 SEO/GEO 페이지 8개 신규 생성**:
  - `destinations/paris-eiffel-tower.html`
  - `destinations/swiss-alps.html`
  - `destinations/new-york-times-square.html`
  - `destinations/tokyo-shibuya.html`
  - `destinations/kyoto.html`
  - `destinations/rome-colosseum.html`
  - `destinations/seoul-gyeongbokgung.html`
  - `destinations/london-big-ben.html`
- **내부 링크 강화**: 메인 페이지에 ‘세계 명소 사진 가이드 8선’ 섹션을 추가하고, 랜드마크 카드와 상세 정보 영역에서 전용 페이지로 이동할 수 있게 했습니다.
- **GEO 대응**: `llms.txt`(루트 및 `public/`)와 확장된 `robots.txt`로 검색 엔진 및 AI 크롤러(`*`, `Googlebot`, `Yeti`, `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Claude-SearchBot`)를 안내합니다.
- **사이트맵 갱신**: 메인·전용 랜드마크 8개·기존 안내 페이지를 포함해 총 13개 URL로 갱신했습니다.

## 보존한 항목

- `google8ba2b2b468406673.html` (Google Site Verification)
- `naver96a18eb611c535ebc297cd21462fff4e.html` (Naver Site Verification)
- `ads.txt`
- Google AdSense 스크립트 및 게시자 ID `ca-pub-8987431890843095`

위 파일과 태그는 내용을 변경하지 않았습니다.

## 빌드 및 배포 방법

```bash
npm install
npm run build
```

- 빌드 결과물은 `dist/`에 생성됩니다.
- Cloudflare Pages에 직접 배포할 경우 `dist/` 폴더를 업로드하거나, GitHub 저장소에 소스 변경 사항을 커밋·푸시하면 Cloudflare Pages의 빌드 설정(`npm run build`, 출력 디렉터리 `dist`)에 따라 자동 배포됩니다.
- 이번 작업 환경에서는 Node.js 22.24.0 기준 `npm run build`가 오류 없이 완료되었으며, `dist/`에 `index.html`, `llms.txt`, `sitemap.xml`, `robots.txt`, `ads.txt`, 8개 `destinations/*.html` 페이지가 생성되는 것을 확인했습니다.

## 배포 후 확인 체크리스트

1. `https://product-bakone.pages.dev/robots.txt`에 `Sitemap:` 줄과 AI 크롤러 허용 규칙이 표시되는지 확인
2. `https://product-bakone.pages.dev/sitemap.xml`에 13개 URL이 표시되는지 확인
3. `https://product-bakone.pages.dev/llms.txt`가 200 응답으로 열리는지 확인
4. Google Search Console에 `sitemap.xml` 제출 및 주요 전용 페이지 색인 요청
5. 네이버 서치어드바이저에 `sitemap.xml` 제출 및 `robots.txt` 확인
6. AdSense 승인 상태 및 광고 게재가 유지되는지 확인

> 참고: `npm run build` 중 `<script src="main.js">`가 `type="module"`이 아니라는 Vite 안내 메시지가 출력될 수 있습니다. 기존 구조를 유지하기 위한 정보성 메시지이며 빌드는 정상 완료됩니다. `dist/main.js`도 `public/main.js`와 동일하게 최신 내용으로 포함됩니다.
