---
name: api-gen
description: API 명세를 입력하면 axios 서비스 함수, MSW 핸들러, TanStack Query 훅을 자동 생성합니다. API 연동 코드 생성, MSW 목업 생성, useQuery/useMutation 훅 생성이 필요할 때 사용합니다.
allowed-tools: Read, Write, Edit, Bash, Grep, Glob
argument-hint: <METHOD /path> (예: POST /api/submit)
---

# API Generator — API 명세 기반 코드 생성기

`developer-test-server/docs/API.md`에서 엔드포인트 정보를 추출하여 axios 서비스 함수, MSW 핸들러, TanStack Query 훅을 한 번에 생성합니다.

## 실행 시 첫 단계: API 명세 확인

스킬이 호출되면 `developer-test-server/docs/API.md`를 읽어 엔드포인트 정보(경로, 메서드, request body, response 구조)를 파악합니다.

## 사전 조건: axios 인스턴스 확인

코드 생성 전에 `src/api/instance.js`에 axios 인스턴스가 설정되어 있는지 확인한다.

stub 상태(주석만 있는 경우)이면 아래 내용으로 채운다:

```js
// src/api/instance.js
import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
})
```

이미 구현되어 있으면 기존 파일을 그대로 사용한다.

## 입력 형식

```
/api-gen METHOD /path
```

예시:

```
/api-gen GET /api/questions
/api-gen GET /api/questions/:id
/api-gen GET /api/results/:type
/api-gen POST /api/submit
```

## 입력 검증

- METHOD와 PATH가 모두 있는지 확인한다.
- `developer-test-server/docs/API.md`에 해당 엔드포인트가 존재하는지 확인한다.
- 없으면 비슷한 경로를 제안하고 재입력을 요청한다.

## 코드 생성 절차

### Step 1: API 명세 추출

`developer-test-server/docs/API.md`에서 해당 엔드포인트의 정보를 추출한다:

1. path parameter (`:id`, `:type` 등) 확인
2. query parameter 확인
3. request body 구조 확인 (POST/PUT/PATCH)
4. response 구조 확인 (예시 JSON 기반)

### Step 2: axios 서비스 함수 추가

`src/api/services/index.js`에 서비스 함수를 추가한다. 기존 내용을 읽고 아래 패턴으로 **append**한다.

**GET 요청:**

```js
// src/api/services/index.js
import { api } from '../instance'

// GET /api/questions — 전체 질문 목록 조회
export const getQuestions = async () => {
  const { data } = await api.get('/api/questions')
  return data
}
```

**GET + path parameter:**

```js
// GET /api/questions/:id — 특정 질문 조회
export const getQuestion = async (id) => {
  const { data } = await api.get(`/api/questions/${id}`)
  return data
}
```

**POST:**

```js
// POST /api/submit — 테스트 결과 제출
export const submitAnswers = async (answers) => {
  const { data } = await api.post('/api/submit', { answers })
  return data
}
```

### Step 3: MSW 핸들러 추가

`src/mocks/handlers.js`를 읽고 기존 `handlers` 배열에 핸들러를 **추가**한다.

**GET 요청:**

```js
// src/mocks/handlers.js
import { http, HttpResponse } from 'msw'

export const handlers = [
  // GET /api/questions — 전체 질문 목록 조회
  http.get('/api/questions', () => {
    return HttpResponse.json([
      {
        id: 1,
        text: '새로운 프로젝트를 시작할 때 가장 먼저 하는 일은?',
        options: [
          { text: '사용자가 볼 화면부터 디자인한다', type: 'frontend' },
          { text: '데이터베이스 구조를 먼저 설계한다', type: 'backend' },
        ],
      },
    ])
  }),
]
```

**GET + path parameter:**

