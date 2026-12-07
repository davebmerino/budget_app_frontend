import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/apiFetch";

export default function useGetCurrentSalaryStatus() {
  return useQuery({
    queryKey: ["currentSalaryStatus"],

    queryFn: async () => {
      const response = await apiFetch("/api/current-status");

      if (!response.ok) {
        throw new Error("Unable to fetch salary status");
      }

      const result = await response.json();

      console.log("Salary API JSON:", result);

      return result;
    },

    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}
