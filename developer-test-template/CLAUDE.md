# CLAUDE.md — 개발자 성격 테스트 프로젝트

## 프로젝트 개요

개발자 성격 테스트 웹앱입니다. 10개의 질문에 답하면 개발자 유형(frontend, backend, fullstack, data, mobile, devops, gamedev, ai)을 결과로 보여줍니다.

- **백엔드 서버**: `developer-test-server/` (Express, `http://localhost:3000`)
- **프론트엔드**: `developer-test-template/` (React + Vite, 현재 디렉토리)

---

## 기술 스택

| 항목 | 선택 |
|---|---|
| 언어 | JavaScript (`.js`, `.jsx`) |
| 프레임워크 | React 19 + Vite 7 |
| 라우팅 | React Router v7 |
| 스타일링 | TailwindCSS v4 |
| 서버 상태 | TanStack Query v5 |
| 전역 상태 | Zustand v5 |
| HTTP 클라이언트 | axios |
| API 모킹 | MSW v2 |
| 패키지 매니저 | pnpm |
| 린터 | ESLint v9 + `@tanstack/eslint-plugin-query` |
| 포매터 | Prettier 3 + `prettier-plugin-tailwindcss` |
| Git 훅 | Husky + lint-staged |

---

## 주요 명령어

```bash
pnpm dev        # 개발 서버 실행 (MSW 자동 활성화)
pnpm build      # 프로덕션 빌드
pnpm lint       # ESLint 검사
pnpm preview    # 빌드 결과 미리보기
```

백엔드 서버 실행 (별도 터미널):

```bash
cd ../developer-test-server
npm install
npm start       # http://localhost:3000
```

---

## 프로젝트 구조

```
developer-test-template/
├── src/
│   ├── api/
│   │   ├── instance.js        — axios 인스턴스 설정
│   │   ├── interceptors.js    — axios 인터셉터 (필요 시)
│   │   └── services/
│   │       └── index.js       — API 서비스 함수
│   ├── hooks/
│   │   ├── queries/
│   │   │   └── index.js       — TanStack Query useQuery/useSuspenseQuery 훅
│   │   └── mutations/
│   │       └── index.js       — TanStack Query useMutation 훅
│   ├── mocks/
│   │   ├── browser.js         — MSW worker 설정
│   │   └── handlers.js        — MSW 핸들러 목록
│   ├── store/
│   │   └── index.js           — Zustand 전역 상태
│   ├── pages/
│   │   └── HomePage.jsx       — 페이지 컴포넌트
│   ├── components/            — 공통 컴포넌트 (필요 시 생성)
│   ├── lib/
│   │   └── query.js           — QueryClient 설정
│   ├── assets/                — 이미지 (.webp 포맷 사용 중)
│   ├── App.jsx                — 라우팅 설정
│   ├── App.css                — @theme 토큰 정의
│   ├── main.jsx               — 엔트리 포인트 (MSW 초기화 포함)
│   └── index.css              — 전역 스타일
├── docs/
│   └── CONVENTIONS.md         — git 컨벤션 (커밋, 브랜치, PR)
├── public/
│   └── mockServiceWorker.js   — MSW 서비스 워커
└── .claude/
    ├── agents/                — 서브에이전트 정의
    └── skills/                — 스킬 정의
```

---

## API 명세

백엔드 API 명세는 `developer-test-server/docs/API.md`를 참고합니다.

| 메서드 | 경로 | 설명 |
|---|---|---|
| `GET` | `/api/questions` | 전체 질문 목록 (10개) |
| `GET` | `/api/questions/:id` | 특정 질문 조회 |
| `GET` | `/api/results/:type` | 개발자 타입별 결과 |
| `POST` | `/api/submit` | 답변 제출 → 결과 반환 |

---

## 코드 작성 규칙

### 스타일링

- TailwindCSS 유틸리티 클래스를 사용합니다.
- `App.css`에 `@theme` 블록으로 커스텀 토큰이 정의된 경우 해당 클래스를 사용합니다.
- `style={{ }}` 인라인 스타일 사용 금지.
- 하드코딩 색상값(`bg-[#ffffff]`) 사용 금지.

### 파일 확장자

- 컴포넌트: `.jsx`
- 로직/유틸: `.js`
- TypeScript 사용 금지.

### 경로 별칭

- `vite.config.js`에 path alias 미설정 — 상대 경로를 사용합니다.

### 컴포넌트 구조

```jsx
// 컴포넌트명은 PascalCase
export default function MyComponent() {
  return <div className="...">...</div>
}
```

### API 레이어 규칙

- 페이지/컴포넌트에서 axios 직접 호출 금지.
- `src/api/services/index.js`에 서비스 함수 정의 → `src/hooks/queries/` 또는 `src/hooks/mutations/`의 훅으로 감싸서 사용.

### MSW

- 개발 환경에서 `main.jsx`가 MSW를 자동으로 시작합니다 (`NODE_ENV === 'development'`).
- 새 API 핸들러는 `src/mocks/handlers.js`의 `handlers` 배열에 추가합니다.

---

## Git 컨벤션 요약

`docs/CONVENTIONS.md` 전문 참조.

**커밋**: `<type>: <설명>` (50자 이내, 마침표 없음)
- 허용 type: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`, `revert`

**브랜치**: `<type>/<이슈번호>-<short-description>` (소문자, 하이픈)
- 예: `feature/123-result-page`, `fix/456-submit-error`

**브랜치 구조**: `main` ← `develop` ← `feature/*`, `fix/*`

---

## 에이전트 / 스킬

| 이름 | 유형 | 역할 |
|---|---|---|
| `plan-agent` | agent | 구현 전 단계별 계획 수립 |
| `dev-agent` | agent | 컴포넌트/페이지 구현, API 연동 |
| `refactor-agent` | agent | 기능 변경 없는 코드 품질 개선 |
| `code-reviewer` | agent | PR 수준 코드 리뷰 |
| `/api-gen` | skill | API 서비스 함수 + MSW 핸들러 + Query 훅 자동 생성 |
| `/msw-maker` | skill | MSW 핸들러 단독 생성 |
| `/git-sync` | skill | git add → commit → push 한번에 |
| `/branch-reset` | skill | feature 브랜치 정리 → develop 최신화 → 새 브랜치 생성 |
