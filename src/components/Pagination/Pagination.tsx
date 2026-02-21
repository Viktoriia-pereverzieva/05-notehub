import css from './Pagination.module.css';
import ReactPaginate from "react-paginate"

type PropsPagination = {
    totalPages: number;
    currentPage: number;
    onPageChange: (page: number) => void;
}

export default function Pagination({ totalPages, currentPage, onPageChange } : PropsPagination) {
    if (totalPages <= 1) return null;
    

  // const handleSearch = async (newTopic: string) => {
  //     setTopic(newTopic);
  //     setCurrentPage(1);
  // }

  return (
    <>
      {totalPages > 1 && (
        <ReactPaginate
          pageCount={totalPages}
          forcePage={currentPage - 1}
          onPageChange={({ selected }) => onPageChange(selected + 1)}
          pageRangeDisplayed={4}
          marginPagesDisplayed={0}
          nextLabel="→"
          previousLabel="←"
          containerClassName={css.pagination}
          activeClassName={css.active}
        />
      )}
    </>
  );
}