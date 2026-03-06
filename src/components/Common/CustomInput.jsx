const CustomInput = ({
  labelClassName,
  inputClassName,
  handleChange,
  placeholder,
  label = "",
  inputType,
  touched,
  errors,
  value,
  name,
}) => {
  return (
    <>
      {/* Email section and input */}
      <div className="flex flex-col justify-evenly h-20 mb-3">
        <label className={labelClassName} htmlFor="Email">
          {label}
        </label>
        <input
          className={inputClassName}
          placeholder={placeholder}
          onChange={handleChange}
          type={inputType}
          value={value}
          name={name}
        />
        {errors.email && touched.email && (
          <div className="text-red-700 mt-2">{errors.email}</div>
        )}
      </div>
    </>
  );
};

export default CustomInput;
