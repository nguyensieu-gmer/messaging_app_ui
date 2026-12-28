import loadImg from "../assets/loading.webp";

export function Loading() {
  return (
    <div className="flex items-center ml-auto">
      <p className="text-sm">sending</p>
      <img
        src={loadImg}
        alt="Sending..."
        className="w-4 h-4 object-contain animate-spin"
      />
    </div>
  );
}
