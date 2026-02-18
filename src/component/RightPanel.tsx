import { useState } from "react";
import {
  useAddMembersMutation,
  useDeleteRoomMutation,
  useGetRoomsQuery,
  useGetUserQuery,
  useRemoveMembersMutation,
} from "../store/roomSlice";
import { RxCross2 } from "react-icons/rx";

interface RightPanelProps {
  roomId: string;
  userId: string;
  onClose: () => void;
}

export const RightPanel = ({ roomId, onClose, userId }: RightPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: users = [] } = useGetUserQuery();
  const { data: rooms = [] } = useGetRoomsQuery();
  const [deleteRoom] = useDeleteRoomMutation();
  const [addMember] = useAddMembersMutation();
  const [removemembers] = useRemoveMembersMutation();
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [removeMember, setRemoveMember] = useState(false);

  const OnClose = () => {
    setIsOpen(false);
  };
  const selectedRoom = rooms.find((room) => room.id === roomId);

  const handleSelected = (id: string) => {
    setSelectedUserId(id);
  };
  const handleAddMember = async (newUserId: string) => {
    if (!roomId) return;
    try {
      await addMember({
        roomId,
        newUserId,
      }).unwrap();

      alert("User added successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to add user");
    }
  };

  const handleRemoveMember = async (targetId: string, roomId: string) => {
    try {
      await removemembers({ targetId, roomId }).unwrap();
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = () => {
    if (!selectedUserId) return;
    handleAddMember(selectedUserId);
    setIsOpen(false);
  };
  const handleAdd = () => {
    setIsOpen(true);
  };

  const handleRem = () => {
    setIsOpen(true);
    setRemoveMember(true);
  };

  const handleRemove = () => {
    if (!selectedUserId) return;
    handleRemoveMember(selectedUserId, roomId);
    setIsOpen(false);
  };

  const handleDelete = async () => {
    if (!roomId && !selectedUserId) return;
    try {
      await deleteRoom({
        roomId,
        currentUserId: userId,
      }).unwrap();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div className="w-72 bg-white/10 backdrop-blur-xl p-6">
        <div className="relative">
          <RxCross2
            className="absolute right-0.5 border border-white rounded-sm"
            size={20}
            onClick={onClose}
          />{" "}
        </div>
        <div className="text-center mb-6">
          <div className="w-24 h-24 mx-auto rounded-full bg-purple-600 mb-4"></div>
          <h2 className="text-xl font-bold">{selectedRoom?.name}</h2>
          <p className="text-green-400 text-sm">
            {" "}
            {selectedRoom?.members.length} Members Online
          </p>
        </div>

        <h3 className="font-semibold mb-4">Online Members</h3>

        {selectedRoom?.members.map((val, index) => (
          <div key={index} className="space-y-4">
            <div className="flex items-center justify-between">
              <p>{val.user.name}</p>
              <span className="w-3 h-3 bg-green-400 rounded-full"></span>
            </div>
          </div>
        ))}
        <button
          onClick={handleAdd}
          className="w-full mt-8 py-3 bg-green-600/80 rounded-xl hover:bg-green-700 transition"
        >
          Add Members
        </button>
        <button
          onClick={handleRem}
          className="w-full mt-8 py-3 bg-purple-600/80 rounded-xl hover:bg-purple-700 transition"
        >
          Remove Members
        </button>
        <button
          onClick={handleDelete}
          className="w-full mt-8 py-3 bg-red-600/80 rounded-xl hover:bg-red-700 transition"
        >
          Leave Room
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="w-[500px] bg-gradient-to-br from-purple-900 via-indigo-900 to-purple-800 rounded-2xl p-8 shadow-2xl relative">
            <h2 className="text-2xl font-bold mb-6 text-center">
              Add Memebers
            </h2>
            <>
              {!removeMember
                ? users.map((user) => (
                    <div
                      key={user.id}
                      onClick={() => handleSelected(user.id)}
                      className={`p-2 border-b cursor-pointer 
            ${
              selectedUserId === user.id
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-500"
            }`}
                    >
                      <h3 className="font-semibold">{user.name}</h3>
                    </div>
                  ))
                : selectedRoom?.members.map((member) => (
                    <div
                      key={member.user.id}
                      onClick={() => handleSelected(member.user.id)}
                      className={`p-2 border-b cursor-pointer 
            ${
              selectedUserId === member.user.id
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-500"
            }`}
                    >
                      <h3 className="font-semibold">{member.user.name}</h3>
                    </div>
                  ))}
            </>

            <div className="space-y-5">
              {/* Buttons */}
              <div className="flex justify-center gap-6 pt-4">
                <button
                  onClick={OnClose}
                  className="px-6 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition"
                >
                  Cancel
                </button>

                <button
                  onClick={removeMember ? handleRemove : handleSubmit}
                  disabled={!selectedUserId}
                  className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg disabled:opacity-50 cursor-pointer"
                >
                  {removeMember ? "Removed" : "Added"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
