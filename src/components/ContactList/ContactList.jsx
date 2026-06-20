import Contact from '../Contact/Contact';
import css from './ContactList.module.css';

export default function ContactList({ contacts, onDelete }) {
  return (
    <ul className={css.list}>
      {contacts.map((contact) => (
        <li className={css.listItem} key={contact.id}>
          {/* onDelete fonksiyonunu bir alt bileşene aktarıyoruz */}
          <Contact data={contact} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}