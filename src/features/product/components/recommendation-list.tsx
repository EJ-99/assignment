import { Link } from 'react-router';
import type { Product } from '../types';

type Props = {
  brand: string;
  recommendations: Product[];
};

export default function RecommendationList({ brand, recommendations }: Props) {
  return (
    <div className='flex flex-col gap-2'>
      <p className='text-xl font-bold'>관련 상품</p>
      <p>{brand}의 다른 신발은 어떠신가요?</p>
      <ul className='flex gap-2'>
        {recommendations.map((item) => (
          <Link key={item.id} to={`/product/${item.id}`}>
            <img
              alt={item.name}
              className='w-29 aspect-square rounded-xl object-cover'
              src={item.imageUrl}
            />
          </Link>
        ))}
      </ul>
    </div>
  );
}
