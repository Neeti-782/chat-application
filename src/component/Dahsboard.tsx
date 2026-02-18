import { RightPanel } from "./RightPanel";
import { ChatSection } from "./ChatSection";
import { Sidebar } from "./Sidebar";
import { useState } from "react";
import { useUserQuery } from "../store/authSlice";

const Dashboard = () => {
  const [isRightOpen, setIsRightOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const { data } = useUserQuery();

  const handleRightPanelOpen = (roomId: string) => {
    setSelectedRoomId(roomId);
    setIsRightOpen(true);
  };
  return (
    <div className="h-screen min-w-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-purple-800 flex text-white">
      {/* ================= SIDEBAR ================= */}
      <Sidebar onRoomClick={handleRightPanelOpen} />
      {/* ================= CHAT SECTION ================= */}
      <ChatSection
        roomId={selectedRoomId || ""}
        currentUserId={data?.id || ""}
      />

      {/* ================= RIGHT PANEL ================= */}
      {isRightOpen && (
        <RightPanel
          roomId={selectedRoomId || ""}
          onClose={() => setIsRightOpen(false)}
          userId={data?.id || ""}
        />
      )}
    </div>
  );
};

export default Dashboard;
