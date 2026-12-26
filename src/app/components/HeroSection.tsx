import Image from "next/image";
import Link from "next/link";

const ROOMS = ["Dining", "Living", "Bedroom"];

export default function HeroSection() {
  return (
    <div>
      <div className="flex justify-center items-center">
        <div className="bg-[url('/b-1.png')] h-[600px] w-full max-w-[1000px] flex justify-end items-center bg-cover bg-center m-10">
          <div className="bg-[#FFF3E3] w-[90%] max-w-[543px] h-auto p-5 right-0 shadow-lg">
            <h3 className="text-black text-xl">New Arrival</h3>
            <h3 className="leading-[65px] font-bold text-5xl text-[#B88E2F]">
              Discover Our <br />
              New Collection
            </h3>
            <p className="text-gray-700 mt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis.
            </p>
            <Link href="/Shop" className="inline-block bg-[#B88E2F] py-3 px-6 text-sm font-bold text-white mt-4 hover:bg-[#a27924] transition">
              BUY NOW
            </Link>
          </div>
        </div>
      </div>
      <div>
        <h2 className="text-center font-extrabold text-2xl">Browse The Range</h2>
        <p className="text-center text-gray-500 mt-2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 py-10">
          {ROOMS.map((room) => (
            <Link key={room} href={`/Shop?q=${room.toLowerCase()}`} className="group">
              <div className="overflow-hidden rounded-xl transition-shadow duration-300 group-hover:shadow-xl group-focus-visible:shadow-xl">
                <Image
                  src={`/${room}.png`}
                  alt=""
                  width={300}
                  height={150}
                  className="transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transform-none"
                />
              </div>
              <h3 className="text-center py-4 font-bold transition-colors group-hover:text-[#B88E2F] group-focus-visible:text-[#B88E2F]">{room}</h3>
            </Link>
          ))}
        </div>
      </div>
      <h2 className="text-center font-extrabold text-3xl mb-10">Our Products</h2>
    </div>
  );
}
