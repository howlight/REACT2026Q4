import './MainPage.css';
import { useState } from 'react';
import { Outlet, useLoaderData, useMatch, useSearchParams, useNavigation } from 'react-router';
import { Pagination } from '~/components/pagination';
import { Results } from '~/components/results';
import { Search } from '~/components/search';
import type { catalogLoader } from './loader';

export const MainPage = () => {
  const { characters, totalPages, page, search, error } = useLoaderData<typeof catalogLoader>();
  const [searchTerm, setSearchTerm] = useState(search);
  const [, setSearchParams] = useSearchParams();
  const isDetailsOpened = useMatch('/details/:characterId');
  const navigation = useNavigation();
  const isResultsLoading = navigation.state === 'loading' && navigation.location?.pathname === '/';

  const handleSearchSubmit = () => {
    const searchTrimmed = searchTerm.trim();
    if (searchTrimmed === search) return;

    setSearchParams((prev) => {
      prev.set('search', searchTrimmed);
      prev.set('page', '1');
      return prev;
    });
  };

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;

    setSearchParams((prev) => {
      prev.set('page', String(newPage));
      return prev;
    });
  };

  return (
    <div className={`main-page-layout ${isDetailsOpened ? 'main-page-layout--split' : ''}`}>
      <div className="main-page">
        <Search value={searchTerm} onChange={setSearchTerm} onSubmit={handleSearchSubmit} />

        {characters.length > 0 && (
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
        )}

        <Results characters={characters} loading={isResultsLoading} error={error} />
      </div>
      {isDetailsOpened && (
        <div className="details-wrapper">
          <Outlet />
        </div>
      )}
    </div>
  );
};
