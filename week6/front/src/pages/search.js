import Layout from "../components/Layout";
import SearchForm from "../components/SearchForm";
import VideoCard from "../components/VideoCard";

// 見た目を確認するためのダミーデータ(あとのステップで、APIの結果に置き換える)
const dummyVideos = [
  {
    videoId: "1",
    title: "スパークル [original ver.] - Your name. Music Video edition- 予告編 from new album「人間開花」初回盤DVD",
  },
  { videoId: "2", title: "幾田りら「スパークル」Official Music Video" },
  { videoId: "3", title: "SPARKLE-RADWINPS「歌詞付き」" },
];

export default function Search() {
  return (
    <Layout userName="テストユーザー" containerClassName="max-w-3xl px-6">
      <h1 className="mt-2 text-3xl font-bold text-black">Search Results</h1>

      <SearchForm />

      <section className="ml-4 mt-8 pb-12">
        <h2 className="text-xl font-bold text-black">Videos:</h2>
        <div className="mt-2 grid grid-cols-3 items-start gap-4">
          {dummyVideos.map((video) => (
            <VideoCard key={video.videoId} title={video.title} />
          ))}
        </div>
      </section>
    </Layout>
  );
}