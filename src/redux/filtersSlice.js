import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    name:''  //name filtrelenen isim anlamına geliyor.boş string ile başlıyor
};
const filtersSlice=createSlice({
    name:"filters",
    initialState,
    reducers:{
        setFilter: (state, action) => {
            state.name=action.payload; //filtreleme
        }
    }
});
export const { setFilter } = filtersSlice.actions;
export const selectNameFilter=state=>state.filters.name; //filtreyi seçme
export default filtersSlice.reducer;