import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";

export default function Header({ userName }) {
  const router = useRouter();
  const handleLogout = () => {
    // Logout logic here
    router.push("/login");
  };

  return (
    <header className="flex items-start justify-between pt-4">
      <Link href="/">
        <Image src="/images/logo.png" alt="Vibely" width={80} height={80} />
      </Link>
      <div className="mt-4 text-right text-base text-black">
        {userName && <p>Welcome, {userName}!</p>}
        <button type="button" className="hover:opacity-70" onClick={handleLogout}>
          ログアウト
        </button>
      </div>
    </header>
  );
}