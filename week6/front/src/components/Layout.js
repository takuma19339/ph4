import { Inter } from "next/font/google";
import Header from "./Header";

const inter = Inter({ subsets: ["latin"] });

export default function Layout({ children, userName, containerClassName = "max-w-7xl px-7" }) {
  return (
    <div className={`min-h-screen bg-[#f7f7f7] ${inter.className}`}>
      <div className={`mx-auto w-full ${containerClassName}`}>
        <Header userName={userName} />
        <main>{children}</main>
      </div>
    </div>
  );
}