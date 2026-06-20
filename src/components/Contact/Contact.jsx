import { IoPerson, IoCall } from 'react-icons/io5';
import css from './Contact.module.css';

export default function Contact({ data: { id, name, number }, onDelete }) {
  return (
    <div className={css.card}>
      <div className={css.infoWrapper}>
        <div className={css.infoLine}>
          <IoPerson className={css.icon} size="18" />
          <p className={css.text}>{name}</p>
        </div>
        <div className={css.infoLine}>
          <IoCall className={css.icon} size="18" />
          <p className={css.text}>{number}</p>
        </div>
      </div>
      {/* Tıklandığında App.jsx'teki silme fonksiyonunu tetikleyen buton */}
      <button className={css.button} onClick={() => onDelete(id)}>
        Delete
      </button>
    </div>
  );
}