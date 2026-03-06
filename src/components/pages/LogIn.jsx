import { ToastContainer, toast } from "react-toastify";
import LoginScreen from "../screens/LoginScreen";
import { useFormik } from "formik";
import { useState } from "react";
import * as yup from "yup";

const LogIn = () => {
  const [loading, setloading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: yup.object({
      email: yup.string().email("Invalid Email").required("Email is required"),
      password: yup
        .string()
        .min(8, "Minimum length is 8")
        .max(12, "Maximum length is 12")
        .required("Password is required"),
    }),
    onSubmit: async (values, {resetForm}) => {
      try {
        setloading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        localStorage.setItem("user", JSON.stringify(values));
        toast.success("User Login Successfully");
      } catch (error) {
        toast.error("Error while submitting");
        console.log("error...", error);
      } finally {
        setloading(false);
        resetForm();
      }
    },
  });

  return (
    <>
      <LoginScreen
        handleChange={formik.handleChange}
        handleSubmit={formik.handleSubmit}
        ToastContainer={ToastContainer}
        touched={formik.touched}
        values={formik.values}
        errors={formik.errors}
        loading={loading}
      />
      <ToastContainer />
    </>
  );
};

export default LogIn;
