import React from "react";
import SignUpScreen from "../screens/SignUpScreen";
import { useState } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import { ToastContainer, toast } from "react-toastify";

const Signup = () => {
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
        toast.success("User Signed Up successfully");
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
      {" "}
      <SignUpScreen
        values={formik.values}
        errors={formik.errors}
        touched={formik.touched}
        handleSubmit={formik.handleSubmit}
        handleChange={formik.handleChange}
        loading={loading}
      />
      <ToastContainer />
    </>
  );
};

export default Signup;