```js
  // GET /api/questions/:id — 특정 질문 조회
  http.get('/api/questions/:id', ({ params }) => {
    return HttpResponse.json({
      id: Number(params.id),
      text: '새로운 프로젝트를 시작할 때 가장 먼저 하는 일은?',
      options: [
        { text: '사용자가 볼 화면부터 디자인한다', type: 'frontend' },
        { text: '데이터베이스 구조를 먼저 설계한다', type: 'backend' },
      ],
    })
  }),
```

**POST:**

```js
  // POST /api/submit — 테스트 결과 제출
  http.post('/api/submit', () => {
    return HttpResponse.json({
      type: 'frontend',
      emoji: '🐝✨',
      name: '프론트엔드 벌',
      title: '예쁜 걸 사랑하는 디자이너 벌',
      description: '사용자가 보는 화면을 아름답게 만드는 것이 가장 큰 즐거움!',
      characteristics: ['디테일에 강한 관찰력', 'UI/UX 감각이 뛰어나다'],
      hashtags: ['#React', '#CSS', '#UI'],
    })
  }),
```

**핸들러 생성 규칙:**

- MSW는 상대 경로를 사용한다 (baseURL 불필요, MSW가 자동 매칭).
- `developer-test-server/docs/API.md`의 response 예시를 기반으로 현실적인 한국어 더미 데이터를 생성한다.
- 에러 핸들러는 생성하지 않는다.
- `request.json()` 등 결과를 사용하지 않는 호출은 작성하지 않는다.
- 204 응답은 `new HttpResponse(null, { status: 204 })`를 사용한다.

### Step 4: TanStack Query 훅 추가

**GET 요청 → `src/hooks/queries/index.js`에 추가:**

```js
// src/hooks/queries/index.js
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query'
import { getQuestions, getQuestion } from '../../api/services/index'

// GET /api/questions
export const questionsQueries = {
  all: () => queryOptions({ queryKey: ['questions'] }),
  list: () =>
    queryOptions({
      queryKey: [...questionsQueries.all().queryKey, 'list'],
      queryFn: getQuestions,
    }),
}

export function useQuestions() {
  return useSuspenseQuery(questionsQueries.list())
}

// GET /api/questions/:id
export const questionQueries = {
  detail: (id) =>
    queryOptions({
      queryKey: ['questions', 'detail', id],
      queryFn: () => getQuestion(id),
    }),
}

export function useQuestion(id) {
  return useSuspenseQuery(questionQueries.detail(id))
}
```

**POST/PUT/PATCH/DELETE → `src/hooks/mutations/index.js`에 추가:**

```js
// src/hooks/mutations/index.js
import { useMutation } from '@tanstack/react-query'
import { submitAnswers } from '../../api/services/index'

// POST /api/submit
export function useSubmitAnswers() {
  return useMutation({
    mutationFn: submitAnswers,
  })
}
```

**훅 생성 규칙:**

- 모든 API 호출은 `src/api/services/index.js`의 서비스 함수를 통해 호출한다. 훅 내에서 axios를 직접 호출하지 않는다.
- GET 요청은 반드시 `queryOptions` factory 패턴으로 생성한다.
- queryKey는 도메인 > 액션 > 파라미터 순서로 계층적으로 설계한다.
- path parameter가 있으면 훅의 인자로 받고 queryKey에 포함한다.
- 기존 파일 내용을 읽고 동일한 패턴으로 **append**한다.

## 출력

생성 완료 후 아래 내용을 출력한다:

```
✅ API 코드 생성 완료: {METHOD} {path}

수정된 파일:
- src/api/instance.js       — axios 인스턴스 (신규 설정 시)
- src/api/services/index.js — {함수명} 서비스 함수 추가
- src/mocks/handlers.js     — {METHOD} {path} 핸들러 추가
- src/hooks/queries/index.js    — {useHookName} 훅 추가  (GET인 경우)
- src/hooks/mutations/index.js  — {useHookName} 훅 추가  (POST/PUT/PATCH/DELETE인 경우)
```
