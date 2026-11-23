export default function VideoCard({ title }) {
  return (
    <div className="min-w-0">
      <h3 className="break-words text-xl font-bold text-black">{title}</h3>
      {/* あとのステップで、ここを YouTube の iframe に置き換える */}
      <div className="mt-2 h-[150px] w-full rounded bg-gray-300" />
    </div>
  );
}