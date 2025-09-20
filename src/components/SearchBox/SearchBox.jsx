import { useSelector, useDispatch } from 'react-redux';
import { setFilter, selectNameFilter } from '../../redux/filtersSlice';

const SearchBox = () => {
  const dispatch = useDispatch();
  const filter = useSelector(selectNameFilter);

  const handleChange = e => {
    dispatch(setFilter(e.target.value));
  };

  return (
    <div>
      <label>Find contacts by name</label>
      <input type="text" value={filter} onChange={handleChange} />
    </div>
  );
};

export default SearchBox;
