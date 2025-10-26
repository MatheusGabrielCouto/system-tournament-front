"use client";

import { api } from "@/api";
import { APP_ROUTES, Roles } from "@/constants/AppRoutes";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { toast } from "react-toastify";

type PrivateRouteProps = {
  children: ReactNode;
};

export default function PrivateRoutes({ children }: PrivateRouteProps) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<{ name: string; role: Roles }>();
  const [loading, setLoading] = useState(true);

  const pathname = usePathname();
  const { push } = useRouter();

  const syncAuthFromSession = () => {
    const storedToken = sessionStorage.getItem("access_token");
    const storedUser = sessionStorage.getItem("user");

    if (storedToken && storedUser) {
      api.defaults.headers.common.Authorization = `Bearer ${storedToken}`;
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  };

  useEffect(() => {
    const initAuth = async () => {
      await Promise.resolve();
      syncAuthFromSession();
    };
    initAuth();
  }, []);

  useEffect(() => {
    // só roda quando já carregou o estado
    if (loading) return;

    // se ainda não leu o sessionStorage completamente, espera
    if (token === null && sessionStorage.getItem("access_token")) {
      console.log("aguardando sincronização de token...");
      return;
    }

    const currentRoute = `/${pathname.split("/")[1]}`;
    const publicRoutes = Object.values(APP_ROUTES.public);

    // se rota pública
    if (publicRoutes.includes(currentRoute)) {
      // se já estiver logado, manda pra dashboard
      if (token) {
        console.log("Usuário autenticado tentando acessar rota pública → redirecionando");
        push("/dashboard");
      }
      return;
    }

    // se ainda não tem token e o loading terminou
    if (!token) {
      console.warn("Sem token após sincronização — redirecionando para login.");
      return push(APP_ROUTES.public.login);
    }

    // se tem usuário e role, valida permissão
    if (user?.role) {
      const allowedRoutes = APP_ROUTES[user.role];
      console.log(allowedRoutes, 'teste', currentRoute)
      if (allowedRoutes && !allowedRoutes.includes(currentRoute)) {
        toast.warning("Você não tem permissão para acessar essa página.", {
          toastId: "not_permission_warn",
        });
        push("/dashboard");
      }
    }
  }, [loading, token, user, pathname, push]);

  useEffect(() => {
    console.log("token:", token);
    console.log("user:", user);
    console.log("loading:", loading);
  }, [token, user, loading]);

  if (loading) return null; // pode exibir spinner se quiser

  return <>{children}</>;
}