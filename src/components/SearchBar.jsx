import { FaSearch } from "react-icons/fa";

const Searchbar = () => {
  return (
    <div className="flex">
      <FaSearch size={40} className="text-white bg-[#F2968F] rounded-full p-2" />
      <input className="outline rounded-xl p-2" type="text" placeholder="search breeds" />
    </div>
  );
};

export default Searchbar;
