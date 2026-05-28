import React from "react";
import { useFormik } from "formik";
import Select from "react-select/base";
import * as Yup from 'yup'

const initialValues = {
  fname: "",
  lname: "",
  email: "",
  major: "",
  dorm: "",
};

const onSubmit = (values) => {
  console.log("Form data", values);
};

const validate = (values) => {
  let errors = {};

  if (!values.fname) {
    errors.fname = "Required";
  }
  if (!values.lname) {
    errors.lname = "Required";
  }
  if (!values.email) {
    errors.email = "Required";
  } else if (
    !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i.test(values.email)
  ) {
    errors.email = "Invalid email format";
  }
  if (!values.major) {
    errors.major = "Required";
  } 

  if (!values.dorm) {
    errors.dorm = "Required";
  }

  return errors;
};

const validationSchema = Yup.object({
   fname: Yup.string().required('Required'),
   lname: Yup.string().required('Required'),
   email: Yup.string().email('Invalid email format').required('Required'),
   major: Yup.string().required('Required'),
   dorm: Yup.string().required('Required')
})

function YoutubeForm() {
  const formik = useFormik({
    initialValues,
    onSubmit,
    validationSchema,
  });

  console.log("Visited fields", formik.touched);

  return (
    <div className="flex h-screen mt-8 justify-center">
      <form
        onSubmit={formik.handleSubmit}
        className="w-full max-w-md bg-white p-8"
      >
        <div className="mb-5">
          <label htmlFor="fname" className="flex mb-1 font-bold">
            First Name
          </label>
          <input
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.fname}
            className="block min-w-0 grow-0 mb-1 border rounded-md py-1.5 pr-3 pl-1 text-base text-gray-900"
            type="text"
            id="fname"
            name="fname"
          />
          {formik.touched.fname && formik.errors.fname ? <div className="text-red-600">{formik.errors.fname}</div> : null}
          </div>
        

        <div className="mb-5">
          <label htmlFor="lname" className="flex mb-1 font-bold">
            Last Name
          </label>
          <input
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.lname}
            name="lname"
            id="lname"
            className="block min-w-0 grow-0 mb-1 border rounded-md py-1.5 pr-3 pl-1 text-base text-gray-900"
          />
          {formik.touched.lname && formik.errors.lname ? <div className="text-red-600">{formik.errors.lname}</div> : null}
         </div>
        
         <div className="mb-5">
          <label htmlFor="email" className="flex mb-1 font-bold">
            Email
          </label>
          <input
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            className="block min-w-0 grow-0 mb-1  border rounded-md py-1.5 pr-3 pl-1 text-base text-gray-900"
            type="email"
            id="email"
            name="email"
          />
          {formik.touched.email && formik.errors.email ? <div className="text-red-600">{formik.errors.email}</div> : null}
         </div>
        
         <div className="mb-5">
          <label htmlFor="major" className="flex mb-1 font-bold">
            Major
          </label>
          <input
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.major}
            className="block min-w-0 grow-0 mb-1 border rounded-md py-1.5 pr-3 pl-1 text-base text-gray-900"
            type="text"
            id="major"
            name="major"
          />
          {formik.touched.major && formik.errors.major ? <div className="text-red-600">{formik.errors.major}</div> : null}
         </div>
        

        <label htmlFor="select" className="flex mb-1 font-bold">
          Dorm
        </label>
        <select
          onChange={formik.handleChange}
          value={formik.values.dorm}
          onBlur={formik.handleBlur}
          className="block w-50 mb-4 border rounded-md py-1.5 pr-3 pl-1 text-base text-gray-900"
          id="dorm"
          name="dorm"
        >
          <option value="adams">Adams</option>
          <option value="quincy">Quincy</option>
          <option value="longfellow">Longfellow</option>
          <option value="Lowell">Lowell</option>
          <option value="winthrop">Winthrop</option>
        </select>

        <button type="submit" className="border rounded-md px-2">
          Submit
        </button>
      </form>
    </div>
  );
}

export default YoutubeForm;
