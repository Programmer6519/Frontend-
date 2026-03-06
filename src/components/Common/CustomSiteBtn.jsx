const CustomSiteBtn = ({ btnText, btnClassName, Icon }) => {
  return (
    <>
      {/* Sites Links Section */}
      <div className="border-[1.5px] border-gray-300 mb-3 hover:bg-gray-100 hover:cursor-pointer rounded-[10px] text-center flex flex-col items-center">
        <div className="">
          <div className="flex items-center justify-around hover:cursor-pointer h-10">
            {Icon}
            <button className={btnClassName}>{btnText}</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomSiteBtn;
