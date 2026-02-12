import Header from '@/components/layout/header';
import Loading from '@/components/loading';
import ProductList from '@/features/product/components/product-list';
import { useProductList } from '@/features/product/hooks/use-product-list';

export default function ProductListPage() {
  const { products, totalCount, isLoading } = useProductList();

  return (
    <>
      <Header cart={true} />
      {isLoading ? (
        <Loading />
      ) : (
        <main className='flex flex-col gap-4 py-8 px-6'>
          <div className='w-full mb-6'>
            <h1 className='text-3xl font-bold mb-2'>신발 상품 목록</h1>
            <p>
              현재 <span className='font-semibold'>{totalCount}</span>개의
              상품이 있습니다.
            </p>
          </div>
          <ProductList products={products} />
        </main>
      )}
    </>
  );
}
