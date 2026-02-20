import { useEffect, useRef, useState } from "react";
import { socket } from "../socket";
import { useGetMessageQuery } from "../store/messageSlice";
import { useGetRoomsQuery } from "../store/roomSlice";
import moment from "moment";
import { FaVideo } from "react-icons/fa";
import { MdPhoneCallback } from "react-icons/md";

export interface Sender {
  id: string;
  email: string;
  name: string;
  isOnline: boolean;
  lastSeen: string | null;
  createdAt: string;
}

export interface Message {
  id: string;
  content: string;
  createdAt: string;
  updatedAt?: string | null;
  senderId: string;
  roomId: string;
  sender?: Sender;
  tempId?: string;
}

interface ChatSectionProps {
  roomId: string;
  currentUserId: string;
}

export const ChatSection = ({ roomId, currentUserId }: ChatSectionProps) => {
  const { data: rooms = [] } = useGetRoomsQuery();
  const { data: initialMessages = [] } = useGetMessageQuery(roomId, {
    skip: !roomId,
  });
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const selectedRoom = rooms.find((room) => room.id === roomId);

  useEffect(() => {
    setMessages(initialMessages);
  }, [initialMessages]);

  useEffect(() => {
    if (!roomId) return;

    socket.emit("joinRoom", roomId);

    socket.off("receiveMessage");
    socket.on("receiveMessage", (newMessage: Message) => {
      setMessages((prev) => {
        const existingIndex = prev.findIndex(
          (msg) => msg.id === newMessage.tempId,
        );

        if (existingIndex !== -1) {
          const updated = [...prev];
          updated[existingIndex] = newMessage;
          return updated;
        }

        return [...prev, newMessage];
      });
    });

    return () => {
      socket.off("receiveMessage");
    };
  }, [roomId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const tempId = `temp-${Date.now()}`;

    const optimisticMessage: Message = {
      id: tempId,
      tempId,
      content: input,
      senderId: currentUserId,
      roomId,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, optimisticMessage]);

    socket.emit("sendmessage", {
      content: input,
      roomId,
      senderId: currentUserId,
      tempId,
    });
    console.log("Saving message:", input, roomId, currentUserId);

    setInput("");
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-8 bg-white/5 backdrop-blur-xl">
      <div className="flex justify-between items-center border-b border-white/20 pb-4">
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold">{selectedRoom?.name} </h1>
          <p className="text-sm opacity-70">
            {selectedRoom?.members.length} Members
          </p>
        </div>
        <div className="flex items-center gap-2 cursor-pointer">
          <button>
            <MdPhoneCallback />
          </button>
          <button>
            <FaVideo />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-6 space-y-6">
        {messages.map((msg) => {
          const isOwn = msg.senderId === currentUserId;

          return (
            <div
              key={msg.id}
              className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`p-4 rounded-xl max-w-md ${
                  isOwn ? "bg-indigo-600" : "bg-white/10"
                }`}
              >
                {!isOwn && (
                  <p className="font-semibold opacity-60 text-xs">
                    {msg.sender?.name}
                  </p>
                )}
                <p>{msg.content}</p>
                <p className="text-xs opacity-60 mt-1">
                  {moment(msg.createdAt).format("HH:MM")}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <div className="flex items-center space-x-4 border-t border-white/20 pt-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          placeholder="Type a message..."
          className="flex-1 px-4 py-3 rounded-xl bg-white/10 outline-none"
        />
        <button
          onClick={handleSend}
          className="px-6 py-3 bg-indigo-600 rounded-xl hover:bg-indigo-700 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
};
