## 신발 쇼핑몰 모바일 웹

### 폴더 구조

```bash
src/
├── components/               # 전역 재사용 컴포넌트
├── routes/                   # 페이지 라우트 단위 폴더
│   ├── cart/                 # 장바구니 관련
│   │   └── page.tsx          # 장바구니 페이지 (/cart)
│   ├── order/                # 주문 및 결제 관련
│   │   ├── add-card/         # 카드 추가 기능
│   │   │   └── page.tsx      # 카드 추가 페이지 (/order/add)
│   │   ├── success/          # 결제 완료 처리
│   │   │   └── page.tsx      # 결제 성공 페이지 (/order/success)
│   │   └── page.tsx          # 결제(카드 선택) 페이지 (/order)
│   ├── product/              # 상품 관련
│   │   └── [id]/             # 동적 라우팅
│   │       └── page.tsx      # 상품 상세 페이지 (/product/:id)
│   └── page.tsx              # 메인(상품 목록) 페이지 (/)
├── main.tsx                  # Vite Entry Point
└── App.tsx                   # App Root (RouterProvider 설정)
```
