"use client";
import { useEffect, useState } from "react";
import { BUILD_NOW, rolesAt, type Role } from "@/lib/careers";

/**
 * Departments for the current date. The first render matches the static HTML (build time); right after
 * it loads, the real date is used, so the Marketplace campaign ends on time even without a rebuild.
 */
export function useRoles(): Role[] {
  const [list, setList] = useState<Role[]>(() => rolesAt(BUILD_NOW));
  useEffect(() => {
    setList(rolesAt(Date.now()));
  }, []);
  return list;
}
