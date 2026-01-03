import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { api } from "../../src/services/api";
import { useAuthStore } from "../../src/store/authStore";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    padding: 30,
    backgroundColor: "#FF6B6B",
    alignItems: "center",
    paddingTop: 60,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "#fff",
    fontSize: 14,
    marginTop: 5,
    opacity: 0.9,
  },
  content: {
    padding: 20,
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: "#f9f9f9",
  },
  button: {
    backgroundColor: "#FF6B6B",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 30,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  loginLink: {
    marginTop: 20,
    alignItems: "center",
  },
  loginText: {
    color: "#666",
    fontSize: 14,
  },
  loginButton: {
    color: "#FF6B6B",
    fontWeight: "600",
  },
  passwordHint: {
    fontSize: 12,
    color: "#999",
    marginTop: 5,
  },
});

export default function Signup() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { setToken, setUser } = useAuthStore();

  const validateForm = () => {
    if (!firstName.trim()) {
      Alert.alert("Error", "First name is required");
      return false;
    }
    if (!lastName.trim()) {
      Alert.alert("Error", "Last name is required");
      return false;
    }
    if (!email.trim()) {
      Alert.alert("Error", "Email is required");
      return false;
    }
    if (!email.includes("@")) {
      Alert.alert("Error", "Please enter a valid email");
      return false;
    }
    if (!username.trim()) {
      Alert.alert("Error", "Username is required");
      return false;
    }
    if (username.length < 3) {
      Alert.alert("Error", "Username must be at least 3 characters");
      return false;
    }
    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return false;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return false;
    }
    return true;
  };

  const handleSignup = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const res = await api.post("/auth/signup", {
        firstName,
        lastName,
        email,
        username,
        password,
      });

      setToken(res.data.token);
      setUser({
        id: res.data.user.id,
        firstName: res.data.user.firstName,
        lastName: res.data.user.lastName,
        email: res.data.user.email,
        username: res.data.user.username,
      });

      // Token is set, index.tsx will handle redirect automatically
      router.replace("/(tabs)/home");
    } catch (error: any) {
      console.error("Signup error:", error);
      console.error("Error response:", error.response?.data);
      const errorMessage = error.response?.data?.message || error.message || "An error occurred";
      Alert.alert("Signup Failed", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Create Account</Text>
        <Text style={styles.headerSubtitle}>Join KulaVako today</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>First Name</Text>
        <TextInput
          style={[styles.input, { pointerEvents: loading ? "none" : "auto" }]}
          placeholder="Enter your first name"
          value={firstName}
          onChangeText={setFirstName}
          editable={!loading}
        />

        <Text style={styles.label}>Last Name</Text>
        <TextInput
          style={[styles.input, { pointerEvents: loading ? "none" : "auto" }]}
          placeholder="Enter your last name"
          value={lastName}
          onChangeText={setLastName}
          editable={!loading}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={[styles.input, { pointerEvents: loading ? "none" : "auto" }]}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          editable={!loading}
        />

        <Text style={styles.label}>Username</Text>
        <TextInput
          style={[styles.input, { pointerEvents: loading ? "none" : "auto" }]}
          placeholder="Choose a username"
          value={username}
          onChangeText={setUsername}
          editable={!loading}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={[styles.input, { pointerEvents: loading ? "none" : "auto" }]}
          placeholder="Enter a password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          editable={!loading}
        />
        <Text style={styles.passwordHint}>At least 6 characters</Text>

        <Text style={styles.label}>Confirm Password</Text>
        <TextInput
          style={[styles.input, { pointerEvents: loading ? "none" : "auto" }]}
          placeholder="Confirm your password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          editable={!loading}
        />

        <TouchableOpacity style={styles.button} onPress={handleSignup} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Sign Up</Text>
          )}
        </TouchableOpacity>

        <View style={styles.loginLink}>
          <Text style={styles.loginText}>
            Already have an account?{" "}
            <Text
              style={styles.loginButton}
              onPress={() => router.push("/auth/login")}
            >
              Login here
            </Text>
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
