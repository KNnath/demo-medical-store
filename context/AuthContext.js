"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from "react";

const AuthContext = createContext(null);
const AUTH_STORAGE_KEY = "verve_apothecary_auth_v1";
const emptySubscribe = () => () => {};

const DEFAULT_ADMIN_ACCOUNT = {
  id: "admin-01",
  role: "admin",
  name: "Dr. Aarav Deshmukh",
  email: "admin@verveapothecary.in",
  phone: "+91 80 4128 9400",
  designation: "Clinic Owner & Chief Administrator",
  licenseNo: "KA-BNG-2025-44190",
  department: "Dispensary & Formulary Oversight",
  bio: "Authorized administrator for Verve Apothecary inventory, stock control, and clinical staff licensing.",
};

const DEFAULT_USER_ACCOUNT = {
  id: "user-01",
  role: "user",
  name: "Ananya Sharma",
  email: "patient@verveapothecary.in",
  phone: "+91 98450 11223",
  address: "18 Indiranagar 12th Main, Bengaluru 560038",
  bloodGroup: "O+",
  allergies: "None reported",
};

const INITIAL_CREDENTIALS = {
  adminPassword: "Admin@123",
  users: [
    {
      ...DEFAULT_USER_ACCOUNT,
      password: "User@123",
    },
  ],
};

function readStoredAuth() {
  const fallback = {
    currentUser: null,
    adminProfile: DEFAULT_ADMIN_ACCOUNT,
    adminPassword: INITIAL_CREDENTIALS.adminPassword,
    registeredUsers: INITIAL_CREDENTIALS.users,
  };
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      currentUser: parsed.currentUser || null,
      adminProfile: parsed.adminProfile
        ? { ...DEFAULT_ADMIN_ACCOUNT, ...parsed.adminProfile }
        : DEFAULT_ADMIN_ACCOUNT,
      adminPassword: parsed.adminPassword || INITIAL_CREDENTIALS.adminPassword,
      registeredUsers:
        Array.isArray(parsed.registeredUsers) && parsed.registeredUsers.length > 0
          ? parsed.registeredUsers
          : INITIAL_CREDENTIALS.users,
    };
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }) {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [auth, setAuth] = useState(readStoredAuth);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
    } catch {
      // Ignore storage errors
    }
  }, [auth, hydrated]);

  const loginAsAdmin = useCallback(
    (email, password) => {
      const normalizedEmail = email.trim().toLowerCase();
      if (
        normalizedEmail === auth.adminProfile.email.toLowerCase() &&
        password === auth.adminPassword
      ) {
        const sessionUser = { ...auth.adminProfile, role: "admin" };
        setAuth((prev) => ({ ...prev, currentUser: sessionUser }));
        return { ok: true, user: sessionUser };
      }
      return {
        ok: false,
        error: "Invalid admin email or password.",
      };
    },
    [auth.adminProfile, auth.adminPassword]
  );

  const loginAsUser = useCallback(
    (email, password) => {
      const normalizedEmail = email.trim().toLowerCase();
      const found = auth.registeredUsers.find(
        (u) =>
          u.email.toLowerCase() === normalizedEmail && u.password === password
      );
      if (!found) {
        return {
          ok: false,
          error: "Invalid email or password.",
        };
      }
      const { password: _pwd, ...safeUser } = found;
      void _pwd;
      const sessionUser = { ...safeUser, role: "user" };
      setAuth((prev) => ({ ...prev, currentUser: sessionUser }));
      return { ok: true, user: sessionUser };
    },
    [auth.registeredUsers]
  );

  const registerUser = useCallback(
    ({ name, email, password, phone, address }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const exists = auth.registeredUsers.some(
        (u) => u.email.toLowerCase() === normalizedEmail
      );
      if (exists || normalizedEmail === auth.adminProfile.email.toLowerCase()) {
        return {
          ok: false,
          error: "An account with this email already exists.",
        };
      }
      const newUserRecord = {
        id: `user-${Date.now()}`,
        role: "user",
        name: name.trim(),
        email: normalizedEmail,
        password,
        phone: phone?.trim() || "",
        address: address?.trim() || "",
        bloodGroup: "Not specified",
        allergies: "None reported",
      };
      const { password: _pwd, ...safeUser } = newUserRecord;
      void _pwd;
      setAuth((prev) => ({
        ...prev,
        registeredUsers: [...prev.registeredUsers, newUserRecord],
        currentUser: safeUser,
      }));
      return { ok: true, user: safeUser };
    },
    [auth.registeredUsers, auth.adminProfile.email]
  );

  const updateCurrentProfile = useCallback((updates) => {
    setAuth((prev) => {
      if (!prev.currentUser) return prev;
      if (prev.currentUser.role === "admin") {
        const nextAdmin = { ...prev.adminProfile, ...updates, role: "admin" };
        return {
          ...prev,
          adminProfile: nextAdmin,
          currentUser: nextAdmin,
        };
      }
      const nextUsers = prev.registeredUsers.map((u) =>
        u.id === prev.currentUser.id ? { ...u, ...updates, role: "user" } : u
      );
      const nextCurrent = { ...prev.currentUser, ...updates, role: "user" };
      return {
        ...prev,
        registeredUsers: nextUsers,
        currentUser: nextCurrent,
      };
    });
  }, []);

  const logout = useCallback(() => {
    setAuth((prev) => ({ ...prev, currentUser: null }));
  }, []);

  const activeUser = hydrated ? auth.currentUser : null;

  return (
    <AuthContext.Provider
      value={{
        hydrated,
        currentUser: activeUser,
        isLoggedIn: Boolean(activeUser),
        isAdmin: activeUser?.role === "admin",
        isUser: activeUser?.role === "user",
        loginAsAdmin,
        loginAsUser,
        registerUser,
        updateCurrentProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
