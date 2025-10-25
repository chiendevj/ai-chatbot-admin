import { useEffect, useState } from "react";
import TagPageCustom from "../components/common/tag-page";
import { useGetQuatityLatesDocuments } from "../hooks/document/use-document";
import { useAnalysisMessages } from "../hooks/message/use-message";
import { useGetUsersCountInRoles } from "../hooks/role/use-role";
import DocumentsOverviewChart from "../views/dashboard/documents-overview-chart";
import MessagesChart, {
  Period,
} from "../views/dashboard/messages-overview-chart";
import UsersOverviewChart from "../views/dashboard/users-overview-chart";
import { MessagesAnalysisType } from "../constants/enum";

const ROLE_LENGTH_TO_SHOW = 5;

export default function DashBoardPage() {
  const [time, setTime] = useState(MessagesAnalysisType.D_MONDAY);
  const [period, setPeriod] = useState(Period.DAILY);
  const { data: usersCountList } = useGetUsersCountInRoles(ROLE_LENGTH_TO_SHOW);
  const { data: latestDocsQuantity } = useGetQuatityLatesDocuments();
  const { data: analysisMessages } = useAnalysisMessages(time);

  const handleChangeTime = (scope: number) => {
    const filterTimes = Object.keys(MessagesAnalysisType);
    let time: keyof typeof MessagesAnalysisType;
    switch (period) {
      case Period.DAILY:
        time = filterTimes.filter((key) => key.split("_")[0] === "D")[
          scope
        ] as unknown as keyof typeof MessagesAnalysisType;
        break;
      case Period.MONTHLY:
        time = filterTimes.filter((key) => key.split("_")[0] === "M")[
          scope
        ] as unknown as keyof typeof MessagesAnalysisType;
        break;
    }
    setTime(MessagesAnalysisType[time]);
  };
  useEffect(() => {
    document.title = "Home - TCOM";
  }, []);

  return (
    <div className="flex flex-col h-screen gap-6">
      <TagPageCustom title="Home" />

      <div className="flex flex-row gap-6">
        <div className="w-[400px]">
          <UsersOverviewChart data={usersCountList ?? []} />
        </div>

        <div className="flex-1">
          <DocumentsOverviewChart data={latestDocsQuantity ?? []} />
        </div>
      </div>

      <div className="pb-6">
        <MessagesChart
          data={analysisMessages ?? []}
          time={time}
          period={period}
          onPeriodChange={setPeriod}
          onChange={handleChangeTime}
        />
      </div>
    </div>
  );
}
