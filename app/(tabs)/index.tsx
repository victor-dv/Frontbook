import { Ionicons } from "@expo/vector-icons";
import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function Timeline() {
  return (
    <View style={styles.container}>
      <View style={styles.newPostContainer}>
        <TextInput
          style={styles.newPostInput}
          multiline
          placeholder="O que está acontecendo?"
        ></TextInput>
        <TouchableOpacity style={styles.postButton}>
          <Text style={styles.postButtonText}>Postar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView>
        <View style={styles.postContainer}>
          <View style={styles.postHeader}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={20} color={"#6666"} />
            </View>

            <View style={styles.postInfo}>
              <Text style={styles.username}>Fera123</Text>
              <Text style={styles.timestamp}>2 anos atrás</Text>
            </View>
          </View>
          <Text style={styles.postContainer}>
            Acabei de criar minha primeira linguagem de programação!
          </Text>

          <View style={styles.postAction}>
            <TouchableOpacity>
              <Ionicons name="heart-outline"></Ionicons>
              <Text>20</Text>
            </TouchableOpacity>

            <TouchableOpacity>
              <Ionicons name="chatbubble-outline"></Ionicons>
              <Text>9</Text>
            </TouchableOpacity>

            <TouchableOpacity>
              <Ionicons name="share-outline"></Ionicons>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  newPostContainer: {
    backgroundColor: "white",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  newPostInput: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    minWidth: 80,
    textAlignVertical: "top",
    fontSize: 16,
  },
  postButton: {
    backgroundColor: "#2196f3",
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: "flex-end",
  },
  postButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  postInfo: {
    flex: 1,
  },
  username: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#333",
  },
  timestamp: {
    fontSize: 12,
    color: "#66666",
    marginTop: 2,
  },
  postContainer: {
    backgroundColor: "#fff",
    marginBottom: 8,
    padding: 16,
  },
  postContent: {
    fontSize: 16,
    lineHeight: 22,
    color: "#333",
    marginBottom: 12,
    marginTop: 12,
  },
  postAction: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    paddingTop: 12,
  },
  actiobButton: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 24,
  },
  actionText: {
    color: "#666",
    fontSize: 14,
    marginLeft: 4
  }
});
