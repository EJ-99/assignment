# 프로젝트 개요

- 모바일 웹 쇼핑몰 프로젝트
- 기술 스택 : React, TypeScript, Vite, Tailwind CSS, Shadcn/ui, React router v7
- 목표: 모바일 퍼스트(Mobile-first) 디자인과 매끄러운 UX 제공

# 기술 스택 규칙

- 스타일링: Tailwind CSS를 기본으로 사용하며 Shadcn/ui를 활용한다. (임의의 px 값 지양, rem 단위 사용)
- 아이콘: `lucide-react` 사용
- 패키지 매니저: `npm` 사용

# 코딩 컨벤션

- 타입 정의 : `interface` 대신 `type Alias`를 사용한다. (`type User = { ... }`)
- 컴포넌트: 함수형 컴포넌트(`export default function...`) 사용.
- 파일명: 폴더와 파일명은 케밥 케이스(`kebab-case`)를 원칙으로 한다. (`product-item.tsx`, `use-cart.ts` 등)

# 폴더 구조 규칙 (Feature-based)

- 기능별로 폴더를 분리한다. (`src/features/{feature-name}`)
- 각 기능 폴더 내부는 `components`, `api`, `hooks`, `type.ts`로 구성한다.
- 공통 UI 컴포넌트는 `src/components/common`에 위치한다.
- 페이지 라우팅 구조는 `src/routes` 폴더에 작성한다. (`src/routes/page.tsx`, `src/routes/cart/page.tsx` 등)

# 데이터 통신

- 모든 비동기 통신 로직은 컴포넌트 내부가 아닌 `api` 폴더로 분리한다.
- 데이터 로딩 중에는 `Suspense`나 스켈레톤 UI를 사용하여 UX를 저해하지 않는다.

# API Mocking (임시)

- 현재 백엔드 API가 준비되지 않았으므로, 모든 API는 Mocking으로 구현한다.
- 실제 API 호출처럼 보이도록 `Promise`와 `setTimeout`(약 500ms ~ 1000ms 지연)을 사용하여 비동기 동작을 흉내 낸다.
- Mock 데이터는 해당 기능 폴더 내 `mocks` 폴더나 `api` 파일 내부에 정의하여 사용한다.
- 데이터 타입은 실제 API가 있다고 가정하고 엄격하게 정의한다.

# 테스트

- 테스트 프레임워크: `Vitest`
- 테스트 라이브러리: `React Testing Library`
- 테스트 파일 위치: 테스트 파일은 대상 파일 바로 옆에 위치시킨다.
  - 예: `src/features/product/components/ProductItem.tsx` 옆에 `ProductItem.test.tsx` 생성

## 테스트 작성 원칙

- 컴포넌트 테스트: 사용자 인터랙션(클릭, 입력, 텍스트 확인) 위주로 검증한다.
- 단위 테스트: `hooks`, `utils`, `api` 함수는 입출력 값을 검증한다.
- Mocking: API 호출은 실제 네트워크를 사용하지 않고 `vi.mock` 등을 사용하여 Mocking 처리한다.

# 스토리북 (UI 시각화 및 문서화)

- 목적: UI 컴포넌트의 독립적인 개발, 시각적 테스트 및 살아있는 문서(Living Documentation) 구축.
- 파일 위치: 테스트 파일과 마찬가지로 대상 컴포넌트 바로 옆에 위치시킨다. (Co-location)
  - 예: `src/features/product/components/ProductItem.tsx` 옆에 `ProductItem.stories.tsx` 생성

## 스토리 작성 원칙

- 작성 대상: `src/components/ui`의 공통 UI 컴포넌트와 `features` 내부의 주요 UI 컴포넌트.
- 다양한 상태 구현: 컴포넌트가 가질 수 있는 모든 상태(기본, 로딩 중, 비활성화, 에러, 장바구니에 담긴 상태 등)를 각각의 스토리로 분리하여 시각적으로 확인할 수 있게 한다.
- Args 활용: 스토리북 패널(Controls)에서 Props를 직접 조작하며 UI 변화를 테스트할 수 있도록 args를 적극 활용한다.
- 환경 동기화: Tailwind CSS 설정과 라우터(Router) 등의 환경이 스토리북 내에서도 실제 앱과 동일하게 동작하도록 설정(preview.ts)을 유지한다.
