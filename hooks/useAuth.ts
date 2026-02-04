"use client";

import { useEffect, useState } from "react";
import type { User } from "@/types/user";
import { getUser, me, logout } from "@/lib/auth";
import { getToken } from "@/lib/api";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const cached = getUser();
    const token = getToken();

    if (!token) {
      setUser(cached);
      setReady(true);
      return;
    }

    me()
      .then((u) => setUser(u))
      .catch(() => {
        logout();
        setUser(null);
      })
      .finally(() => setReady(true));
  }, []);

  return { user, setUser, ready, isLoggedIn: !!user };
}
