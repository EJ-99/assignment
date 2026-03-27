# 쇼핑몰 상세 페이지 및 주문 시스템 기술 문서

## 1. 프로젝트 개요

사용자의 구매 여정을 관리하며, 특히 카드 등록과 같은 중간 단계에서의 데이터 보존과 최종 결제 완료 시점의 데이터 클린업 전략을 설계하여 안정적인 주문 환경을 제공합니다.

## 2. 개발 환경

- **Framework**: React (v19), React Router (v7)
- **State Management**: Zustand (Persistence 적용)
- **UI Components**: Tailwind CSS, Shadcn/ui (Carousel, Button)
- **Testing**: Vitest, React Testing Library

## 3. 주요 기능 및 구현 상세

### 3.1 상품 상세 및 추천 (`/product/:id`)

- **QuantityCounter**: 최소 수량 1개를 보장하는 순수 UI 컴포넌트로, 상세 페이지와 장바구니에서 재사용됩니다.
- **추천 로직**: `useProduct` 훅에서 현재 조회 중인 상품 ID를 필터링하여 동일 브랜드의 다른 상품만을 Carousel로 구성합니다.

### 3.2 주문/결제 프로세스 및 보안

- **OrderGuard**: `orderType` 존재 여부를 실시간 검사하여 부정 접근을 차단하고, 홈(`/`)으로 리다이렉트 시 `error=no-order` 파라미터를 전달합니다.
- **결제 로직 분리**:
  - `use-payment`: 결제 승인 및 장바구니 비움 처리(cart 주문 시) 담당.
  - `use-order-summary`: 총 결제 금액 및 상품 수량 합산 로직 관리.

### 3.3 데이터 클린업

- **장바구니 초기화**: 장바구니를 통한 주문인 경우, 결제 버튼 클릭 시 `processPayment` 함수 내에서 `clearCart()`를 명시적으로 호출합니다.
- **프로세스 종료**: 모든 구매 과정이 끝난 **주문 성공 페이지(/order/success)** 이탈 시에만 `useEffect` 클린업 함수를 통해 `clearOrder()`를 호출하여 주문 세션을 종료합니다.

## 4. 테스트 상세 (Testing)

### 4.1 수량 조절 컴포넌트 테스트 (`QuantityCounter.test.tsx`)

- **초기값 검증**: 전달된 수량이 화면에 올바르게 렌더링되는지 확인합니다.
- **인터랙션 테스트**: `+` 버튼 클릭 시 증가 함수 호출 여부를 검증합니다.
- **경계값 테스트**: 수량이 1일 때 `-` 버튼의 `disabled` 처리 및 클릭 시 함수 호출 방지 로직을 검증합니다.

### 4.2 주문 프로세스 및 무결성 검증 (검증 예정)

- **라우트 가드**: 주문 데이터 없이 관련 URL 진입 시 자동 리다이렉트 및 에러 파라미터 포함 여부.
- **조건부 초기화**: 결제 완료 시 `orderType`에 따른 장바구니 비우기 로직의 정확성.
- **클린업 시점**: 주문 성공 페이지 이탈 시에만 정확히 스토어가 비워지는지 여부.

## 5. 유의사항

- **초기화 정책**: 새 주문 진입 시 기존 잔여 데이터를 덮어쓰도록 설계하여 데이터 꼬임 현상을 방지합니다.

## 6. 배포 정보

- **URL**: [https://shopping-shoes-two.vercel.app/](https://shopping-shoes-two.vercel.app/)
