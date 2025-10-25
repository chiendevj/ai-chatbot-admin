import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "../hooks/auth/use-auth";
import { io, Socket } from "socket.io-client";
import { SocketType } from "../constants/socket.constaints";
type AppContextType = {
  socket: Socket;
  onlineUserIds: string[];
};
const AppContext = createContext<AppContextType | undefined>(undefined);
const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const [onlineUserIds, setOnlineUserIds] = useState<string[]>([]);
  const socket = useMemo(
    () =>
      io(`${import.meta.env.VITE_SOCKET_URL}`, {
        autoConnect: true,
        transports: ["websocket"],
      }),
    [],
  );
  useEffect(() => {
    if (user) {
      socket.connect();
      socket.on(SocketType.CONNECT, () => {
        socket.emit(SocketType.REGISTER, {
          userId: user.sub,
        });
      });

      socket.on(SocketType.ONLINE_USERS, (data: any) => {
        setOnlineUserIds(data);
      });
    }
    return () => {
      socket.off(SocketType.CONNECT);
      socket.off(SocketType.ONLINE_USERS);
      socket.disconnect();
    };
  }, [user]);
  return (
    <AppContext.Provider value={{ socket, onlineUserIds }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;

export const useAppProvider = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppProvider must be used within an AppProvider");
  }
  return context;
};
