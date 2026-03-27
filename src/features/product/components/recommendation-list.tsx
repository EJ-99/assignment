import { Link } from 'react-router';
import type { Product } from '../types';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

type Props = {
  brand: string;
  recommendations: Product[];
};

export default function RecommendationList({ brand, recommendations }: Props) {
  return (
    <div className='flex flex-col gap-2'>
      <p className='text-xl font-bold'>관련 상품</p>
      <p>{brand}의 다른 신발은 어떠신가요?</p>
      <Carousel>
        <CarouselContent>
          {recommendations.map((item) => (
            <CarouselItem key={item.id} className='basis-1/3'>
              <Link to={`/product/${item.id}`} className='w-29 h-29'>
                <img
                  alt={item.name}
                  className='w-full aspect-square rounded-xl object-cover'
                  src={item.imageUrl}
                />
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className='-left-5' />
        <CarouselNext className='-right-5' />
      </Carousel>
    </div>
  );
}
