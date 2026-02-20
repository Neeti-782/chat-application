import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateRoomMutation, useGetRoomsQuery } from "../store/roomSlice";
import { useLogoutMutation } from "../store/authSlice";
import { useDebounce } from "../helper/debouncing";

export const useSidebar = () => {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  const [logOut] = useLogoutMutation();
  const { data: rooms = [] } = useGetRoomsQuery(debouncedSearch, {
    skip: debouncedSearch.length > 2,
  });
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
    setSelectedRoomId(roomId);
    setIsRightOpen(true);
  };

  return {
    rooms,
    open,
    roomName,
    isGroup,
    selectedRoomId,
    isRightOpen,
    search,
    setSearch,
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
