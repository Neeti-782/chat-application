import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateRoomMutation, useGetRoomsQuery } from "../store/roomSlice";
import { useLogoutMutation } from "../store/authSlice";

export const useSidebar = () => {
  const [logOut] = useLogoutMutation();
  const { data: rooms = [] } = useGetRoomsQuery();
  const navigate = useNavigate();
  const [roomName, setRoomName] = useState("");
  const [isGroup, setIsGroup] = useState<boolean>(false);
  const [open, setOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [isRightOpen, setIsRightOpen] = useState(false);

  const [createRoom] = useCreateRoomMutation();

  const handleCreate = async () => {
    const data = { name: roomName, isGroup };

    try {
      await createRoom(data).unwrap();
      setOpen(false);
      setRoomName("");
      setIsGroup(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = async () => {
    try {
      await logOut().unwrap();
      localStorage.removeItem("token");
      navigate("/");
    } catch {
      console.log("error");
    }
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleRightPanelOpen = (roomId: string) => {
    console.log("roomId", roomId);
    setSelectedRoomId(roomId);
    setIsRightOpen(true);
    console.log("roomId", roomId, isRightOpen);
  };

  return {
    rooms,
    open,
    roomName,
    isGroup,
    selectedRoomId,
    isRightOpen,
    setRoomName,
    setIsGroup,
    setOpen,
    setIsRightOpen,
    handleCreate,
    handleRightPanelOpen,
    handleLogout,
    handleOpen,
  };
};
