import { useQuery } from "@tanstack/react-query";
import apiFetch from "@/lib/apiFetch";

export default function useGetCurrentSalaryStatus() {
  return useQuery({
    queryKey: ["currentSalaryStatus"],

    queryFn: async () => {
      return await apiFetch("/api/salary/current-status");
    },

    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}