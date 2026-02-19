# 상품 목록 페이지 문서

## 1. 프로젝트 개요

이 문서는 모바일 웹 쇼핑몰의 핵심 기능인 상품 목록 페이지에 대한 기술적인 내용을 다룹니다. 사용자는 이 페이지에서 판매 중인 상품 목록을 확인하고, 개별 상품을 장바구니에 담거나 상세 페이지로 이동할 수 있습니다.

## 2. 개발 환경

- **Framework**: React (v19.2.0)
- **Language**: TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS, shadcn/ui
- **State Management**: React Hooks (useState, useEffect)
- **Routing**: React Router (v7.13.0)
- **Testing**: Vitest, React Testing Library
- **Package Manager**: npm

## 3. 설치 및 실행 방법

1.  **의존성 설치:**
    ```bash
    npm install
    ```

2.  **개발 서버 실행:**
    ```bash
    npm run dev
    ```
    서버 실행 후 브라우저에서 `http://localhost:5173` (또는 Vite가 지정한 다른 포트)으로 접속하여 상품 목록 페이지를 확인할 수 있습니다.

## 4. 컴포넌트 구조

상품 목록 페이지는 다음과 같은 파일 구조로 구성되어 있습니다.

```
src/features/product/
├── api/
│   └── get-products.ts       # 상품 목록 Mock API
├── components/
│   ├── product-list.tsx      # 상품 목록 전체를 렌더링하는 컨테이너 컴포넌트
│   └── product-item.tsx      # 개별 상품 카드를 렌더링하는 UI 컴포넌트
├── hooks/
│   └── use-product-list.ts   # API 호출 및 상태 관리를 담당하는 커스텀 훅
└── types.ts                  # Product 관련 타입 정의
```

**흐름:**
1.  `useProductList` 훅이 `getProducts` API를 호출하여 상품 데이터를 가져옵니다.
2.  데이터 로딩이 완료되면 `ProductList` 컴포넌트가 상품 목록을 받아 `ProductItem` 컴포넌트들을 렌더링합니다.
3.  `ProductItem` 내에서 사용자가 '담기' 버튼을 클릭하면 `useCart` 훅을 통해 장바구니 상태가 업데이트됩니다.
4.  `useCart` 훅은 장바구니에 상품을 추가하는 기능뿐만 아니라, 장바구니에 담긴 상품의 총 개수와 같은 상태를 관리하며, 이는 헤더와 같은 공통 UI 컴포넌트에서 장바구니 아이템 개수 표시 등에 활용됩니다.

## 5. 테스트 방법

1.  **테스트 실행:**
    ```bash
    npm test
    ```
    위 명령어를 실행하면 `vitest`가 관련된 모든 테스트 파일을 찾아 실행합니다.

2.  **테스트 범위:**
    - **API (`get-products.test.ts`):** `getProducts` 함수가 올바른 데이터 구조를 반환하는지 테스트합니다.
    - **Hooks (`use-product-list.test.ts`):** 데이터 로딩, 성공, 실패 상태에 따라 훅이 올바른 값을 반환하는지 테스트합니다.
    - **Components (`product-list.test.tsx`, `product-item.test.tsx`):**
        - 상품 데이터가 화면에 올바르게 렌더링되는지 확인합니다.
        - '장바구니 담기' 버튼 클릭 시 `addToCart` 함수가 호출되고, 버튼의 텍스트와 상태가 올바르게 변경되는지 확인합니다.
        - 상품이 장바구니에 담긴 상태('담김!')에서 상품 카드를 클릭해도 상세 페이지로 이동하지 않는 동작을 확인합니다.

## 6. 유의사항 및 알려진 이슈

- **알려진 이슈:**
    - `use-product-list.test.ts` 테스트 실행 시 React `act(...)` 관련 경고가 표시됩니다. 테스트 자체는 통과하고 기능에도 문제가 없으나, 비동기 상태 업데이트를 테스트하는 방식에 대한 개선이 필요할 수 있습니다.
    - 현재 API는 `setTimeout`을 이용한 Mock API입니다. 실제 백엔드 연동 시 `api/get-products.ts`와 관련 로직 수정이 필요합니다.

- **추가하고 싶은 기능:**
    - **무한 스크롤:** 사용자가 페이지 하단에 도달했을 때 다음 상품 목록을 추가로 불러오는 기능.
    - **상품 정렬 기능:** 가격순, 인기순 등으로 상품을 정렬하는 기능.
    - **필터링 기능:** 브랜드별, 카테고리별로 상품을 필터링하는 기능.
    - **스켈레톤 UI:** 데이터 로딩 중 사용자 경험을 개선하기 위한 스켈레톤 UI 적용.

## 7. 배포 (Deployment)

현재 프로젝트는 Vercel을 통해 배포되었으며, 다음 URL에서 확인할 수 있습니다.

- **URL**: [https://shopping-shoes-two.vercel.app/](https://shopping-shoes-two.vercel.app/)
