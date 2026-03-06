
const Divider = () => {
  return (
    <>
      {/* Divider section aka "or" */}
      <div className="flex items-center my-6">
        <div className="grow border-t border-gray-300"></div>
        <span className="shrink mx-4 text-[12px] font-bold  text-gray-400">
          OR
        </span>
        <div className="grow border-t border-gray-300"></div>
      </div>
    </>
  );
};

export default Divider;
