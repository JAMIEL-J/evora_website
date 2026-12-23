import { Suspense } from 'react';
import SearchResultsView from '@/components/SearchResultsView';

export const metadata = {
  title: 'Search Products — evora_website',
  description: 'Search and filter jewellery, demi-fine pieces, handbags, and accessories on evora_website.',
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: '40px 16px' }}>Loading search results...</div>}>
      <SearchResultsView />
    </Suspense>
  );
}
