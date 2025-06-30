import { MdKeyboardArrowLeft } from "react-icons/md";
import { useNavigate } from "react-router-dom";

export default function Breadcrumb({ label }) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1); // Go back if possible
    } else {
      navigate("/"); // Fallback to home
    }
  };

  return (
    <nav className="text-lg mb-6">
      <ol className="flex items-center space-x-2">
        <button
          onClick={handleBack}
          aria-label="Go back"
          className="flex items-center cursor-pointer"
        >
          <MdKeyboardArrowLeft size={30} />
        </button>

        <li className="flex items-center space-x-2">
          <span>{label}</span>
        </li>
      </ol>
    </nav>
  );
}
