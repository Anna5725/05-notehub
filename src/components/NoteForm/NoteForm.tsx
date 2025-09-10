import css from './NoteForm.module.css';
import type {Note} from '../../types/note';
import {useId} from 'react';
import { Formik, Form, Field, ErrorMessage,type FormikHelpers } from 'formik';
import * as Yup from 'yup';

const NoteSchema = Yup.object().shape({
    title:Yup.string()
    .min(3, "Minimum 3 characters")
    .max(50, "Maximum 50 characters")
    .required("Required field"),
    content:Yup.string()
    .max(500, "Maximum 500 characters"), 
    tag:Yup.string()
    .oneOf(["", "Todo","Work", "Personal","Meeting", "Shopping"], "Invalid tag")
    .required("Required field"),
  });
  interface FormValues {
    title:string;
    content:string;
    tag:""|"Todo"|"Work"| "Personal"|"Meeting"| "Shopping";
  }
  interface NoteFormProps {
    initial?:Note|null;
    onClose:()=>void;
    onSave?: (values:{title:string;
      content:string;
      tag:Note["tag"]})=> void;
  }

export default function NoteForm({initial, onClose, onSave}: NoteFormProps) {
    const fieldId = useId();
    const initialValues: FormValues = initial
    ?{title:initial.title,
      content:initial.content,
      tag:initial.tag as FormValues["tag"],
    }
    :{title:"",
      content:"",
      tag:""
    }
    const handleSubmit = (values: FormValues, formikHelpers:FormikHelpers<FormValues>)=>{
        onSave?.(values);
        formikHelpers.resetForm();
    };

    return (
      <Formik 
      initialValues={initialValues} 
      validationSchema={NoteSchema}
      onSubmit={handleSubmit}
      enableReinitialize
      >
        
<Form className={css.form}>
  <div className={css.formGroup}>
    <label htmlFor={`${fieldId}-title`}>Title</label>
<Field 
    id={`${fieldId}-title`} 
    type="text" 
    name="title" 
    className={css.input} />
    <ErrorMessage 
    name="title" 
    component="span" 
    className={css.error}/> 
  </div>
  
  <div className={css.formGroup}>
    <label htmlFor={`${fieldId}-content`}>Content</label>
    <Field
      as='textarea'
      id={`${fieldId}-content`}
      name="content"
      rows={8}
      className={css.textarea}
    ></Field>
    <ErrorMessage  
    name="content" 
    component="span" 
    className={css.error}/>
  </div>

  <div className={css.formGroup}>
    <label htmlFor={`${fieldId}-tag`}>Tag</label>
    <Field
    as="select"
    id={`${fieldId}-tag`} 
    name="tag" 
    className={css.select}>
      <option value="">Select tag</option>
      <option value="Todo">Todo</option>
      <option value="Work">Work</option>
      <option value="Personal">Personal</option>
      <option value="Meeting">Meeting</option>
      <option value="Shopping">Shopping</option>
    </Field>
    <ErrorMessage  
    name="tag" 
    component="span" 
    className={css.error}/>
  </div>

  <div className={css.actions}>
    <button type="button" className={css.cancelButton} 
    onClick={onClose}
    >
      Cancel
    </button>
    <button
      type="submit"
      className={css.submitButton}
    >
     Create note
    </button>
  </div>
</Form>
</Formik>
  );
}