import { useState } from "react";

export const useForm = (initialValues, validate) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value,
    });
    if (validate) {
      setErrors(validate(values));
    }
  };

  return {
    values,
    errors,
    handleChange,
    setValues,
  };
};
