import Image from "next/image";
const PetCard = ({ img, breed, location }) => {
  return (
    <div className="bg-white rounded-xl  w-fit">
      <Image className="rounded-xl" src="https://placecats.com/neo/300/200" alt={breed} width={300} height={200} />
      <h4>{breed}</h4>
      <p className="text-gray-400">{location}</p>
    </div>
  );
};

export default PetCard;
