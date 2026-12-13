# 💻 TechQ&A 노트 (개발자 기술 면접 Q&A 아카이브)

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-v6-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Deployment-000000?style=flat-square&logo=vercel&logoColor=white)

> **핵심 CS 및 프론트엔드 기술 면접 질문을 체계적으로 기록하고 복습하기 위한 SPA(Single Page Application) 웹 서비스**입니다.  
> React의 컴포넌트 계층 설계, 커스텀 훅을 통한 비동기 데이터 분리, 그리고 Supabase BaaS 연동을 통한 전체 CRUD 파이프라인을 구현했습니다.

---

## ✨ 주요 기능 (Key Features)

1. **대시보드 홈 (`/`)**
   * 서비스 소개 및 최신 등록된 면접 질문 3건 요약 카드 제공
2. **질문 목록 및 실시간 필터링 (`/qna`)**
   * **카테고리 필터:** `전체`, `React`, `JavaScript`, `CS`, `Database`별 즉시 분류
   * **키워드 검색:** 질문 제목 및 모범 답변 본문 내 실시간 텍스트 검색 (`useMemo` 최적화)
3. **질문 상세 조회 및 삭제 (`/qna/:id`)**
   * 질문 본문, 난이도(`하`/`중`/`상`), 작성일, 모범 답변 상세 열람
   * 삭제 확인 모달(`window.confirm`) 및 비동기 삭제 처리 후 토스트 알림 제공
4. **질문 등록 및 수정 (`/qna/new`, `/qna/:id/edit`)**
   * 필수 입력값 및 답변 최소 길이(10자 이상) 유효성 검증(Validation)
   * 입력 내용이 실제 카드 UI에 어떻게 보일지 즉시 확인하는 **실시간 카드 미리보기** 지원
5. **사용자 경험(UX) 상태 처리**
   * 네트워크 요청 상태에 따른 **로딩 스피너(`Loading`)**, **에러 재시도(`ErrorState`)**, **빈 목록 안내(`EmptyState`)** 분기 처리
   * 전역 `Context API`(`ToastContext`)를 활용한 작업 완료/실패 피드백 토스트 메시지 구현

---

## 🛠 기술 스택 (Tech Stack)

| 구분 | 기술 | 선정 이유 |
| :--- | :--- | :--- |
| **Frontend** | React 18, Vite | 컴포넌트 기반 UI 모듈화 및 빠른 로컬 개발 환경 구축 |
| **Routing** | React Router DOM v6 | 중첩 라우팅(`Outlet`)을 통한 공통 레이아웃 유지 및 동적 파라미터(`:id`) 처리 |
| **State Management** | React Hooks, Context API | 서버 상태는 커스텀 훅으로 분리하고, 전역 알림 UI는 Context로 경량 관리 |
| **Backend / DB** | Supabase (PostgreSQL) | 별도 서버 구축 없이 REST API 기반 CRUD 및 PostgreSQL 데이터 영속성 확보 |
| **Deployment** | Vercel | GitHub 연동 자동 배포 및 `vercel.json` 리라이트를 통한 SPA 라우팅 새로고침 대응 |

---

## 📂 프로젝트 구조 (Directory Structure)

```text
1-2 tech-qna-app/
├── public/                 # 정적 에셋
├── src/
│   ├── components/         # 재사용 가능한 UI 컴포넌트 (Button, Input, Select, Textarea, QnaForm, QnaCard 등)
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
