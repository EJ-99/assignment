# 장바구니 페이지 문서

## 1. 프로젝트 개요

이 문서는 모바일 웹 쇼핑몰의 장바구니 기능에 대한 기술적인 내용을 다룹니다. 사용자는 상품을 장바구니에 담고, 수량을 조절하며, 배송비 정책에 따른 최종 결제 금액을 확인한 후 주문 단계로 이동할 수 있습니다.

## 2. 개발 환경

- **Framework**: React (v19.2.0)
- **Language**: TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS, shadcn/ui
- **State Management**: Zustand (cart-store.ts), React Hooks
- **Routing**: React Router (v7.13.0)
- **Utility**: Lucide React (Icons), cart-calculator.ts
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
    서버 실행 후 브라우저에서 `/cart` 경로로 접속하여 장바구니 페이지를 확인할 수 있습니다.

## 4. 컴포넌트 구조

장바구니 기능은 다음과 같은 파일 구조로 구성되어 있습니다.

```
src/features/cart/
├── components/
│   ├── cart-content.tsx      # 장바구니 메인 컨테이너 (비었을 때와 담겼을 때 분기)
│   ├── cart-empty.tsx        # 장바구니가 비었을 때 보여주는 안내 UI
│   ├── cart-item.tsx         # 개별 장바구니 상품 아이템 (수량 조절, 삭제)
│   ├── cart-list.tsx         # 담긴 상품 목록을 보여주는 리스트
│   ├── cart-order-button.tsx # 결제하기 버튼 컴포넌트
│   ├── cart-summary.tsx      # 상품 총액, 배송비, 최종 결제 금액 요약
│   └── cart-title.tsx        # 장바구니 페이지 타이틀 및 상품 개수 표시
├── hooks/
│   └── use-cart.ts           # 장바구니 상태 및 가격 계산 로직을 통합 관리하는 훅
├── store/
│   └── cart-store.ts         # 장바구니 아이템 상태를 관리하는 Zustand 스토어 (Persistence 적용)
└── types.ts                  # Cart 관련 타입 정의
```

**주요 흐름:**

1.  **상태 관리:** `cart-store`는 `persist` 미들웨어를 사용하여 브라우저를 새로고침하더라도 장바구니 데이터가 유지되도록 설계되었습니다.
2.  **상품 추가:** 동일한 상품을 추가할 경우 새로운 항목을 생성하지 않고 기존 항목의 `quantity`만 증가시킵니다.
3.  **가격 계산:** `cart-calculator.ts` 유틸리티를 통해 상품 총액과 배송비(10만원 이상 무료, 미만 3,000원)를 계산합니다.
4.  **주문 연동:** '결제하기' 클릭 시 현재 장바구니 아이템들을 `order-store`에 설정하고 `/order` 페이지로 이동합니다.

## 5. 테스트 방법

현재 장바구니 기능에 대한 자동화된 테스트 코드는 작성되어 있지 않습니다. 추후 다음과 같은 범위에 대해 테스트를 추가할 예정입니다.

- **주요 테스트 예정 범위:**
  - **Business Logic:** 상품 중복 추가 시 수량 증가 여부, 수량 1 미만 감소 방지 로직 검증.
  - **Calculator:** 금액 합산의 정확성 및 10만원 경계값에 따른 배송비 부과 로직(`cart-calculator.ts`) 검증.
  - **UI Interaction:** 장바구니 상태(Empty/Full)에 따른 컴포넌트 렌더링 확인.

## 6. 유의사항 및 알려진 이슈

- **미구현 테스트:** 일정상의 사유로 장바구니 스토어(`cart-store.ts`) 및 컴포넌트들에 대한 단위/통합 테스트가 아직 작성되지 않았습니다.
- **수량 감소 컨펌:** 수량이 1인 상태에서 마이너스(-) 버튼 클릭 시 즉시 삭제하지 않고 사용자에게 삭제 여부를 확인하는 알림창(confirm)을 띄웁니다.
- **모바일 최적화:** 모든 UI는 모바일 퍼스트 디자인 원칙에 따라 터치 친화적인 크기와 레이아웃으로 구성되었습니다.
- **데이터 지속성:** 로컬 스토리지를 활용하여 비회원 상태에서도 장바구니 내역이 유지되도록 처리되어 있습니다.

## 7. 배포 (Deployment)

현재 프로젝트는 Vercel을 통해 배포되었으며, 다음 URL에서 확인할 수 있습니다.

- **URL**: [https://shopping-shoes-two.vercel.app/](https://shopping-shoes-two.vercel.app/)
