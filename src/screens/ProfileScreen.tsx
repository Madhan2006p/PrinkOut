import React, { useState, useRef } from "react";
import {
  View,
  TextInput,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  Modal,
  NativeSyntheticEvent,
  TextInputSelectionChangeEventData,
} from "react-native";

// Consistent date formatter: "MMM dd, yyyy"
function formatDate(date: Date) {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

const sampleProfileImages = [
  "https://picsum.photos/100/100?random=1",
  "https://picsum.photos/100/100?random=2",
  "https://picsum.photos/100/100?random=3",
  "https://picsum.photos/100/100?random=4",
];

const textSizes = [
  { label: "Small", value: 14 },
  { label: "Medium", value: 18 },
  { label: "Large", value: 24 },
];

// Helper to split text into bold/non-bold parts based on **...**
function getRichTextParts(text: string) {
  const regex = /\*\*(.*?)\*\*/g;
  let lastIndex = 0;
  let match;
  const parts: { text: string; bold: boolean }[] = [];
  while ((match = regex.exec(text))) {
    if (lastIndex < match.index) {
      parts.push({ text: text.slice(lastIndex, match.index), bold: false });
    }
    parts.push({ text: match[1], bold: true });
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex), bold: false });
  }
  return parts;
}

const InkOutModal = ({ visible, onClose, onPost }) => {
  const [text, setText] = useState("");
  const [fontSize, setFontSize] = useState(18);
  const [brightness, setBrightness] = useState(1); // 0=black, 1=white
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [textSizeIndex, setTextSizeIndex] = useState(1);
  const [selection, setSelection] = useState({ start: 0, end: 0 });
  const inputRef = useRef<TextInput>(null);

  // Dynamic background and text color based on brightness
  const bgColor = isDarkMode
    ? "#111"
    : `rgb(${255 * brightness},${255 * brightness},${255 * brightness})`;
  const txtColor = isDarkMode
    ? "#fff"
    : `rgb(${255 * (1 - brightness)},${255 * (1 - brightness)},${255 * (1 - brightness)})`;

  // Whenever brightness > 0, automatically turn off dark mode
  React.useEffect(() => {
    if (brightness > 0 && isDarkMode) {
      setIsDarkMode(false);
    }
  }, [brightness, isDarkMode]);

  const handleTextSizeSwitch = () => {
    const newIndex = (textSizeIndex + 1) % textSizes.length;
    setTextSizeIndex(newIndex);
    setFontSize(textSizes[newIndex].value);
  };

  const handleSetDark = () => {
    setIsDarkMode(true);
    setBrightness(0);
  };
  const handleSetLight = () => {
    setIsDarkMode(false);
    setBrightness(1);
  };

  // POST action: save with markup!
  const handlePost = () => {
    if (text.trim() === "") return;
    onPost(text, fontSize, isDarkMode, brightness); // Save WITH **bold** markup
    setText("");
    setIsDarkMode(false);
    setBrightness(1);
    setTextSizeIndex(1);
    setFontSize(textSizes[1].value);
    onClose();
  };

  // Bold selected text (for preview/feed)
  const boldSelectedText = () => {
    if (selection.start === selection.end) return;
    const before = text.slice(0, selection.start);
    const selected = text.slice(selection.start, selection.end);
    const after = text.slice(selection.end);
    setText(before + "**" + selected + "**" + after);
    setSelection({
      start: selection.start,
      end: selection.end + 4,
    });
  };

  // Render rich text preview (with bold)
  const renderPreview = () => {
    const parts = getRichTextParts(text);
    return (
      <Text
        style={{
          fontSize,
          color: txtColor,
          marginTop: 12,
          backgroundColor: bgColor,
          minHeight: 40,
          borderRadius: 8,
          padding: 7,
        }}
      >
        {parts.map((part, i) =>
          part.bold ? (
            <Text key={i} style={{ fontWeight: "bold" }}>
              {part.text}
            </Text>
          ) : (
            <Text key={i}>{part.text}</Text>
          )
        )}
      </Text>
    );
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={modalStyles.overlay}>
        <View style={modalStyles.container}>
          {/* Header */}
          <View style={modalStyles.header}>
            <TouchableOpacity onPress={onClose}>
              <Text style={modalStyles.headerIcon}>{"<"}</Text>
            </TouchableOpacity>
            <Text style={modalStyles.headerTitle}>Ink Out</Text>
            <Text style={modalStyles.headerIcon}>“</Text>
          </View>

          {/* Ink Input Square Box */}
          <View
            style={[
              modalStyles.inkInputBox,
              {
                backgroundColor: bgColor,
                borderColor: "#eee",
              },
            ]}
          >
            <TextInput
              ref={inputRef}
              value={text}
              onChangeText={setText}
              style={[
                modalStyles.inkInput,
                {
                  color: txtColor,
                  fontSize,
                },
              ]}
              multiline
              placeholder="Write your ink here..."
              placeholderTextColor={isDarkMode ? "#bbb" : "#888"}
              selection={selection}
              onSelectionChange={(
                e: NativeSyntheticEvent<TextInputSelectionChangeEventData>
              ) => setSelection(e.nativeEvent.selection)}
            />
          </View>

          {/* Rich Preview (visible bold) */}
          {renderPreview()}

          {/* Font Size Control */}
          <View style={modalStyles.row}>
            <Text style={modalStyles.labelA}>A</Text>
            <View style={modalStyles.sliderOuter}>
              <View style={modalStyles.sliderTrack}>
                <TouchableOpacity onPress={() => setFontSize(Math.max(12, fontSize - 1))}>
                  <Text style={modalStyles.sliderBtnText}>-</Text>
                </TouchableOpacity>
                <View style={modalStyles.sliderFill} />
                <TouchableOpacity onPress={() => setFontSize(Math.min(32, fontSize + 1))}>
                  <Text style={modalStyles.sliderBtnText}>+</Text>
                </TouchableOpacity>
              </View>
              <Text style={modalStyles.sliderValue}>{fontSize}px</Text>
            </View>
          </View>

          {/* Brightness Control */}
          <View style={modalStyles.row}>
            <Text style={modalStyles.labelA}>☀️</Text>
            <View style={modalStyles.sliderOuter}>
              <View style={modalStyles.sliderTrack}>
                <TouchableOpacity
                  onPress={() => setBrightness(prev => Math.max(0, Number((prev - 0.1).toFixed(2))))}
                >
                  <Text style={modalStyles.sliderBtnText}>-</Text>
                </TouchableOpacity>
                <View style={modalStyles.sliderFill} />
                <TouchableOpacity
                  onPress={() =>
                    setBrightness(prev => {
                      const next = Math.min(1, Number((prev + 0.1).toFixed(2)));
                      if (isDarkMode && next > 0) setIsDarkMode(false);
                      return next;
                    })
                  }
                >
                  <Text style={modalStyles.sliderBtnText}>+</Text>
                </TouchableOpacity>
              </View>
              <Text style={modalStyles.sliderValue}>{Math.round(brightness * 100)}%</Text>
            </View>
          </View>

          {/* Formatting and Theme Controls */}
          <View style={modalStyles.row}>
            {/* Bold (A underlined) */}
            <TouchableOpacity
              onPress={boldSelectedText}
              style={modalStyles.boldBtn}
            >
              <Text style={[modalStyles.boldText, { textDecorationLine: "underline" }]}>A</Text>
            </TouchableOpacity>
            {/* Black Button (dark page) */}
            <TouchableOpacity
              style={[modalStyles.themeBtn, { backgroundColor: "#000", marginHorizontal: 7 }]}
              onPress={handleSetDark}
            >
              <Text style={{ color: "#fff" }}>{" "}</Text>
            </TouchableOpacity>
            {/* White Button (light page) */}
            <TouchableOpacity
              style={[
                modalStyles.themeBtn,
                { backgroundColor: "#fff", borderWidth: 1, borderColor: "#ccc", marginRight: 7 },
              ]}
              onPress={handleSetLight}
            >
              <Text style={{ color: "#000" }}>{" "}</Text>
            </TouchableOpacity>
            {/* Text Size Switcher */}
            <TouchableOpacity style={modalStyles.sizeBtn} onPress={handleTextSizeSwitch}>
              <Text style={modalStyles.sizeBtnText}>
                {textSizes[textSizeIndex].label}
              </Text>
            </TouchableOpacity>
          </View>

          {/* POST BUTTON */}
          <TouchableOpacity
            style={{
              backgroundColor: "#222",
              padding: 14,
              borderRadius: 18,
              alignItems: "center",
              marginTop: 36,
            }}
            onPress={handlePost}
          >
            <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 16 }}>Post</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const modalStyles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.12)", justifyContent: "center", alignItems: "center" },
  container: { backgroundColor: "#f9f9f9", borderRadius: 30, width: "92%", padding: 18 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 10 },
  headerIcon: { fontSize: 24, color: "#888" },
  headerTitle: { fontSize: 22, fontWeight: "600", color: "#444" },
  inkInputBox: {
    borderWidth: 1,
    width: "100%",
    minHeight: 140,
    borderRadius: 12,
    marginBottom: 10,
    padding: 10,
    justifyContent: "flex-start",
  },
  inkInput: { minHeight: 100, textAlignVertical: "top" },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  labelA: { fontSize: 20, width: 32, color: "#888", fontWeight: "bold" },
  sliderOuter: { flex: 1, flexDirection: "row", alignItems: "center", marginLeft: 8 },
  sliderTrack: { flexDirection: "row", alignItems: "center", flex: 1 },
  sliderBtnText: { fontSize: 18, color: "#888", paddingHorizontal: 8 },
  sliderFill: { flex: 1, height: 4, backgroundColor: "#ddd", marginHorizontal: 8, borderRadius: 2 },
  sliderValue: { width: 42, textAlign: "center", color: "#444" },
  boldBtn: {
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "#bbb",
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 10,
  },
  boldText: { fontSize: 18, fontWeight: "bold" },
  themeBtn: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  sizeBtn: {
    backgroundColor: "#e0e0e0",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginLeft: "auto",
  },
  sizeBtnText: { color: "#333", fontWeight: "bold" },
});

