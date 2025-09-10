import css from './SearchBox.module.css';
import { useDebounce } from 'use-debounce';
import { useState, useEffect } from 'react';
interface SearchBoxProps{
  value:string;
    onSearch: (value:string)=>void;}

export default function SearchBox({onSearch}: SearchBoxProps){
    const [value,setValue] = useState('');
    const [debounced] = useDebounce(value, 500);

useEffect(()=>{
    onSearch(debounced.trim());
}, [debounced, onSearch]);

return(
<div className={css.searchBox}> 
<input
  className={css.input}
  type="text"
  value={value}
  placeholder="Search notes"
  onChange={(e) => setValue(e.target.value)}
 />
 </div>
 );
}
