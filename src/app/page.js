import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PetCard from "@/components/PetCard";
import Searchbar from "@/components/SearchBar";
import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-[#FCFCFC]">
      <Header />
      <Searchbar />
      <div className="grid grid-cols-2 ">
        <PetCard img="https://placecats.com/neo/300/200" breed="Maine Coon" location="København" />
        <PetCard img="https://placecats.com/neo/300/200" breed="Maine Coon" location="København" />
        <PetCard img="https://placecats.com/neo/300/200" breed="Maine Coon" location="København" />
        <PetCard img="https://placecats.com/neo/300/200" breed="Maine Coon" location="København" />
      </div>
      <Footer />
    </main>
  );
}
