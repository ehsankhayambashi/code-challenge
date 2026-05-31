import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "../types";

const BASE_URL = "/api";

export const useItems = (skip: number, take: number) => {
  return useQuery<ApiResponse>({
    queryKey: ["items", skip, take],
    queryFn: async () => {
      const response = await fetch(
        `${BASE_URL}/items?skip=${skip}&take=${take}`,
      );
      if (!response.ok) {
        throw new Error("خطا در دریافت اطلاعات از سرور.");
      }
      return response.json();
    },
  });
};
