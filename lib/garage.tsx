"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

// Hydration must win the race against any descendant's mount-time effect
// (e.g. a VDP page calling addRecentlyViewed on mount) — React fires ALL
// layout effects in a commit before ANY passive effects, regardless of tree
// depth, so reading localStorage in a layout effect here guarantees it
// always runs before a child's plain useEffect can call a context action
// and have that update clobbered by this hydration read. useLayoutEffect
// never actually fires during SSR, but referencing it directly still logs a
// harmless "does nothing on the server" warning during the server render —
// fall back to useEffect there to keep the server render warning-free.
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface SavedSearch {
  id: string;
  name: string;
  query: string;
  createdAt: string;
}

export interface GarageProfile {
  name: string;
  zip: string;
  preferredContact: "Text" | "Email" | "Phone";
  interests: string[];
}

interface GarageState {
  savedVehicleIds: string[];
  recentlyViewed: string[];
  savedSearches: SavedSearch[];
  profile: GarageProfile | null;
}

const EMPTY_STATE: GarageState = {
  savedVehicleIds: [],
  recentlyViewed: [],
  savedSearches: [],
  profile: null,
};

const STORAGE_KEY = "thunder:garage:v1";

interface GarageContextValue extends GarageState {
  hydrated: boolean;
  toggleSaved: (vehicleId: string) => void;
  isSaved: (vehicleId: string) => boolean;
  addRecentlyViewed: (vehicleId: string) => void;
  saveSearch: (name: string, query: string) => void;
  removeSearch: (id: string) => void;
  setProfile: (profile: GarageProfile) => void;
  clearProfile: () => void;
}

const GarageContext = createContext<GarageContextValue | null>(null);

export function GarageProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GarageState>(EMPTY_STATE);
  const [hydrated, setHydrated] = useState(false);

  useIsomorphicLayoutEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setState({ ...EMPTY_STATE, ...JSON.parse(raw) });
      }
    } catch {
      // corrupt or unavailable storage: fall back to defaults
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage unavailable (private browsing, quota) — fail silently
    }
  }, [state, hydrated]);

  const toggleSaved = useCallback((vehicleId: string) => {
    setState((prev) => {
      const has = prev.savedVehicleIds.includes(vehicleId);
      return {
        ...prev,
        savedVehicleIds: has
          ? prev.savedVehicleIds.filter((id) => id !== vehicleId)
          : [vehicleId, ...prev.savedVehicleIds],
      };
    });
  }, []);

  const isSaved = useCallback(
    (vehicleId: string) => state.savedVehicleIds.includes(vehicleId),
    [state.savedVehicleIds],
  );

  const addRecentlyViewed = useCallback((vehicleId: string) => {
    setState((prev) => ({
      ...prev,
      recentlyViewed: [vehicleId, ...prev.recentlyViewed.filter((id) => id !== vehicleId)].slice(
        0,
        8,
      ),
    }));
  }, []);

  const saveSearch = useCallback((name: string, query: string) => {
    setState((prev) => ({
      ...prev,
      savedSearches: [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name,
          query,
          createdAt: new Date().toISOString(),
        },
        ...prev.savedSearches,
      ],
    }));
  }, []);

  const removeSearch = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      savedSearches: prev.savedSearches.filter((s) => s.id !== id),
    }));
  }, []);

  const setProfile = useCallback((profile: GarageProfile) => {
    setState((prev) => ({ ...prev, profile }));
  }, []);

  const clearProfile = useCallback(() => {
    setState((prev) => ({ ...prev, profile: null }));
  }, []);

  const value = useMemo<GarageContextValue>(
    () => ({
      ...state,
      hydrated,
      toggleSaved,
      isSaved,
      addRecentlyViewed,
      saveSearch,
      removeSearch,
      setProfile,
      clearProfile,
    }),
    [
      state,
      hydrated,
      toggleSaved,
      isSaved,
      addRecentlyViewed,
      saveSearch,
      removeSearch,
      setProfile,
      clearProfile,
    ],
  );

  return <GarageContext.Provider value={value}>{children}</GarageContext.Provider>;
}

export function useGarage() {
  const ctx = useContext(GarageContext);
  if (!ctx) throw new Error("useGarage must be used within GarageProvider");
  return ctx;
}
