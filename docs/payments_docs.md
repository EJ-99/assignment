# 결제 및 카드 등록 페이지 문서

## 1. 프로젝트 개요

이 문서는 모바일 웹 쇼핑몰의 결제 프로세스와 카드 등록 기능에 대한 기술적인 내용을 다룹니다. 사용자는 결제를 위해 자신의 카드를 안전하게 등록하고, 등록된 카드 목록을 확인하여 결제를 진행할 수 있습니다.

## 2. 개발 환경

- **Framework**: React (v19.2.0)
- **Language**: TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS, shadcn/ui
- **State Management**: Zustand (order-store.ts), React Hooks
- **Validation**: Zod (schema.ts)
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
    서버 실행 후 브라우저에서 `/order` 경로로 접속하여 결제 및 카드 목록 페이지를 확인할 수 있습니다.

## 4. 컴포넌트 구조

결제 및 카드 등록 기능은 다음과 같은 파일 구조로 구성되어 있습니다.

```
src/features/order/
├── api/
│   ├── create-card.ts        # 카드 등록 Mock API
│   └── get-cards.ts          # 카드 목록 조회 Mock API
├── components/
│   ├── credit-card-list.tsx    # 등록된 카드 목록을 보여주는 컨테이너
│   ├── credit-card-form.tsx    # 카드 정보 입력 폼 (React Hook Form + Zod)
│   ├── credit-card-preview.tsx # 실시간 입력을 반영하는 카드 UI 프리뷰
│   ├── card-number-input.tsx   # 카드 번호 입력 및 마스킹 처리 컴포넌트
│   └── ...                     # 기타 입력 필드 컴포넌트 (Expiration, Owner 등)
├── hooks/
│   ├── use-card-list.ts      # 카드 목록 조회 및 상태 관리 훅
│   └── use-create-card.ts    # 카드 등록 비동기 로직 처리 훅
├── store/
│   └── order-store.ts        # 구매를 시도하는 상품 정보를 관리하는 Zustand 스토어
├── schema.ts                 # Zod를 이용한 카드 입력 유효성 검사 스키마
└── types.ts                  # Payment/Card 관련 타입 정의
```

**주요 흐름:**

1.  **주문 상품 관리:** 상품 목록에서 '구매'를 클릭하거나 장바구니에서 '주문하기' 클릭 시 `order-store`에 주문 대상 상품 정보가 저장됩니다.
2.  **카드 목록 조회:** `useCardList` 훅이 `getCards` API를 호출하여 등록된 카드 정보를 가져와 `CreditCardList`에 전달합니다.
3.  **카드 등록:** `/order/add-card` 페이지에서 사용자가 정보를 입력하면 `CreditCardPreview`에 실시간 반영됩니다.
4.  **유효성 검사:** `schema.ts`에 정의된 Zod 스키마를 통해 카드 번호, 만료일, CVC 등의 형식을 검증합니다.
5.  **보안 처리:** 카드 번호 뒷자리와 보안코드(CVC), 비밀번호는 입력 및 출력 시 마스킹 처리되어 보안을 유지합니다.

## 5. 테스트 방법

1.  **테스트 실행:**

    ```bash
    npm test
    ```

2.  **테스트 범위:**
    - **Schema (`schema.test.ts`):** 카드 번호 자릿수, 만료일 형식, 필수 입력 값 등 유효성 검사 로직을 검증합니다.
    - **Hooks (`use-card-list.test.ts`):** 초기 진입 시 카드 목록 로딩 및 성공 상태를 확인합니다.
    - **Components (`credit-card-list.test.tsx`):**
      - 카드가 없을 때의 '카드를 등록해주세요' 메시지 노출 확인.
      - 카드 등록 후 목록에 정상적으로 렌더링되는지 확인.
      - 마스킹된 정보가 올바르게 표시되는지 확인.

## 6. 유의사항 및 알려진 이슈

- **미구현 테스트:**
  - 카드 등록 폼(`CreditCardForm`)에 대한 컴포넌트 테스트 및 `useCreateCard` 등 카드 등록 관련 훅에 대한 단위 테스트가 아직 작성되지 않았습니다. 추후 보완이 필요합니다.

- **보안 마스킹:** 카드 번호의 3, 4번째 마디와 CVC 코드는 사용자의 개인정보 보호를 위해 화면상에서 `*`로 처리됩니다.
- **입력 포맷팅:** 카드 번호 4자리 자동 띄어쓰기, 만료일 `MM/YY` 자동 슬래시 삽입 등 UX 편의 기능을 제공합니다.
- **Mock API 지연:** 실제 네트워크 환경을 시뮬레이션하기 위해 약 500ms의 `setTimeout`이 적용되어 있습니다.

## 7. 배포 (Deployment)

현재 프로젝트는 Vercel을 통해 배포되었으며, 다음 URL에서 확인할 수 있습니다.

- **URL**: [https://shopping-shoes-two.vercel.app/](https://shopping-shoes-two.vercel.app/)