const ProfileScreen = () => {
  const [name, setName] = useState("Ritika S.");
  const [bio, setBio] = useState("Loving life, coding & coffee ☕💖");
  const [editable, setEditable] = useState(false);
  const [profileImage, setProfileImage] = useState(sampleProfileImages[0]);
  const [inkPosts, setInkPosts] = useState([
    { id: "1", text: "First ink! Feeling excited 😄", date: formatDate(new Date(2025, 8, 20)), fontSize: 18, isDarkMode: false, brightness: 1 },
    { id: "2", text: "Coffee & coding ☕💻", date: formatDate(new Date(2025, 8, 19)), fontSize: 18, isDarkMode: false, brightness: 1 },
  ]);
  const [showInkOutModal, setShowInkOutModal] = useState(false);

  const toggleEdit = () => setEditable(!editable);

  const changeRandomProfile = () => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * sampleProfileImages.length);
    } while (sampleProfileImages[randomIndex] === profileImage && sampleProfileImages.length > 1);
    setProfileImage(sampleProfileImages[randomIndex]);
  };

  // Render bold in posts using getRichTextParts
  const renderInkPost = ({ item }: { item: typeof inkPosts[0] }) => {
    const parts = getRichTextParts(item.text);
    return (
      <View
        style={[
          styles.inkCard,
          {
            backgroundColor: item.isDarkMode
              ? "#111"
              : `rgb(${255 * item.brightness},${255 * item.brightness},${255 * item.brightness})`,
          },
        ]}
      >
        <Text
          style={{
            fontSize: item.fontSize,
            color: item.isDarkMode
              ? "#fff"
              : `rgb(${255 * (1 - item.brightness)},${255 * (1 - item.brightness)},${255 * (1 - item.brightness)})`,
          }}
        >
          {parts.map((part, i) =>
            part.bold ? (
              <Text key={i} style={{ fontWeight: "bold" }}>
                {part.text}
              </Text>
            ) : (
              <Text key={i}>{part.text}</Text>
            )
          )}
        </Text>
        <Text style={styles.inkDate}>{item.date}</Text>
      </View>
    );
  };

  // Add post handler
  const handleAddInkPost = (text, fontSize, isDarkMode, brightness) => {
    const newPost = {
      id: (Date.now() + Math.random()).toString(),
      text, // Save with markup!
      date: formatDate(new Date()),
      fontSize,
      isDarkMode,
      brightness,
    };
    setInkPosts([newPost, ...inkPosts]);
  };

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
          onPress={() => setShowInkOutModal(true)}
        >
          <Text style={styles.firstInkButtonText}>Let your first ink out!</Text>
        </TouchableOpacity>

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

      <InkOutModal
        visible={showInkOutModal}
        onClose={() => setShowInkOutModal(false)}
        onPost={handleAddInkPost}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  scrollContainer: { flex: 1, paddingHorizontal: 16, paddingTop: 40 },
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
    top: -6,
    right: -6,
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
  firstInkButton: {
    backgroundColor: "#d0d0d0",
    paddingVertical: 16,
    paddingHorizontal: 100,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 16,
    alignSelf: "center",
  },
  firstInkButtonText: { color: "#333", fontWeight: "bold" },
  inkCard: {
    width: "48%",
    aspectRatio: 1,
    margin: 4,
    padding: 12,
    justifyContent: "space-between",
    borderRadius: 12,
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

export default ProfileScreen;