import { useRouter } from "expo-router";
import { useEffect } from "react";
import { useAuthStore } from "../src/store/authStore";

export default function Index() {
  const router = useRouter();
  const { token } = useAuthStore();

  useEffect(() => {
    if (token) {
      router.replace("/(tabs)/home");
    } else {
      router.replace("/auth/login");
    }
  }, [token, router]);

  return null;
}
