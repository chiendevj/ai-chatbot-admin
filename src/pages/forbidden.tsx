import { Link } from "react-router-dom";
import Icons from "../constants/icons";
import URLS from "../constants/urls";
import { useEffect } from "react";

export default function Forbidden() {
  useEffect(() => {
    document.title = "Forbidden - TCOM";
  }, []);
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md text-center">
        <div className="flex justify-center mb-4">
          <Icons.MdOutlineBlock className="text-red-500 w-12 h-12" />
        </div>
        <h1 className="text-3xl font-bold text-red-600 mb-2">Forbidden</h1>
        <p className="text-gray-600 mb-6">
          You do not have permission to access this page.
        </p>
        <Link
          to={URLS.HOME}
          className="bg-blue-500 cursor-pointer text-white px-4 py-2 rounded hover:bg-blue-600 transition uppercase"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
