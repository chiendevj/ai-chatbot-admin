import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import React from "react";
import { privateRoutes, publicRoutes } from "../configs/routes";
import AuthLayout from "../components/layout/auth-layout";
import NotFound from "../pages/not-found";
import ProtectedRoute from "./protected-route";
import { useAuth } from "../hooks/auth/use-auth";
import MainLayout from "../components/layout/main-layout";
import UnProtectedRoute from "./un-protected-route";
export default function AppRouter() {
  const { isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <Router>
      <Routes>
        {publicRoutes.map((route, index) => {
          let Layout: React.FC<{ children: React.ReactNode }> = ({
            children,
          }) => <>{children}</>;
          if (route.layout === "auth") {
            Layout = AuthLayout;
          }
          const Element = route.element;
          return (
            <Route
              key={index}
              path={route.path}
              element={
                <UnProtectedRoute>
                  <Layout>
                    <Element />
                  </Layout>
                </UnProtectedRoute>
              }
            />
          );
        })}

        {privateRoutes.map((route, index) => {
          let Layout: React.FC<{ children: React.ReactNode }> = ({
            children,
          }) => <>{children}</>;
          if (route.layout === "auth") {
            Layout = AuthLayout;
          } else if (route.layout === "main") {
            Layout = MainLayout;
          }
          const Element = route.element;
          return (
            <Route
              key={index}
              path={route.path}
              element={
                <ProtectedRoute permissionsRequired={route.permissionsRequired}>
                  <Layout>
                    <Element />
                  </Layout>
                </ProtectedRoute>
              }
            />
          );
        })}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
