import { Permission } from "../constants/enum";
import URLS from "../constants/urls";
import DocumentDetailPage from "../pages/document-detail-page";
import DocumentPage from "../pages/document-page";
import Forbidden from "../pages/forbidden";
import LoginPage from "../pages/login-page";
import RolesPage from "../pages/role-page";
import UsersPage from "../pages/user-page";
import SettingPage from "../pages/setting-page";
import DashBoardPage from "../pages/dashboard-page";
import MessagePage from "../pages/message-page";

export const publicRoutes = [
  {
    path: "/login",
    element: LoginPage,
    layout: "auth",
  },
];

export const privateRoutes = [
  {
    path: URLS.HOME,
    element: DashBoardPage,
    layout: "main",
    permissionsRequired: [],
  },

  {
    path: URLS.DOCUMENTS,
    element: DocumentPage,
    layout: "main",
    permissionsRequired: [
      Permission.Document_Get,
      Permission.Document_Create,
      Permission.Document_Update,
      Permission.Document_Delete,
    ],
    children: {
      path: URLS.FORBIDDEN,
      element: Forbidden,
      layout: "main",
      permissionsRequired: [],
    },
  },
  {
    path: URLS.DOCUMENT_DETAIL(":id"),
    element: DocumentDetailPage,
    layout: "main",
    permissionsRequired: [Permission.Document_Get],
    children: {
      path: URLS.FORBIDDEN,
      element: Forbidden,
      layout: "main",
      permissionsRequired: [],
    },
  },
  {
    path: URLS.USERS,
    element: UsersPage,
    layout: "main",
    permissionsRequired: [
      Permission.User_Get,
      Permission.User_Create,
      Permission.User_Update,
      Permission.User_Delete,
    ],
    children: {
      path: URLS.FORBIDDEN,
      element: Forbidden,
      layout: "main",
      permissionsRequired: [],
    },
  },
  {
    path: URLS.ROLES,
    element: RolesPage,
    layout: "main",
    permissionsRequired: [
      Permission.Role_Get,
      Permission.Role_Create,
      Permission.Role_Update,
      Permission.Role_Delete,
    ],
    children: {
      path: URLS.FORBIDDEN,
      element: Forbidden,
      layout: "main",
      permissionsRequired: [],
    },
  },
  {
    path: URLS.SETTINGS,
    element: SettingPage,
    layout: "main",
    permissionsRequired: [Permission.Setting_Get, Permission.Setting_Update],
    children: {
      path: URLS.FORBIDDEN,
      element: Forbidden,
      layout: "main",
      permissionsRequired: [],
    },
  },
  {
    path: URLS.MESSAGES,
    element: MessagePage,
    layout: "main",
    permissionsRequired: [Permission.Message_Get],
    children: {
      path: URLS.FORBIDDEN,
      element: Forbidden,
      layout: "main",
      permissionsRequired: [],
    },
  },
  {
    path: URLS.MESSAGE_DETAIL(":id"),
    element: MessagePage,
    layout: "main",
    permissionsRequired: [Permission.Message_Get],
    children: {
      path: URLS.FORBIDDEN,
      element: Forbidden,
      layout: "main",
      permissionsRequired: [],
    },
  },
];
