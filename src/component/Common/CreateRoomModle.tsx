interface Props {
  onClose: () => void;
  handleCreate: () => void;
  roomName: string;
  isGroup: boolean;
  setRoomName: React.Dispatch<React.SetStateAction<string>>;
  setIsGroup: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function CreateRoomModal({
  onClose,
  handleCreate,
  roomName,
  isGroup,
  setIsGroup,
  setRoomName,
}: Props) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="w-[500px] bg-gradient-to-br from-purple-900 via-indigo-900 to-purple-800 rounded-2xl p-8 shadow-2xl relative">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Create New Chat Room
        </h2>

        <div className="space-y-5">
          <div>
            <label className="block mb-2 text-sm font-semibold">
              Room Name
            </label>
            <input
              type="text"
              placeholder="Enter room name"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              className="w-full p-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold">
              Is this group?
            </label>
            <select
              value={isGroup.toString()}
              onChange={(e) => setIsGroup(e.target.value === "true")}
              className="w-full p-3 rounded-lg bg-white/10 border border-white/20"
            >
              <option value="true">Yes (Group)</option>
              <option value="false">No (Private)</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-6 pt-4">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition"
            >
              Cancel
            </button>

            <button
              disabled={!roomName || !isGroup}
              onClick={handleCreate}
              className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg disabled:opacity-50"
            >
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
