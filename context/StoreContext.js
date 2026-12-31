"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from "react";
import { products as defaultProducts } from "@/data/products";
import {
  defaultClinicOwner,
  defaultClinicMembers,
  defaultWhatsappConfig,
} from "@/data/clinic";

const StoreContext = createContext(null);

const STORAGE_KEY = "verve_apothecary_store_v1";
const emptySubscribe = () => () => {};

function getDefaultState() {
  return {
    products: defaultProducts,
    owner: defaultClinicOwner,
    members: defaultClinicMembers,
    whatsapp: defaultWhatsappConfig,
  };
}

function readStoredState() {
  const defaults = getDefaultState();
  if (typeof window === "undefined") return defaults;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    const hasValidProducts =
      Array.isArray(parsed.products) &&
      parsed.products.length > 0 &&
      parsed.products.every((p) => Boolean(p && p.id && p.name && p.slug));
    return {
      products: hasValidProducts
        ? parsed.products.map((p) => ({
            ...p,
            stock: typeof p.stock === "number" ? p.stock : p.inStock ? 15 : 0,
          }))
        : defaults.products,
      owner: parsed.owner
        ? { ...defaults.owner, ...parsed.owner }
        : defaults.owner,
      members: Array.isArray(parsed.members)
        ? parsed.members
        : defaults.members,
      whatsapp: parsed.whatsapp
        ? { ...defaults.whatsapp, ...parsed.whatsapp }
        : defaults.whatsapp,
    };
  } catch {
    return defaults;
  }
}

export function StoreProvider({ children }) {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [store, setStore] = useState(readStoredState);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore localStorage quota errors
    }
  }, [store, hydrated]);

  const addProduct = useCallback((productData) => {
    setStore((prev) => {
      const stockNum = Math.max(0, Number(productData.stock) || 0);
      const newProduct = {
        ...productData,
        id: productData.id || `va-custom-${Date.now()}`,
        stock: stockNum,
        inStock: stockNum > 0,
        rating: Number(productData.rating) || 4.8,
        reviewCount: Number(productData.reviewCount) || 1,
        gallery:
          Array.isArray(productData.gallery) && productData.gallery.length > 0
            ? productData.gallery
            : [productData.image || "/images/prod-vitamin-d3.jpg"],
        ingredients: Array.isArray(productData.ingredients)
          ? productData.ingredients
          : [],
        highlights: Array.isArray(productData.highlights)
          ? productData.highlights
          : [],
      };
      return {
        ...prev,
        products: [newProduct, ...prev.products],
      };
    });
  }, []);

  const updateProduct = useCallback((id, updates) => {
    setStore((prev) => ({
      ...prev,
      products: prev.products.map((p) => {
        if (p.id !== id) return p;
        const nextStock =
          updates.stock !== undefined
            ? Math.max(0, Number(updates.stock) || 0)
            : p.stock;
        return {
          ...p,
          ...updates,
          stock: nextStock,
          inStock: nextStock > 0,
        };
      }),
    }));
  }, []);

  const deleteProduct = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
  }, []);

  const updateOwner = useCallback((updates) => {
    setStore((prev) => ({
      ...prev,
      owner: { ...prev.owner, ...updates },
    }));
  }, []);

  const addMember = useCallback((memberData) => {
    setStore((prev) => ({
      ...prev,
      members: [
        ...prev.members,
        {
          ...memberData,
          id: memberData.id || `mem-${Date.now()}`,
        },
      ],
    }));
  }, []);

  const updateMember = useCallback((id, updates) => {
    setStore((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    }));
  }, []);

  const removeMember = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      members: prev.members.filter((m) => m.id !== id),
    }));
  }, []);

  const updateWhatsapp = useCallback((updates) => {
    setStore((prev) => ({
      ...prev,
      whatsapp: { ...prev.whatsapp, ...updates },
    }));
  }, []);

  const resetStoreToDefaults = useCallback(() => {
    const defaults = getDefaultState();
    setStore(defaults);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const getProductBySlug = useCallback(
    (slug) => store.products.find((p) => p.slug === slug),
    [store.products]
  );

  const getRelatedProducts = useCallback(
    (product, limit = 4) => {
      const sameCategory = store.products.filter(
        (p) => p.categorySlug === product.categorySlug && p.id !== product.id
      );
      const others = store.products.filter(
        (p) => p.categorySlug !== product.categorySlug && p.id !== product.id
      );
      return [...sameCategory, ...others].slice(0, limit);
    },
    [store.products]
  );

  return (
    <StoreContext.Provider
      value={{
        hydrated,
        products: hydrated ? store.products : defaultProducts,
        owner: hydrated ? store.owner : defaultClinicOwner,
        members: hydrated ? store.members : defaultClinicMembers,
        whatsapp: hydrated ? store.whatsapp : defaultWhatsappConfig,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOwner,
        addMember,
        updateMember,
        removeMember,
        updateWhatsapp,
        resetStoreToDefaults,
        getProductBySlug,
        getRelatedProducts,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
