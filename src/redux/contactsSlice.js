import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [  { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
  { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
  { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
  { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },]  //başta boş dizi
};

const contactsSlice = createSlice({
    name: "contacts",
    initialState,
    reducers: {
        addContact: (state, action) => {
            state.items.push(action.payload); //yeni kişi ekleme    
        },
        deleteContact: (state, action) => {
            state.items = state.items.filter(contact => contact.id !== action.payload); //id'ye göre kişi silme
        }
    }
});
export const { addContact, deleteContact } = contactsSlice.actions;
export const selectContacts=state=>state.contacts.items; //tüm kişileri seçme
export default contactsSlice.reducer;

