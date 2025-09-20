import { useDispatch } from 'react-redux';
import { addContact } from '../../redux/contactsSlice';
import { useFormik } from 'formik';
import { nanoid } from 'nanoid';
import * as Yup from 'yup';

const ContactForm = () => {
  const dispatch = useDispatch();

  const { values, handleSubmit, handleChange } = useFormik({
    initialValues: { name: '', number: '' },
    validationSchema: Yup.object({
      name: Yup.string().min(3).max(50).required('Name is required'),
      number: Yup.string()
        .matches(/^\d+$/, 'Only numbers allowed')
        .min(3)
        .max(50)
        .required('Number is required'),
    }),
    onSubmit: (values, { resetForm }) => {
      dispatch(addContact({ ...values, id: nanoid() }));
      resetForm();
    },
  });

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label style={{display: 'block'}}>Name</label>
              <input type="text"
                  name="name"
                  value={values.name}
                  onChange={handleChange} />
      </div>
      <div>
        <label style={{display: 'block'}}>Number</label>
        <input
          type="text"
          name="number"
          value={values.number}
          onChange={handleChange}
          onKeyPress={e => {
            if (!/[0-9]/.test(e.key)) e.preventDefault();
          }}
        />
      </div>
      <button type="submit">Add contact</button>
    </form>
  );
};

export default ContactForm;
