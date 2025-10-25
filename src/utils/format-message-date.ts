import dayjs from "dayjs";
import isToday from "dayjs/plugin/isToday";

dayjs.extend(isToday);

function formatMessageDate(createdAt: string | Date) {
  const d = dayjs(createdAt);
  if (d.isToday()) {
    return d.format("HH:mm");
  }
  return d.format("DD/MM/YYYY HH:mm");
}

export { formatMessageDate };
