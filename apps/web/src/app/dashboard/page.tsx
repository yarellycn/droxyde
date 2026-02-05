import UserPanel from "@/component/shared/UserPanel";
import Welcome from "../../component/Welcome";

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col align-middle justify-center text-white">
      <div className="w-screen h-10 bg-black col-start-1 col-end-7"></div>
      <div className="w-screen flex flex-1 overflow-hidden">
        <div className="w-85 flex relative">
          <div className="w-20 bg-black">
            <p>Server list</p>
          </div>
          <div className="w-65 border-t border-l border-(--input-border) bg-gray-950">
            <p>Channel list</p>
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
            <UserPanel />
          </div>
        </div>
        <div className="flex-1 flex justify-center items-center border-t border-r border-(--input-border)">
          <Welcome />
        </div>
        <div className="w-65 border-t border-(--input-border) bg-black">
          <p>User list</p>
        </div>
      </div>
    </div>
  );
}
