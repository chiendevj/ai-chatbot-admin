import Cookies from "js-cookie";

export function saveToken(token: string) {
  Cookies.set("access_token", token);
}

export function getToken() {
  return Cookies.get("access_token");
}

export function removeToken() {
  Cookies.remove("access_token");
}
