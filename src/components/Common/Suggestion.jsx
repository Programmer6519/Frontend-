
const Suggestion = ({ url, suggestion, page }) => {
  const URL = `/${url}`;
  return (
    <>
      <p className="my-4 text-center font-light">
        {suggestion}{" "}
        <span className="font-medium border-b-2 text-black">
          <a href={URL}>{page}</a>
        </span>
      </p>
    </>
  );
};

export default Suggestion;
