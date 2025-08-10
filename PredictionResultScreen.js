import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
} from "react-native";

const attributeDescriptions = {
    Male: "Indicates the detected gender of the person.",
    Young: "Suggests whether the person appears to be young.",
    Smiling: "Indicates whether the person is smiling.",
    Bald: "Checks if the person has little or no hair.",
    Eyeglasses: "Detects if the person is wearing eyeglasses.",
    Mustache: "Detects the presence of a mustache.",
    No_Beard: "Indicates the absence of a beard.",
    Wearing_Hat: "Identifies if the person is wearing a hat.",
    Wavy_Hair: "Suggests that the person has wavy hair.",
    Bushy_Eyebrows: "Checks if the person has thick or bushy eyebrows.",
    Pale_Skin: "Detects if the person has pale or light-colored skin.",
    Heavy_Makeup: "Indicates whether the person is wearing noticeable makeup.",
    High_Cheekbones: "Checks for prominent cheekbone features.",
    Narrow_Eyes: "Indicates whether the eyes appear narrow.",
    Pointy_Nose: "Suggests the person has a sharp or pointed nose.",
    Big_Lips: "Indicates full or large lips.",
    Big_Nose: "Indicates a large or prominent nose.",
    Oval_Face: "Suggests the person has an oval-shaped face.",
    Arched_Eyebrows: "Detects if the eyebrows are naturally arched.",
    Straight_Hair: "Indicates that the person has straight hair.",
    Receding_Hairline: "Detects if the person has a receding hairline.",
    Bangs: "Indicates if the person has hair bangs covering the forehead.",
    Sideburns: "Detects sideburns on the person’s face.",
    Goatee: "Indicates the presence of a goatee beard.",
    Rosy_Cheeks: "Detects natural or makeup-enhanced rosy cheeks.",
    Wearing_Lipstick: "Indicates if the person is wearing lipstick.",
    Double_Chin: "Detects the presence of a double chin.",
    Chubby: "Indicates a fuller or rounder face structure.",
    Wearing_Earrings: "Detects if the person is wearing earrings.",
    Wearing_Necklace: "Identifies if the person is wearing a necklace.",
    Wearing_Necktie: "Detects the presence of a necktie."
  };

const PredictionResultScreen = ({ route }) => {
  const { predictions, imageUri } = route.params;
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAttribute, setSelectedAttribute] = useState(null);

  const handlePress = (attr) => {
    setSelectedAttribute(attr);
    setModalVisible(true);
  };

  return (
    <ScrollView style={styles.container}>
      {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
      <Text style={styles.title}>Prediction Results</Text>

      <View style={styles.cardContainer}>
        {Object.entries(predictions).map(([key, value]) => (
          <TouchableOpacity
            key={key}
            style={styles.card}
            onPress={() => handlePress(key)}
          >
            <Text style={styles.cardText}>{key.replace(/_/g, " ")}</Text>
            <Text style={styles.valueText}>{value === 1 ? "Yes" : "No"}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{selectedAttribute}</Text>
            <Text style={styles.modalText}>
              {attributeDescriptions[selectedAttribute] ||
                "No description available."}
            </Text>
            <TouchableOpacity
              style={[styles.button, { marginTop: 20 }]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.buttonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

export default PredictionResultScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: 250,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#f0f0f0",
    width: "45%",
    padding: 12,
    margin: 8,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardText: {
    fontWeight: "600",
    marginBottom: 6,
  },
  valueText: {
    color: "#007BFF",
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 20,
  },
  modalCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    elevation: 6,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  modalText: {
    fontSize: 16,
    color: "#444",
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
