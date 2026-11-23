import { useState } from "react";

export default function SearchForm() {
  // ↓ ここに state と handleSubmit を書く(あなたの担当部分)
const [keyword, setKeyword] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();
    // ここに検索ロジックを追加
  };        

  return (
    <form className="mt-4">
      <div className="mb-4 flex items-center">
        <label htmlFor="keyword" className="text-base text-black">
          Search Keyword:
        </label>
        <input
        id="keyword"
        type="text"
        className="ml-2 w-48 rounded-md border border-gray-200 bg-white px-3 py-2 text-base text-black focus:outline-none focus:ring-2 focus:ring-[#2177ef]"
        value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
        />
      </div>

      <div className="mb-2 flex items-center">
        <label htmlFor="maxResults" className="text-base text-black">
          Max Results:
        </label>
        <input
          id="maxResults"
          type="number"
          min={1}
          max={50}
          className="ml-2 w-48 rounded-md border border-gray-200 bg-white px-3 py-2 text-base text-black focus:outline-none focus:ring-2 focus:ring-[#2177ef]"
          value={maxResults}
          onChange={(e) => setMaxResults(parseInt(e.target.value) || 5)}
        />
      </div>

      <button
        type="submit"
        className="rounded bg-[#2177ef] px-4 py-2 text-base font-medium text-white hover:opacity-90"
      >
        Search
      </button>
    </form>
  );
}