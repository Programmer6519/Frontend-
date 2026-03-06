import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { React, useState } from "react";

const PasswordInput = ({
  status,
  value,
  handleChange,
  name,
  errors,
  touched,
}) => {
  const dynamicClassName = `text-sm text-gray-600 font-semibold hover:cursor-pointer ${status === "none" ? "invisible" : "visible"}`;
  const toggleEye = () => {
    setEyeType(eyeType === "password" ? "text" : "password");
  };
  const [eyeType, setEyeType] = useState("password");
  const navigate = useNavigate();

  return (
    <>
      {/* Password Setion and input */}

      <div className="mb-4">
        <div className="flex justify-between h-7">
          <label className="text-sm  text-gray-600 font-semibold">
            Password
          </label>
          <a
            className={dynamicClassName}
            onClick={() => {
              navigate("/fp");
            }}
          >
            Forgot Password?
          </a>
        </div>
        <div className="flex relative">
          <input
            className="border-[1.5px] border-gray-300 rounded-[10px] p-3 w-full h-10 mb-2"
            placeholder="Enter your password"
            onChange={handleChange}
            type={eyeType}
            value={value}
            name={name}
          />
          <span
            className="right-3 mt-3 absolute hover:cursor-pointer"
            onClick={toggleEye}
          >
            {eyeType === "text" ? <FaEye /> : <FaEyeSlash />}
          </span>
        </div>
        {errors.password && touched.password && (
          <div className="text-red-700">{errors.password}</div>
        )}
      </div>
    </>
  );
};

export default PasswordInput;
