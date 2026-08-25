import axios from "axios";
import { env } from "@/config/env";

// The single axios instance for the app. Per ARCHITECTURE.md, only
// services/* may import this directly — components and hooks must
// go through a service, never call axios themselves.
export const apiClient = axios.create({
  baseURL: env.NEXT_PUBLIC_API_BASE_URL,
});
