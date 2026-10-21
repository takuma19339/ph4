import Image from "next/image";
import Link from "next/link";

export default function MenuCard({ href, title, imageSrc, imageWidth, description }) {
  return (
    <Link
      href={href}
      className="block rounded border border-[#4e80ee] px-6 py-6 text-center shadow hover:border-[#263fa8]"
    >
      <h2 className="text-xl font-bold text-black">{title}</h2>
      <Image
        src={imageSrc}
        alt=""
        width={imageWidth}
        height={246}
        className="mx-auto mt-3"
      />
      <p className="mt-3 text-base text-black">{description}</p>
    </Link>
  );
}