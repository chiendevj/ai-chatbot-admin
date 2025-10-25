import { ConversationTabsConstrant } from "../../constants/conversation-tabs.constrant";

interface IConversationTabsFilter {
  tabs?: { key: string; label: string }[];
  activeTab: string;
  onChange: (tabKey: string) => void;
}

export default function ConversationTabsFilter({
  tabs = ConversationTabsConstrant,
  activeTab,
  onChange,
}: IConversationTabsFilter) {
  return (
    <div className="flex items-center gap-3">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={`px-5 py-1 font-medium rounded-xl cursor-pointer transition-colors duration-200
              ${
                isActive
                  ? "text-white bg-gradient-to-r from-[#0b72ff] to-[#1c43af]"
                  : "text-black bg-gray-100 hover:bg-gray-200"
              }
            `}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
