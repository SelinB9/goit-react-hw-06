import { useSelector, useDispatch } from 'react-redux';
import { selectContacts, deleteContact } from '../../redux/contactsSlice';
import { selectNameFilter } from '../../redux/filtersSlice';

const ContactList = () => {
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectNameFilter);
  const dispatch = useDispatch();

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <ul>
      {filteredContacts.map(contact => (
        <li key={contact.id}>
          {contact.name} - {contact.number}
          <button onClick={() => dispatch(deleteContact(contact.id))}>Delete</button>
        </li>
      ))}
    </ul>
  );
};

/*CONTACT TAGİNDEN BUTONU ALMIŞTIK AMA BURDA YENİDEN YAZDIK MECBUR 
FİLTRELEME MANTIĞI TAM OLSUN DİYE DEĞİŞKEN ATADIK FİLTEREDCONTACT DİYE CONTACT.MAP OLARAKTA YAPARIZ AMA 
HEPSİ LİSTELENİR FİLTRELEME TAM OLMAZMIŞ*/
export default ContactList;
