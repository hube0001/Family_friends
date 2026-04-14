import { FiHome } from "react-icons/fi";
import { FaRegStar } from "react-icons/fa";
import { BsChat } from "react-icons/bs";
import { IoPersonOutline } from "react-icons/io5";

const Footer = () => {
  return (
    <div className="flex justify-around items-center">
      <FiHome size={30} />
      <FaRegStar size={30} />
      <BsChat size={30} />
      <IoPersonOutline size={30} />
    </div>
  );
};

export default Footer;
