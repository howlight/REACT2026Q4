import { useEffect } from 'react';
import { ProductCard } from '~/components/product-card';
import { EmptyState, ErrorState, SkeletonGrid } from '~/components/states';
import {
  useAppDispatch,
  useAppSelector,
  loadProducts,
  selectProducts,
  selectProductsStatus,
  selectProductsError,
} from '~/store';

import styles from './CatalogPage.module.css';

export const CatalogPage = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectProducts);
  const status = useAppSelector(selectProductsStatus);
  const error = useAppSelector(selectProductsError);

  useEffect(() => {
    if (status === 'idle') {
      void dispatch(loadProducts());
    }
  }, [dispatch, status]);

  const renderContent = () => {
    if (status === 'loading' || status === 'idle') {
      return <SkeletonGrid />;
    }

    if (status === 'failed') {
      return <ErrorState message={error} onRetry={() => void dispatch(loadProducts())} />;
    }

    if (products.length === 0) {
      return <EmptyState />;
    }

    return (
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  };

  return (
    <section>
      <h1 className={styles.title}>Fresh vegetables &amp; fruits</h1>
      {renderContent()}
    </section>
  );
};
