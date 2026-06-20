import { useState, useEffect } from 'react';
import ContactForm from './components/ContactForm/ContactForm';
import SearchBox from './components/SearchBox/SearchBox';
import ContactList from './components/ContactList/ContactList';
import css from './App.module.css';

// GoIT Dokümanında verilen ilk statik dizi verileri
const initialContacts = [
  { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
  { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
  { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
  { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
];

export default function App() {
  // 1. ADIM: Uygulama ilk açıldığında localStorage'da veri var mı diye bakıyoruz.
  // Varsa onu yüklüyoruz, yoksa initialContacts dizisini başlangıç değeri yapıyoruz.
  const [contacts, setContacts] = useState(() => {
    const savedContacts = window.localStorage.getItem('saved-contacts');
    if (savedContacts !== null) {
      return JSON.parse(savedContacts);
    }
    return initialContacts;
  });

  const [filter, setFilter] = useState('');

  // 2. ADIM: contacts state'i her değiştiğinde (ekleme veya silme yapıldığında)
  // güncel listeyi otomatik olarak localStorage'a string formatında kaydediyoruz.
  useEffect(() => {
    window.localStorage.setItem('saved-contacts', JSON.stringify(contacts));
  }, [contacts]);

  // Yeni kişi ekleme fonksiyonu
  const addContact = (newContact) => {
    setContacts((prevContacts) => {
      return [...prevContacts, newContact];
    });
  };

  // Kişi silme fonksiyonu (Videodaki Delete butonunun tetiklediği yer)
  const deleteContact = (contactId) => {
    setContacts((prevContacts) => {
      return prevContacts.filter((contact) => contact.id !== contactId);
    });
  };

  // Arama filtresine göre listeyi daraltma mantığı
  const visibleContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className={css.container}>
      <h1>Phonebook</h1>
      {/* Adım 3'teki Formik form bileşeni */}
      <ContactForm onAdd={addContact} />
      {/* Adım 2'deki arama çubuğu bileşeni */}
      <SearchBox value={filter} onFilter={setFilter} />
      {/* Adım 1 ve Adım 4'teki listeleme ile silme fonksiyonu */}
      <ContactList contacts={visibleContacts} onDelete={deleteContact} />
    </div>
  );
}