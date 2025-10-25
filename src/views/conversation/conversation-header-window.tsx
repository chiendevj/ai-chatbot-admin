import { useParams } from "react-router-dom";
import { MdOutlineContactSupport, MdOutlineMailOutline } from "react-icons/md";
import { CiClock2 } from "react-icons/ci";
import dayjs from "dayjs";
import { useAppProvider } from "../../providers/app-provider";
import { avatarUrl } from "../../constants/avatar-url";
import { useConversations } from "../../hooks/conversation/use-conversations";

export default function ConversationHeaderWindow() {
  const { id } = useParams();
  const {
    detailQuery: { data },
  } = useConversations({ selectedId: id });
  const { onlineUserIds } = useAppProvider();
  return (
    <div className="w-full p-3 border-b-1 border-gray-300">
      <div className="flex items-center mb-2 relative">
        <button className="w-10 h-10 flex justify-center items-center mr-2 cursor-pointer group relative">
          <MdOutlineContactSupport size={20} />

          <div
            className="absolute top-full left-0 mt-2 shadow bg-white border border-gray-300 w-[250px] h-[200px] flex flex-col rounded-xl overflow-hidden 
                        opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10"
          >
            <div className="h-30 w-full bg-gradient-to-r from-violet-200 to-pink-200 relative">
              <img
                src={`${avatarUrl}${data?.data?.receiver?.fullname}`}
                className="w-15 h-15 object-cover rounded-full absolute top-[50%] translate-y-0.5 left-2 border-2 border-white"
              />
            </div>
            <div className="h-full w-full pt-[calc(3.75rem/2)] px-3">
              <h5 className="text-black font-medium mb-2 text-start">
                {data?.data?.receiver?.fullname}
              </h5>
              <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                <MdOutlineMailOutline size={20} />
                <span>{data?.data?.receiver?.email}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                <CiClock2 size={20} />
                <span>
                  {dayjs(data?.data?.receiver?.createdAt).format("DD/MM/YYYY")}
                </span>
              </div>
            </div>
          </div>
        </button>
        <p className="font-medium text-xl text-black mr-2">
          {data?.data?.title === "default"
            ? data?.data?.receiver?.fullname
            : data?.data?.title}
        </p>
      </div>
      <div className="flex items-center">
        {data?.data?.receiver &&
        onlineUserIds.includes(data?.data?.receiver?.id) ? (
          <>
            <div className="w-2 h-2 rounded-full bg-green-500 mr-1"></div>
            <div className="text-xs text-gray-400">online</div>
          </>
        ) : (
          <>
            <div className="w-2 h-2 rounded-full bg-gray-400 mr-1"></div>
            <div className="text-xs text-gray-400">offline</div>
          </>
        )}
      </div>
    </div>
  );
}
