import { FaSpinner } from "react-icons/fa";

export default function LoadingPage() {
  return (
    <div className="flex flex-col justify-center items-center mt-32 ">
      <div className="text-3xl font-semibold text-gray-700">
        Please wait till the questions are loaded.
      </div>
      <FaSpinner
        className="text-gray-500 size-8 mt-10 text-xl text-center"
        style={{ animation: "spin 1s linear infinite" }}
      />{" "}
      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
