import { Ionicons } from "@expo/vector-icons";
import { Text, TextInput, TouchableOpacity, View, StyleSheet, ScrollView } from "react-native";

export default function Timeline(){
  return(
    <View style={styles.container}>
      <View style={styles.newPostContainer}>
        <TextInput style={styles.newPostInput} multiline placeholder="O que está acontecendo?">
        </TextInput>
        <TouchableOpacity style={styles.postButton}>
          <Text style={styles.postButtonText}>Postar</Text>
        </TouchableOpacity>
      </View>
      <ScrollView>
        <View>
            <View>
              <View>
                <Ionicons name="person" size={20} color={"#666"}/>
              </View>
              <View>
                <Text>Maria_dev</Text>
                <Text>2h atrás</Text>
              </View>
            </View>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  newPostContainer: {
    backgroundColor: "#fff",
    padding:16,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0"
  },
  newPostInput: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    minHeight: 80,
    textAlignVertical: "top",
    fontSize: 16
  },
  postButton: {
    backgroundColor: "#2196f3",
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: "flex-end"
  },
  postButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14
  },
  postHeader: {
    flexDirection:"row",
    alignItems:"center",
    marginBottom: 12
  },
  avater: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12
  },
  postInfo: {
    flex: 1
  },
  username: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#333"
  },
  timestamp: {
    fontSize: 12,
    color: "#666",
    marginTop: 2
  }
})