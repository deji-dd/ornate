import Image from "next/image";

export default function SectionTitle({
  section,
  title,
}: {
  section: string;
  title: string;
}) {
  return (
    <div className="flex flex-col sm:w-xl gap-7 font-sans">
      <div className="flex gap-3">
        <Image alt="Star" src={"/home-about-star.svg"} width={20} height={20} />
        <p className="uppercase font-normal text-base tracking-wide text-[#232323]">
          {section}
        </p>
      </div>

      <h2 className="sm:text-5xl text-4xl font-bold capitalize">{title}</h2>
    </div>
  );
}
