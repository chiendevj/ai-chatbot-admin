import { useLocation, useSearchParams } from "react-router-dom";
import URLS from "../../constants/urls";

export function usePagination(defaultSize: number, searchKey = "q") {
  const [searchParams, setSearchParams] = useSearchParams();
  const { pathname } = useLocation();
  const keyword = searchParams.get(searchKey) || "";
  const page = Number(searchParams.get("page")) || 1;
  const size = Number(searchParams.get("size")) || defaultSize;
  const statusParam = searchParams.get("status") || "";
  const roleParam = searchParams.get("role") || "";
  const roleArray =
    roleParam === "" ? [] : roleParam.split(",").map((r) => r.trim());
  const statusArray =
    statusParam === "" ? [] : statusParam.split(",").map((s) => s.trim());
  const handlePageChange = (
    newPage: number,
    newSize: number,
    value: string,
    status: string[] = ["1"],
    role: string[] = ["USER"],
  ) => {
    const params: Record<string, string> = {
      page: String(newPage),
      size: String(newSize),
      [searchKey]: value,
    };
    if (pathname.startsWith(URLS.USERS)) {
      params.status = status.join(",");
      params.role = role.join(",");
    }
    setSearchParams(params);
  };

  return {
    page,
    size,
    searchKey,
    keyword,
    ...(pathname.startsWith(URLS.USERS) && {
      status: statusArray,
      role: roleArray,
    }),
    handlePageChange,
  };
}
