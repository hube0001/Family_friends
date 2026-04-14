import { LuBellDot } from "react-icons/lu";

const Header = () => {
  return (
    <div className="flex justify-between">
      <h3 className="font-bold">FamilyFriends</h3>
      <LuBellDot size={30} />
    </div>
  );
};

export default Header;
