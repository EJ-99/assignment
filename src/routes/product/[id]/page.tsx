import Header from '@/components/layout/header';
import Loading from '@/components/loading';
import NotFound from '@/components/not-found';
import ProductDetail from '@/features/product/components/product-detail';
import RecommendationList from '@/features/product/components/recommendation-list';
import { useProduct } from '@/features/product/hooks/use-product';
import { useNavigate, useParams } from 'react-router';

export default function ProductDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { product, recommendations, isLoading } = useProduct(id!);

  return (
    <>
      <Header back={true} onBackClick={() => navigate('/')} cart={true} />
      {isLoading ? (
        <Loading />
      ) : (
        <main className='p-6 flex flex-col gap-6'>
          {product ? (
            <>
              <ProductDetail product={product} />
              <RecommendationList
                brand={product.brand}
                recommendations={recommendations}
              />
            </>
          ) : (
            <NotFound
              title='해당 상품을 찾을 수 없습니다'
              description='품절되었거나 삭제된 상품일 수 있습니다.'
            />
          )}
        </main>
      )}
    </>
  );
}
