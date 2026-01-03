import { View, Text } from "react-native";

export default function OverlayIcons({ likes, comments }) {
  return (
    <View style={{ position: "absolute", right: 10, bottom: 100 }}>
      <Text>❤️ {likes}</Text>
      <Text>💬 {comments}</Text>
    </View>
  );
}
