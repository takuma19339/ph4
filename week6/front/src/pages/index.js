import Layout from "../components/Layout";
import MenuCard from "../components/MenuCard";

export default function Home() {
  return (
    <Layout>
      <div className="mt-3 text-center">
        <h1 className="text-3xl font-bold text-black">Welcome to VIBELY</h1>
        <p className="mt-4 text-lg text-black">人気の動画や音楽を見つけましょう！</p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-7 pb-12 md:grid-cols-2">
        <MenuCard
          href="/trending"
          title="Trending"
          imageSrc="/images/trending.png"
          imageWidth={455}
          description="人気のプレイリストや動画に出会いましょう。"
        />
        <MenuCard
          href="/search"
          title="Search"
          imageSrc="/images/search.png"
          imageWidth={399}
          description="キーワードに沿って動画や音楽を検索しましょう。"
        />
      </div>
    </Layout>
  );
}