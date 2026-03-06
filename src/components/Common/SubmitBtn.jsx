const SubmitBtn = ({ btnText, btnClassName, handleClick, isDisable }) => {
  return (
    <>
      {/* Submit button section */}

      <button
        type="submit"
        className={btnClassName}
        onClick={handleClick}
        disabled={isDisable}
      >
        {btnText}
      </button>
    </>
  );
};

export default SubmitBtn;
