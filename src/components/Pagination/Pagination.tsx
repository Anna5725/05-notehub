import css from "./Pagination.module.css";
import ReactPaginate from "react-paginate";

interface PaginationProps {
    pageCount:number;
    currentPage:number;
    onPageChange: (page: number)=> void;
}

export default function Pagination({
pageCount,
currentPage,
onPageChange,
}:PaginationProps) {
return(
    <ReactPaginate
        containerClassName={css.pagination}
        pageCount={pageCount} 
        pageRangeDisplayed={1}
        onPageChange={({selected})=>onPageChange(selected+1)}
        marginPagesDisplayed={1}
        forcePage={currentPage - 1}
        activeClassName={css.active}
        nextLabel="→"
        previousLabel="←"
        />
    );
}