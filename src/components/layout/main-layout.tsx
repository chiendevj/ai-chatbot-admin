import React, { useState } from "react";
import { motion } from "framer-motion";
import SidebarLeft from "../../views/sidebar-left";
import Icons from "../../constants/icons";
import SidebarCollapsed from "../../views/sidebar-collapsed";
import URLS from "../../constants/urls";
import { Permission } from "../../constants/enum";
import AppProvider from "../../providers/app-provider";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(true);

  const dataMenu = [
    {
      name: "Home",
      icon: <Icons.IoGrid size={20} />,
      href: URLS.HOME,
      permission: "",
    },
    {
      name: "Messages",
      icon: <Icons.TbMessageChatbot size={20} />,
      href: URLS.MESSAGES,
      permission: Permission.Message_Get,
    },
    {
      name: "Documents",
      icon: <Icons.IoDocumentsOutline size={20} />,
      href: URLS.DOCUMENTS,
      permission: Permission.Document_Get,
    },
    {
      name: "Users",
      icon: <Icons.TbUsers size={20} />,
      href: URLS.USERS,
      permission: Permission.User_Get,
    },
    {
      name: "Roles",
      icon: <Icons.RolesIcon size={20} />,
      href: URLS.ROLES,
      permission: Permission.Role_Get,
    },
    {
      name: "Settings",
      icon: <Icons.BsGear size={20} />,
      href: URLS.SETTINGS,
      permission: Permission.Setting_Get,
    },
  ];

  return (
    <AppProvider>
      <div className="flex h-screen w-full overflow-hidden">
        <motion.div
          animate={{ width: isOpen ? 240 : 72 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="h-full bg-white/70 backdrop-blur-md
                   text-gray-800 
                   border-r border-gray-200 
                   flex flex-col relative shadow-lg"
        >
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="absolute -right-4 top-0 z-20 w-10 h-10
             flex items-center justify-center 
             rounded-full bg-white 
             text-indigo-600  
             border border-gray-200 
             shadow-lg hover:shadow-xl
             transition-all duration-200 hover:scale-110"
          >
            {isOpen ? (
              <Icons.MdKeyboardDoubleArrowLeft size={20} />
            ) : (
              <Icons.MdKeyboardDoubleArrowRight size={20} />
            )}
          </button>
          <div className="flex-1 overflow-hidden">
            {isOpen ? (
              <SidebarLeft items={dataMenu} />
            ) : (
              <SidebarCollapsed items={dataMenu} />
            )}
          </div>
        </motion.div>

        <motion.div
          layout
          className="flex-1 overflow-y-auto 
                   bg-gray-50 
                   text-gray-900  
                   transition-colors duration-300 p-6"
        >
          {children}
        </motion.div>
      </div>
    </AppProvider>
  );
}
