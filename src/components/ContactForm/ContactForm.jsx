import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { nanoid } from 'nanoid';
import css from './ContactForm.module.css';

// Dokümanda istenen validation (doğrulama) kuralları
const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, 'Too Short!')
    .max(50, 'Too Long!')
    .required('Required'),
  number: Yup.string()
    .min(3, 'Too Short!')
    .max(50, 'Too Long!')
    .required('Required'),
});

const initialValues = {
  name: '',
  number: '',
};

export default function ContactForm({ onAdd }) {
  const handleSubmit = (values, actions) => {
    // Form gönderildiğinde benzersiz bir id üreterek App.jsx'e paslıyoruz
    onAdd({
      id: nanoid(),
      name: values.name,
      number: values.number,
    });
    // Başarıyla eklendikten sonra input alanlarını temizler
    actions.resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={ContactSchema}
    >
      <Form className={css.form}>
        <div className={css.fieldWrapper}>
          <label htmlFor="name" className={css.label}>Name</label>
          <Field type="text" name="name" id="name" className={css.input} />
          <ErrorMessage name="name" component="span" className={css.error} />
        </div>

        <div className={css.fieldWrapper}>
          <label htmlFor="number" className={css.label}>Number</label>
          <Field type="text" name="number" id="number" className={css.input} />
          <ErrorMessage name="number" component="span" className={css.error} />
        </div>

        <button type="submit" className={css.button}>Add contact</button>
      </Form>
    </Formik>
  );
}