import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from "react-native";

const sampleProfileImages = [
  "https://picsum.photos/100/100?random=1",
  "https://picsum.photos/100/100?random=2",
  "https://picsum.photos/100/100?random=3",
  "https://picsum.photos/100/100?random=4",
];

const ProfileHeader = () => {
  const [name, setName] = useState("Ritika S.");
  const [bio, setBio] = useState("Loving life, coding & coffee ☕💖");
  const [editable, setEditable] = useState(false);
  const [profileImage, setProfileImage] = useState(sampleProfileImages[0]);
  const [inkPosts, setInkPosts] = useState([
    { id: "1", text: "First ink! Feeling excited 😄", date: "Sep 20, 2025" },
    { id: "2", text: "Coffee & coding ☕💻", date: "Sep 19, 2025" },
  ]);
  const [newInk, setNewInk] = useState("");
  const [showNewInkInput, setShowNewInkInput] = useState(false);

  const toggleEdit = () => setEditable(!editable);

  const addInkPost = () => {
    if (!newInk.trim()) return Alert.alert("Please type something!");
    const newPost = {
      id: (inkPosts.length + 1).toString(),
      text: newInk,
      date: new Date().toLocaleDateString(),
    };
    setInkPosts([newPost, ...inkPosts]);
    setNewInk("");
    setShowNewInkInput(false);
  };

  const changeRandomProfile = () => {
    const randomIndex = Math.floor(Math.random() * sampleProfileImages.length);
    setProfileImage(sampleProfileImages[randomIndex]);
  };

  const renderInkPost = ({ item }: { item: typeof inkPosts[0] }) => (
    <View style={styles.inkCard}>
      <Text style={styles.inkText}>{item.text}</Text>
      <Text style={styles.inkDate}>{item.date}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        {/* Top UI Row */}
        <View style={styles.topRow}>
          <TouchableOpacity style={styles.topCircleButton}>
            <Text style={styles.topButtonText}>❤️</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.topPillButton} onPress={changeRandomProfile}>
            <Text style={styles.topButtonText}>SAB</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.topCircleButton}>
            <Text style={styles.topButtonText}>=</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Block */}
        <View style={styles.profileBlock}>
          <View style={styles.profileLeft}>
            <TouchableOpacity
              onPress={editable ? changeRandomProfile : undefined}
              style={editable ? { borderWidth: 2, borderColor: "#888", borderRadius: 40, padding: 2 } : {}}
            >
              <Image source={{ uri: profileImage }} style={styles.profileImage} />
              {editable && (
                <View style={styles.cameraOverlay}>
                  <Text style={{ color: "#fff", fontWeight: "bold" }}>📷</Text>
                </View>
              )}
            </TouchableOpacity>
            <View style={styles.streakBadge}>
              <Text style={{ color: "#888", fontWeight: "bold" }}>🔥 5</Text>
            </View>
          </View>

          <View style={styles.profileCenter}>
            <TextInput
              value={name}
              onChangeText={setName}
              style={[styles.nameInput, editable && styles.editableInput]}
              editable={editable}
              placeholder="Enter your name"
              placeholderTextColor={editable ? "#888" : "transparent"}
            />
            {/* Thin line under name */}
            <View style={styles.separatorLine} />
            <TextInput
              value={bio}
              onChangeText={setBio}
              style={[styles.bioInput, editable && styles.editableInput]}
              multiline
              editable={editable}
              placeholder="Enter your bio"
              placeholderTextColor={editable ? "#888" : "transparent"}
            />
          </View>

          <View style={styles.profileRight}>
            <TouchableOpacity style={styles.editButton} onPress={toggleEdit}>
              <Text style={styles.editButtonText}>{editable ? "Save" : "Edit"}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <TouchableOpacity style={styles.statButton}>
            <Text style={styles.statText}>Followers</Text>
            <Text style={styles.statNumber}>120</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.statButton}>
            <Text style={styles.statText}>Following</Text>
            <Text style={styles.statNumber}>80</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.statButton}>
            <Text style={styles.statText}>Ink</Text>
            <Text style={styles.statNumber}>{inkPosts.length}</Text>
          </TouchableOpacity>
        </View>

        {/* First Ink Button */}
        <TouchableOpacity
          style={styles.firstInkButton}
          onPress={() => setShowNewInkInput(!showNewInkInput)}
        >
          <Text style={styles.firstInkButtonText}>Let your first ink out!</Text>
        </TouchableOpacity>

        {/* New Ink Input */}
        {showNewInkInput && (
          <View style={styles.newInkContainer}>
            <TextInput
              placeholder="Write something..."
              value={newInk}
              onChangeText={setNewInk}
              style={styles.newInkInput}
              multiline
            />
            <TouchableOpacity style={styles.postInkButton} onPress={addInkPost}>
              <Text style={{ color: "#fff", fontWeight: "bold" }}>Post</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Ink Posts Grid */}
        <FlatList
          data={inkPosts}
          renderItem={renderInkPost}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          scrollEnabled={false}
          style={{ marginBottom: 50 }}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  scrollContainer: { flex: 1, paddingHorizontal: 16, paddingTop: 40 },

  // Top Row
  topRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 16 },
  topCircleButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 4,
  },
  topPillButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: "#e0e0e0",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  topButtonText: { color: "#333", fontWeight: "bold" },

  // Profile Block
  profileBlock: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  profileLeft: { position: "relative" },
  profileImage: { width: 80, height: 80, borderRadius: 40 },
  cameraOverlay: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#333",
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
 streakBadge: {
  position: "absolute",
  top: -6, // move above profile
  right: -6, // align to top-left
  backgroundColor: "#ccc",
  borderRadius: 12,
  paddingHorizontal: 6,
  paddingVertical: 2,
},
  profileCenter: { flex: 1, alignItems: "center" },
  nameInput: { fontSize: 18, fontWeight: "bold", textAlign: "center", color: "#333", paddingVertical: 2 },
  bioInput: { fontSize: 14, color: "#666", textAlign: "center", paddingVertical: 2, marginTop: 0 },
  editableInput: {
    backgroundColor: "#e8e8e8",
    borderWidth: 1,
    borderColor: "#888",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  separatorLine: {
    height: 1,
    backgroundColor: "#ccc",
    marginVertical: 2,
    width: "60%",
    alignSelf: "center",
  },
  profileRight: {},
  editButton: { paddingVertical: 6, paddingHorizontal: 16, backgroundColor: "#e0e0e0", borderRadius: 30 },
  editButtonText: { color: "#333", fontWeight: "bold" },

  // Stats Row
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 16 },
  statButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderRadius: 30,
    marginHorizontal: 4,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  statText: { fontSize: 12, color: "#888" },
  statNumber: { fontSize: 16, fontWeight: "bold", color: "#333" },

  // First Ink Button
  firstInkButton: {
  backgroundColor: "#d0d0d0",
  paddingVertical: 16,
  paddingHorizontal: 100, // made longer
  borderRadius: 20, // oval rectangle
  alignItems: "center",
  marginBottom: 16,
  alignSelf: "center",
},
  firstInkButtonText: { color: "#333", fontWeight: "bold" },

  // New Ink Input
  newInkContainer: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    elevation: 2,
  },
  newInkInput: { flex: 1, textAlignVertical: "top", fontSize: 14, color: "#333" },
  postInkButton: { backgroundColor: "#333", paddingVertical: 10, borderRadius: 30, marginTop: 8, alignItems: "center" },

  // Ink Posts Grid
  inkCard: {
    width: "48%",
    aspectRatio: 1, // square
    backgroundColor: "#fff",
    margin: 4,
    padding: 12,
    justifyContent: "space-between",
    borderRadius: 0,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 1,
  },
  inkText: { fontSize: 14, color: "#333" },
  inkDate: { fontSize: 12, color: "#999", marginTop: 8 },
  columnWrapper: { justifyContent: "space-between" },
});

export default ProfileHeader;
