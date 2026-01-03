import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { api } from "../services/api";
import { useAuthStore } from "../store/authStore";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    padding: 20,
    backgroundColor: "#FF6B6B",
    alignItems: "center",
  },
  headerText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  loginContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loginText: {
    fontSize: 16,
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },
  loginButton: {
    backgroundColor: "#FF6B6B",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  content: {
    padding: 20,
  },
  uploadBox: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#FF6B6B",
    borderRadius: 10,
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  uploadIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  uploadText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
  },
  uploadSubtext: {
    fontSize: 12,
    color: "#666",
    marginTop: 5,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#FF6B6B",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: "#f0f0f0",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  secondaryButtonText: {
    color: "#333",
    fontSize: 16,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  selectedFile: {
    backgroundColor: "#f5f5f5",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  selectedFileText: {
    fontSize: 14,
    color: "#333",
  },
});

export default function Upload() {
  const router = useRouter();
  const { token } = useAuthStore();
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);

  // Check if user is logged in
  if (!token) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Upload Video</Text>
        </View>
        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>
            You need to be logged in to upload videos. Please sign in or create an account.
          </Text>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push("/auth/login")}
          >
            <Text style={styles.loginButtonText}>Go to Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const pickVideo = async () => {
    try {
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Videos,
        allowsEditing: false,
      });

      if (!res.canceled) {
        setSelectedVideo(res.assets[0]);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick video");
    }
  };

  const uploadVideo = async () => {
    if (!selectedVideo) {
      Alert.alert("Error", "Please select a video first");
      return;
    }

    if (!title.trim()) {
      Alert.alert("Error", "Please enter a video title");
      return;
    }

    setUploading(true);
    try {
      const form = new FormData();
      form.append("title", title);
      form.append("description", description);
      form.append("video", {
        uri: selectedVideo.uri,
        name: selectedVideo.filename || "video.mp4",
        type: "video/mp4",
      } as any);

      await api.post("/videos/upload", form, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      Alert.alert("Success", "Video uploaded successfully!");
      setSelectedVideo(null);
      setTitle("");
      setDescription("");
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || error.message || "Failed to upload video");
    } finally {
      setUploading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Upload Video</Text>
      </View>

      <View style={styles.content}>
        <TouchableOpacity style={styles.uploadBox} onPress={pickVideo}>
          <Text style={styles.uploadIcon}>📹</Text>
          <Text style={styles.uploadText}>
            {selectedVideo ? "Change Video" : "Select Video"}
          </Text>
          <Text style={styles.uploadSubtext}>
            Tap to choose from your library
          </Text>
        </TouchableOpacity>

        {selectedVideo && (
          <View style={styles.selectedFile}>
            <Text style={styles.selectedFileText}>
              ✓ {selectedVideo.filename || "video.mp4"}
            </Text>
            <Text style={{ fontSize: 12, color: "#666", marginTop: 5 }}>
              {selectedVideo.fileSize ? `${Math.round(selectedVideo.fileSize / (1024 * 1024))} MB` : ""}
            </Text>
          </View>
        )}

        <Text style={styles.label}>Video Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter video title"
          value={title}
          onChangeText={setTitle}
          editable={!uploading}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, { height: 100, textAlignVertical: "top" }]}
          placeholder="Enter video description"
          value={description}
          onChangeText={setDescription}
          multiline
          editable={!uploading}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={uploadVideo}
          disabled={uploading}
        >
          {uploading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Upload Video</Text>
          )}
        </TouchableOpacity>

        {selectedVideo && (
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => setSelectedVideo(null)}
            disabled={uploading}
          >
            <Text style={styles.secondaryButtonText}>Clear Selection</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}
