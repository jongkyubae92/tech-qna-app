# 💻 TechQ&A 노트 (개발자 기술 면접 Q&A 아카이브)

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-v7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Deployment-000000?style=flat-square&logo=vercel&logoColor=white)

> **핵심 CS 및 프론트엔드 기술 면접 질문을 체계적으로 기록하고 복습하기 위한 SPA(Single Page Application) 웹 서비스**<br><br>
> React의 컴포넌트 계층 설계, 커스텀 훅을 통한 비동기 데이터 분리, 그리고 Supabase BaaS 연동을 통한 전체 CRUD 파이프라인을 구현함<br><br>
> 외부 접속 URL : [https://tech-qna-app.vercel.app](https://tech-qna-app.vercel.app) (또는 Visit 버튼으로 열린 배포 URL)<br><br>
> GitHub 레포지토리 URL : [https://github.com/jongkyubae92/tech-qna-app](https://github.com/jongkyubae92/tech-qna-app)

<br><br><br>

## 1. ✨ 주요 기능 (Key Features)
### (1) **대시보드 홈 (`/`)**
   * 서비스 소개 및 최신 등록된 면접 질문 3건 요약 카드 제공<br><br>

### (2) **질문 목록 및 실시간 필터링 (`/qna`)**
   * **카테고리 필터:** `전체`, `React`, `JavaScript`, `CS`, `Database`별 즉시 분류<br>
   * **키워드 검색:** 질문 제목 및 모범 답변 본문 내 실시간 텍스트 검색 (`useMemo` 최적화)<br><br>

### (3) **질문 상세 조회 및 삭제 (`/qna/:id`)**
   * 질문 본문, 난이도(`하`/`중`/`상`), 작성일, 모범 답변 상세 열람<br>
   * 삭제 확인 모달(`window.confirm`) 및 비동기 삭제 처리 후 토스트 알림 제공<br><br>

### (4) **질문 등록 및 수정 (`/qna/new`, `/qna/:id/edit`)**
   * 필수 입력값 및 답변 최소 길이(10자 이상) 유효성 검증(Validation)<br>
   * 입력 내용이 실제 카드 UI에 어떻게 보일지 즉시 확인하는 **실시간 카드 미리보기** 지원<br><br>

### (5) **사용자 경험(UX) 상태 처리**
   * 네트워크 요청 상태에 따른 **로딩 스피너(`Loading`)**, **에러 재시도(`ErrorState`)**, **빈 목록 안내(`EmptyState`)** 분기 처리<br>
   * 전역 `Context API`(`ToastContext`)를 활용한 작업 완료/실패 피드백 토스트 메시지 구현<br><br>


<br><br><br>

## 2. 🛠 기술 스택 (Tech Stack)

| 구분: | 기술: | 선정 이유 |
| :---: | :---: | :---: |
| **Frontend** | React 19, Vite | 컴포넌트 기반 UI 모듈화 및 빠른 로컬 개발 환경 구축 |
| **Routing** | React Router DOM v7 | 중첩 라우팅(`Outlet`)을 통한 공통 레이아웃 유지 및 동적 파라미터(`:id`) 처리 |
| **State Management** | React Hooks, Context API | 서버 상태는 커스텀 훅으로 분리하고, 전역 알림 UI는 Context로 경량 관리 |
| **Backend / DB** | Supabase (PostgreSQL) | 별도 서버 구축 없이 REST API 기반 CRUD 및 PostgreSQL 데이터 영속성 확보 |
| **Deployment** | Vercel | GitHub 연동 자동 배포 및 `vercel.json` 리라이트를 통한 SPA 라우팅 새로고침 대응 |


<br><br><br>

## 3. 📂 프로젝트 구조 (Directory Structure)

```text
1-2 tech-qna-app/
├── public/                 # 정적 에셋
├── src/
│   ├── components/         # 재사용 가능한 UI 컴포넌트 (Button, Input, Select, Textarea, AsyncState, QnaForm, QnaCard 등)
│   ├── context/            # 전역 상태 관리 (ToastContext.jsx)
│   ├── hooks/              # Supabase 비동기 데이터 패칭 커스텀 훅 (useQnaList.js, useQnaDetail.js)
│   ├── lib/                # 외부 서비스 클라이언트 설정 (supabase.js)
│   ├── pages/              # 라우트별 페이지 컴포넌트 (Home, QnaList, QnaDetail, QnaCreate, QnaEdit, NotFound)
│   ├── App.jsx             # 전체 라우팅 테이블 및 전역 Provider 구성
│   ├── index.css           # 전역 스타일 및 반응형 카드·폼 디자인 시스템
│   └── main.jsx            # React 엔트리 포인트
├── .env                    # 환경변수 (Git 추적 제외)
├── .gitignore              # Git 무시 파일 목록
├── vercel.json             # Vercel SPA 새로고침 404 방지 설정
└── package.json            # 프로젝트 의존성 및 실행 스크립트
```


<br><br><br>

## 4. 🧩 React 설계와 데이터 흐름 (Design Notes)

### (1) 컴포넌트는 왜 필요하고, 어떤 기준으로 나눴나

**컴포넌트 없이 만들면** 버튼을 쓰는 곳마다 같은 코드를 복사해야 합니다.
```jsx
// 목록 페이지
<button className="btn btn-primary">+ 새 질문 등록</button>
// 상세 페이지
<button className="btn btn-danger">삭제하기</button>
// 등록 페이지
<button className="btn btn-primary">질문 등록하기</button>
```
버튼 모양을 바꾸려면 이 코드를 **하나하나 찾아서 모두 고쳐야** 하고, 하나라도 빠뜨리면 그 버튼만 모양이 달라집니다.

**컴포넌트로 만들면** 버튼 모양은 한 파일에만 있고, 쓰는 곳에서는 이름만 부릅니다.
```jsx
// components/Button.jsx: 버튼 모양은 여기 한 곳에만 있음
export default function Button({ children, variant = 'primary', disabled, onClick }) {
  return <button className={`btn btn-${variant}`} disabled={disabled} onClick={onClick}>{children}</button>;
}

// 쓰는 곳
<Button>+ 새 질문 등록</Button>
<Button variant="danger">삭제하기</Button>
```
버튼 모양을 바꾸고 싶으면 `Button.jsx` **한 곳만** 고치면 모든 화면이 함께 바뀝니다.<br><br>


**컴포넌트를 나눈 기준은 하나입니다. "두 번 이상 쓰이면 블록으로 뺀다."**
- `pages` = 주소 하나당 화면 하나 (예: `/qna` → 목록 화면)
- `components` = 여러 화면에서 갖다 쓰는 부품 <br><br>

| 종류 | 컴포넌트 | 받는 값(props) | 값에 따라 달라지는 것 |
| :---: | :---: | --- | --- |
| **입력 부품** | `Button` | `variant`, `disabled`, `onClick` | 색(파랑/회색/빨강), 눌림 여부 |
| | `Input` | `label`, `value`, `error` | 라벨, 입력값, 아래 에러 문구 |
| | `Select` | `label`, `options` | 선택지 목록 (카테고리/난이도) |
| | `Textarea` | `label`, `rows`, `error` | 높이, 에러 문구 |
| **상태 표시 부품** | `Loading` | `message` | 로딩 문구 |
| | `ErrorState` | `message`, `onRetry` | 에러 문구, "다시 시도" 버튼 |
| | `EmptyState` | `message`, `action` | 빈 화면 문구, 아래 버튼 |
| | `AsyncState` | `loading`, `error`, `isEmpty` | 위 3개와 실제 내용 중 **무엇을 보여줄지** 결정 |
| **Q&A 부품** | `QnaCard` | `item` | 카드에 나오는 질문 내용 |
| | `QnaList` | `items` | 몇 개의 카드를 그릴지 |
| | `QnaForm` | `initialData`, `onSubmit`, `isSubmitting` | 빈 폼(등록) / 채워진 폼(수정), "저장 중..." 표시 |
| **틀** | `Layout` | (없음) | 모든 페이지에 같은 상단 메뉴 |

> 예: `QnaForm` 하나를 **등록 화면과 수정 화면이 같이** 씁니다. `initialData`를 주면 수정용, 안 주면 등록용입니다.

<br>

### (2) props와 state의 차이, 상태는 어디에 뒀나
- **props** = 컴포넌트를 쓸 때 **밖에서 넣어 주는 값**입니다. 받은 컴포넌트는 읽기만 하고 바꿀 수 없습니다.
- **state** = 컴포넌트가 **안에서 직접 들고 있다가 바꾸는 값**입니다. `setState`로 바꾸면 화면이 다시 그려집니다.

```jsx
// props: 목록 페이지가 Button에 "빨간 버튼으로 나와"라고 넣어 줌
<Button variant="danger">삭제하기</Button>

// state: QnaForm이 입력 중인 글자를 직접 들고 있다가, 글자를 칠 때마다 바꿈
const [formData, setFormData] = useState({ title: '', answer: '' });
```

| | props | state |
| :---: | --- | --- |
| 값을 정하는 곳 | 컴포넌트 **밖** (부모) | 컴포넌트 **안** (자기 자신) |
| 받은 쪽에서 바꿀 수 있나 | ❌ 읽기만 | ✅ `setState`로 바꿈 |
| 이 프로젝트 예시 | `variant`, `items`, `onSubmit` | `formData`, `selectedCategory`, `isSubmitting` |

<br>

**상태를 어디에 둘지는 "이 값을 누가 쓰나?"로 정했습니다.**

| 상태 | 둔 곳 | 이유 |
| --- | --- | --- |
| 입력 중인 글자 `formData` | `QnaForm` | 폼만 씀 |
| 필터·검색어 | `QnaListPage` | 목록 페이지만 씀 |
| 저장 중 여부 `isSubmitting` | 등록/수정 페이지 | 실제 저장 요청을 페이지가 하니까 |
| 서버 데이터 + 로딩/에러 | 커스텀 훅 `useQnaList`, `useQnaDetail` | 여러 페이지가 같이 씀 |
| 알림(토스트) | 전역 `ToastContext` | 페이지가 바뀌어도 떠 있어야 함 |

<br>

**데이터는 두 방향으로 움직이고, 둘 다 props를 씁니다.** 차이는 props로 넘기는 게 **값**이냐 **함수**냐입니다.

- ⬇️ **아래로 (부모가 값과 함수를 props로 넘김):** 부모가 가진 데이터를 자식에게 내려줍니다.
```jsx
// pages/QnaListPage.jsx → components/QnaList.jsx → components/QnaCard.jsx
<QnaList items={filteredItems} />   // 목록 페이지가 질문 배열을 내려줌
<QnaCard item={item} />             // QnaList가 질문 하나씩 내려줌
```

<br>

- ⬆️ **위로 (자식이 그 함수를 호출해 값을 전달함):** 부모가 함수를 props로 내려주고, 자식이 그 함수를 호출해서 부모에게 값을 전달합니다.
```jsx
// pages/QnaCreatePage.jsx: 부모가 "저장하는 함수"를 props로 내려줌
<QnaForm onSubmit={handleCreate} />

// components/QnaForm.jsx: 자식은 저장 버튼이 눌리면 받은 함수를 호출만 함
onSubmit(formData);   // → 부모의 handleCreate(formData)가 실행되어 Supabase에 저장
```
자식(`QnaForm`)은 어디에 저장하는지 모르고, 저장은 부모가 합니다.

<br>

<img width="1800" height="1130" alt="image" src="https://github.com/user-attachments/assets/25067a55-cea0-4fa2-b7ac-bbb9fef7525e" />

<br>

### (3) useEffect는 언제 실행되고, 데이터 요청과 무슨 관계인가
React는 **state가 바뀔 때마다 컴포넌트 함수를 처음부터 다시 실행**합니다. 그래서 서버 요청을 컴포넌트 안에 그냥 적으면 문제가 생깁니다.

```jsx
// ❌ 잘못된 예: 컴포넌트 안에 요청을 그냥 적음
function QnaDetailPage() {
  const [item, setItem] = useState(null);
  supabase.from('qna_items').select('*').then(({ data }) => setItem(data)); // 실행될 때마다 요청
  ...
}
```
1. 컴포넌트 실행 → 요청
2. 데이터 도착 → `setItem` → state가 바뀜
3. state가 바뀌었으니 컴포넌트를 다시 실행 → **또 요청** → 1번으로 돌아감 (무한 반복)

**useEffect는 "컴포넌트가 다시 실행돼도, 의존성 배열의 값이 바뀌었을 때만 이 코드를 실행해"라고 조건을 거는 도구**입니다. 그래서 서버 요청을 useEffect 안에 넣었습니다.

```jsx
// ✅ 실제 코드: hooks/useQnaDetail.js
const [loading, setLoading] = useState(true);   // ① 처음엔 loading = true → 로딩 화면부터 그림

const fetchDetail = useCallback(async () => {
  const { data } = await supabase.from('qna_items').select('*').eq('id', id).maybeSingle();
  setItem(data);                                // ③ 데이터 도착 → state 변경 → 화면 다시 그림
  setLoading(false);
}, [id]);                                       // id가 바뀌면 fetchDetail도 새로 만들어짐

useEffect(() => {
  fetchDetail();                                // ② 로딩 화면이 그려진 뒤 서버에 요청
}, [fetchDetail]);                              // 의존성 배열: 이 값이 바뀔 때만 다시 실행
```

<br>

**의존성 배열이란?**<br>
useEffect 끝에 붙는 `[ ]`입니다. 이 안에 넣은 값이 **지난번과 달라졌을 때만** useEffect 안의 코드를 다시 실행합니다.<br>
React는 컴포넌트를 다시 실행할 때마다 배열 안의 값을 지난번 값과 비교해서, 하나라도 달라졌으면 실행하고 전부 같으면 건너뜁니다.

```jsx
useEffect(() => { ... });          // ① 배열 없음
useEffect(() => { ... }, []);      // ② 빈 배열
useEffect(() => { ... }, [id]);    // ③ 값이 들어 있음
```

| 형태 | 언제 실행되나 |
| --- | --- |
| ① 배열 없음 | 컴포넌트가 다시 실행될 **때마다 매번** (요청을 넣으면 무한 반복) |
| ② 빈 배열 `[]` | 화면에 **처음 나타날 때 한 번만** (비교할 값이 없으니 다시 실행될 일이 없음) |
| ③ `[id]` | 처음 한 번 + **id가 바뀔 때마다** |

**상세 페이지 예시** (`/qna/:id`)
```jsx
const { id } = useParams();   // 주소가 /qna/1 이면 id = "1"

useEffect(() => {
  // id로 서버에 요청
}, [id]);
```

| 상황 | id | 지난번과 비교 | useEffect |
| --- | --- | --- | --- |
| `/qna/1`에 처음 들어옴 | "1" | (처음) | ✅ 실행 → 1번 질문 요청 |
| 데이터가 도착해서 다시 그려짐 | "1" | 같음 | ❌ 건너뜀 |
| `/qna/2`로 이동 | "2" | **달라짐** | ✅ 실행 → 2번 질문 요청 |

> 실제 코드는 `[id]` 대신 `[fetchDetail]`을 넣었습니다. `fetchDetail`은 `useCallback(..., [id])`로 만들어서 **id가 바뀔 때만 새 함수가 되므로** 결과는 `[id]`와 같습니다.<br>
> 목록 훅의 `fetchItems`는 `useCallback(..., [])`로 만들어서 한 번 만들어진 뒤 바뀌지 않습니다. 그래서 목록은 **처음 한 번만** 요청합니다.

**이 프로젝트에서 요청이 일어나는 때 정리**

| 언제 | 목록 (`useQnaList`) | 상세 (`useQnaDetail(id)`) |
| --- | --- | --- |
| 화면에 처음 나타날 때 | ✅ 요청 | ✅ 요청 |
| 글자 입력·필터 변경 등으로 다시 그려질 때 | ❌ 안 함 | ❌ 안 함 |
| `/qna/1` → `/qna/2` 처럼 id가 바뀔 때 | 해당 없음 | ✅ 새로 요청 |
| "다시 시도" 버튼 | ✅ 요청 | ✅ 요청 |

→ 그래서 글자를 입력하거나 필터를 바꿔서 화면이 다시 그려져도 서버 요청은 다시 일어나지 않습니다.

<br>

### (4) 로딩 / 실패 / 빈 상태 / 성공을 어떻게 보여줬나
서버에 요청하면 결과는 네 가지 중 하나입니다.

| 순서 | 상태 | 언제 | 화면 |
| :---: | :---: | --- | --- |
| 1 | 로딩 | 요청 보내고 기다리는 동안 | 빙글빙글 스피너 |
| 2 | 실패 | 네트워크·권한 오류 | "요청에 실패했습니다" + 다시 시도 버튼 |
| 3 | 빈 상태 | 성공했는데 데이터가 0개 | "표시할 데이터가 없습니다" |
| 4 | 성공 | 위 셋이 아닐 때 | 실제 목록·상세 내용 |

<br>

**이 판단을 `AsyncState` 컴포넌트 하나에 모았습니다.** 위에서부터 순서대로 확인하고, 해당하는 화면 하나만 돌려줍니다.
```jsx
// components/AsyncState.jsx
if (loading) return <Loading />;                                  // 1. 로딩
if (error)   return <ErrorState message={error} onRetry={onRetry} />; // 2. 실패
if (isEmpty) return <EmptyState message={emptyMessage} />;        // 3. 빈 상태
return children();                                                // 4. 성공
```

<br>

페이지에서는 상태만 넘기면 됩니다. 홈·목록·상세·수정 페이지가 모두 이렇게 써서 처리 방식이 똑같습니다.
```jsx
// pages/QnaListPage.jsx
<AsyncState loading={loading} error={error} onRetry={refetch} isEmpty={filteredItems.length === 0}>
  {() => <QnaList items={filteredItems} />}
</AsyncState>
```

<br>

| 페이지 | "빈 상태"가 되는 경우 | 나오는 문구 |
| --- | --- | --- |
| 홈 | 질문이 하나도 없음 | 아직 등록된 면접 질문이 없습니다. |
| 목록 | 질문이 하나도 없음 / 검색 결과만 없음 | 표시할 데이터가 없습니다. / 검색 조건에 맞는 질문이 없습니다. |
| 상세·수정 | 없는 번호로 들어옴 (예: `/qna/999`) | 존재하지 않는 질문입니다. |

> 등록·수정·삭제가 실패하면 폼 위에 빨간 에러 박스와 에러 알림이 뜹니다.

<br>

### (5) 상태가 바뀌면 화면이 바뀌는 곳

> **사용자가 입력·클릭함 → 개발자 코드는 state만 바꿈 → React가 알아서 화면을 다시 그림.**<br>
개발자가 `document.querySelector` 같은 코드로 화면을 **직접 찾아서 고치는 코드는 없습니다.** 

<br>

① **React 없이 (일반 JavaScript)** : 바꿀 칸을 개발자가 직접 찾아서 직접 고침
```js
input.addEventListener('input', (e) => {
  document.querySelector('#preview-title').textContent = e.target.value;  // 미리보기 제목을 직접 수정
  // 글자 수 표시도 바꾸려면 그 칸도 또 직접 찾아서 고쳐야 함
});
```

<br>

② **React (이 프로젝트)** : 개발자는 state만 바꾸고, 화면은 state를 보고 그려지도록 미리 적어 둠
```jsx
// components/QnaForm.jsx
const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({ ...prev, [name]: value }));   // state만 바꿈
};

<h4>{formData.title}</h4>                                  // 미리보기 제목
<label>모범 답변 * (현재 {formData.answer.length}자)</label>   // 글자 수
```
`setFormData`가 호출되면 React가 컴포넌트를 다시 실행하고, `formData`를 쓰는 곳(미리보기 제목, 글자 수)이 **전부 새 값으로 다시 그려집니다.**

<br>

<img width="1600" height="860" alt="image" src="https://github.com/user-attachments/assets/f897fbbb-fc91-4649-99fb-ac018d7ba08d" />

```
내가 좋아요를 누릅니다.
코드는 "좋아요 = 눌림"이라는 값만 바꿉니다.
React가 그 값을 보고 버튼 색을 알아서 바꿉니다.
```

<br>

| 종류 | 사용자가 한 일 | 바뀐 state | 화면 변화 |
| :---: | --- | --- | --- |
| **입력** | 폼에 글자 입력 | `formData` | 아래 **미리보기 카드**와 글자 수가 바로 바뀜 |
| **입력** | 빈칸으로 저장 클릭 | `errors` | 입력칸 아래에 **빨간 에러 문구** |
| **필터** | 카테고리 버튼 클릭 / 검색어 입력 | `selectedCategory`, `searchTerm` | **카드 목록과 건수**가 바뀜 |
| **서버 응답** | 페이지 들어감 | `loading` → `items` | 스피너 → **목록** |
| **서버 응답** | 저장 버튼 클릭 | `isSubmitting` | 버튼이 **"저장 중..."** 으로 바뀌고 안 눌림 → 성공 **알림** |
| **서버 응답** | 삭제 버튼 클릭 | `isDeleting` | **"삭제 중..."** → 알림 + 목록으로 이동 |

<br>

### (6) 한 가지의 기능이 동작하는 흐름 (5단계) : 라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링
**① 라우팅 단계 : 주소별로 열리는 화면**<br>
주소를 보고 어떤 페이지를 열지 정하는 단계입니다. <br>
`App.jsx`에 주소와 페이지를 짝지어 적어 두면, 주소창이 바뀔 때 React Router가 맞는 줄을 찾아 그 페이지를 엽니다.

```jsx
// App.jsx
<Route path="/" element={<Layout />}>
  <Route index element={<HomePage />} />                  {/* / */}
  <Route path="qna" element={<QnaListPage />} />          {/* /qna */}
  <Route path="qna/new" element={<QnaCreatePage />} />    {/* /qna/new */}
  <Route path="qna/:id" element={<QnaDetailPage />} />    {/* /qna/1, /qna/2 ... */}
  <Route path="qna/:id/edit" element={<QnaEditPage />} /> {/* /qna/1/edit ... */}
  <Route path="*" element={<NotFoundPage />} />           {/* 그 외 아무 주소 */}
</Route>
```

| 주소 | 열리는 페이지 | 하는 일 |
| --- | --- | --- |
| `/` | `HomePage` | 소개 + 최신 질문 3개 |
| `/qna` | `QnaListPage` | 전체 목록 + 필터·검색 |
| `/qna/new` | `QnaCreatePage` | 새 질문 등록 |
| `/qna/:id` | `QnaDetailPage` | 질문 하나 자세히 보기 + 수정/삭제 |
| `/qna/:id/edit` | `QnaEditPage` | 질문 수정 |
| 그 외 | `NotFoundPage` | 404 안내 |

모든 페이지는 `Layout` 안에 들어가서 **상단 메뉴는 그대로, 가운데 내용만** 바뀝니다.


<br>

**예시 ① : "새 질문 등록" 기능이 동작하는 순서**

| 단계 | 무슨 일이 일어나나 |
| --- | --- |
| ① **라우팅** | 주소가 `/qna/new`로 바뀜 → 등록 페이지가 열림 |
| ② **컴포넌트** | 등록 페이지 안에 `QnaForm`이 들어 있음 |
| ③ **상태** | 폼이 입력값(`formData`)을 들고 있음 |
| ④ **이벤트** | 글자를 침 (`onChange`) |
| ⑤ **렌더링** | 미리보기 카드가 바로 바뀜 |
| ④ **이벤트** | "등록" 버튼 클릭 (`onSubmit`) |
| ③ **상태** | `isSubmitting = true` |
| ⑤ **렌더링** | 버튼이 "저장 중..." 으로 바뀜 |
| (서버) | 저장 성공 |
| ⑤ **렌더링** | "등록되었습니다!" 알림 |
| ① **라우팅** | 새 질문 상세 페이지(`/qna/3`)로 이동 → 다시 처음부터 |

<br>

**예시 ② : 목록에서 카드를 클릭하면**
1. **라우팅:** 주소가 `/qna/5`로 바뀜 (새로고침 없음)
2. **컴포넌트:** `QnaDetailPage`가 열리고 주소에서 `id = 5`를 읽음
3. **상태:** `useQnaDetail(5)`가 서버에 요청 → `loading` → 데이터 도착
4. **렌더링:** `AsyncState`가 스피너를 보여주다가 상세 내용으로 바꿔 그림


<br><br><br>

## 5. 🗄 데이터베이스 스키마 (Database Schema)
Supabase PostgreSQL에 아래와 같이 qna_items 테이블을 구성하여 데이터를 관리합니다.
```
create table qna_items (
  id bigint generated by default as identity primary key,
  title text not null,
  category text not null,
  difficulty text not null,
  answer text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
```


<br><br><br>

## 6. 🚀 로컬 설치 및 실행 방법 (Getting Started)
### (1) 레포지토리 클론 및 패키지 설치
```
git clone https://github.com/jongkyubae92/tech-qna-app.git
cd tech-qna-app
npm install
```
<br>

### (2) 환경변수 설정
프로젝트 루트 경로에 .env 파일을 생성하고 본인의 Supabase 프로젝트 정보를 입력합니다.
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```
<br>

### (3) 개발 서버 실행
브라우저에서 http://localhost:5173으로 접속하여 동작을 확인합니다.
```
npm run dev
```


<br><br><br>

## 7. 🔧 주요 트러블슈팅 (Troubleshooting)
### (1) Supabase 테이블 권한 오류 (permission denied for table qna_items)
- 원인 : SQL Editor로 테이블을 수동 생성할 때 기본 익명 사용자(anon) 역할에 대한 테이블 접근 권한(GRANT)이 자동 부여되지 않아 조회가 차단됨.<br>
- 해결 : anon 및 authenticated 역할에 테이블·시퀀스 권한을 부여하고 학습용 환경에 맞게 RLS 정책을 조정하여 해결.<br><br>

### (2) SPA 배포 환경 새로고침 시 404 에러 방지
- 원인 : 브라우저에서 /qna/1 같은 하위 경로로 직접 접근하거나 새로고침할 경우 정적 호스팅 서버가 해당 경로의 HTML 파일을 찾지 못함.<br>
- 해결 : 루트 경로에 vercel.json을 추가하여 모든 경로 요청(/(.*))을 /index.html로 리라이트하도록 설정.<br><br>


<br><br><br>

## 8. ✅ 배포 환경 CRUD 동작 검증 (Deployment Verification)
배포 URL([https://tech-qna-app.vercel.app](https://tech-qna-app.vercel.app))에서 **등록 → 조회 → 수정 → 삭제** 전체 흐름을 직접 실행하고 화면을 캡처했습니다. (검증일: 2026-12-21, 테스트 데이터는 검증 후 삭제)

| 단계 | 사용자 동작 | 확인된 결과 | 캡처 |
| :---: | --- | --- | :---: |
| **Read (목록)** | `/qna` 접속 | Supabase에서 불러온 질문 2건이 카드 목록으로 렌더링 | [01](docs/screenshots/01-read-list.png) |
| **Create (입력)** | `/qna/new`에서 제목·답변 입력 | 입력값이 실시간 카드 미리보기에 즉시 반영, 글자 수 표시 | [02](docs/screenshots/02-create-form.jpg) |
| **Create (저장)** | "질문 등록하기" 클릭 | DB에 저장 → 새 id(`/qna/3`) 상세 페이지로 이동 + "새 면접 질문이 등록되었습니다!" 토스트 | [03](docs/screenshots/03-create-success.jpg) |
| **Update (입력)** | 상세에서 "수정하기" → `/qna/3/edit` | 기존 값이 채워진 폼, 제목과 난이도(중 → 상) 변경 | [04](docs/screenshots/04-update-form.jpg) |
| **Update (저장)** | "수정 완료" 클릭 | 변경된 제목·난이도로 상세 페이지 갱신 + "질문이 수정되었습니다!" 토스트 | [05](docs/screenshots/05-update-success.jpg) |
| **Delete** | 상세에서 "삭제하기" → 확인 | DB에서 삭제 → `/qna` 목록으로 이동, 2건으로 복귀 + "질문이 삭제되었습니다." 토스트 | [06](docs/screenshots/06-delete-success.jpg) |

<details>
<summary>캡처 이미지 펼쳐 보기</summary>

**01. 목록 조회 (Read)**<br>
<img src="docs/screenshots/01-read-list.png" width="700" />

**02. 등록 폼 입력 + 실시간 미리보기 (Create)**<br>
<img src="docs/screenshots/02-create-form.jpg" width="700" />

**03. 등록 성공 → 상세 이동 + 토스트 (Create → Read)**<br>
<img src="docs/screenshots/03-create-success.jpg" width="700" />

**04. 수정 폼 (Update)**<br>
<img src="docs/screenshots/04-update-form.jpg" width="700" />

**05. 수정 성공 → 상세 갱신 + 토스트 (Update)**<br>
<img src="docs/screenshots/05-update-success.jpg" width="700" />

**06. 삭제 성공 → 목록 이동 + 토스트 (Delete)**<br>
<img src="docs/screenshots/06-delete-success.jpg" width="700" />

</details>

- 배포 환경변수(`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)는 Vercel 대시보드의 Environment Variables에 등록되어 있으며, 위 흐름이 모두 정상 동작함을 확인했습니다.
