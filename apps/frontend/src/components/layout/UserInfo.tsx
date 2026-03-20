export default function UserInfo({ name }: { name?: string }) {
  return (
    <div className="flex items-center gap-2 p-2 rounded-lg bg-transparent cursor-pointer hover:bg-[rgb(63,46,81)]">
      <div className="w-8 h-8 aspect-square bg-[rgb(255,0,0)] rounded-full"></div>
      <div className="text-[1.1rem] text-[rgb(167,168,177)] font-sans">
        {name}
      </div>
    </div>
  );
}
