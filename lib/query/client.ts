import { QueryClient } from "@tanstack/react-query";

// Shared QueryClient factory. Kept separate from provider.tsx so the
// instance can also be imported by non-component code (e.g. socket
// handlers calling queryClient.setQueryData — see ARCHITECTURE.md,
// "State ownership split").
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
      },
    },
  });
}
