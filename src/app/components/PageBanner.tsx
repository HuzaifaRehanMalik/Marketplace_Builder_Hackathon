import Link from "next/link";

export default function PageBanner({ title }: { title: string }) {
  return (
    <div className="px-4 md:px-10 py-10">
      <div className="bg-[url('/Rectangle1.png')] bg-cover bg-center h-[300px] w-full flex justify-center items-center">
        <div>
          <h1 className="text-4xl text-center font-semibold">{title}</h1>
          <p className="text-xs font-medium text-center">
            <Link href="/">Home</Link> {" > "} {title}
          </p>
        </div>
      </div>
    </div>
  );
}
