import { BiPlus } from "react-icons/bi";
import CreateRoomModal from "./Common/CreateRoomModle";
import { useSidebar } from "../hooks/sidebar";

interface SidebarProps {
  onRoomClick: (roomId: string) => void;
}

export const Sidebar = ({ onRoomClick }: SidebarProps) => {
  const {
    rooms,
    open,
    roomName,
    isGroup,
    search,
    setSearch,
    setRoomName,
    setIsGroup,
    setOpen,
    handleCreate,
    handleLogout,
    handleOpen,
  } = useSidebar();

  return (
    <>
      <div className="w-64 bg-black/20 backdrop-blur-xl p-6 flex flex-col justify-between">
        <div>
          <div className="items-center justify-between flex">
            <h2 className="text-xl font-bold mb-6">Chat Rooms</h2>
            <button
              onClick={handleOpen}
              className="border border-white rounded-sm cursor-pointer"
            >
              <BiPlus />
            </button>
          </div>

          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-2 mb-6 rounded-lg bg-white/10 outline-none"
          />

          <div className="space-y-4">
            {rooms.map((val, key) => (
              <div
                key={key}
                className="p-3 rounded-xl bg-white/10 cursor-pointer hover:bg-white/20"
                onClick={() => onRoomClick(val.id)}
              >
                <p className="font-semibold">{val.name}</p>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="mt-6 bg-red-500/80 hover:bg-red-600 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      {open && (
        <CreateRoomModal
          onClose={() => setOpen(false)}
          handleCreate={handleCreate}
          roomName={roomName}
          isGroup={isGroup}
          setRoomName={setRoomName}
          setIsGroup={setIsGroup}
        />
      )}
    </>
  );
};
