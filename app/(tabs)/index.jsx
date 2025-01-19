import React, { useState } from "react";
import {
  Button,
  Image,
  StyleSheet,
  Text,
  View,
  Platform,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import axios from "axios";

export default function App() {
  const [imageUri, setImageUri] = useState(null); // For storing the selected image URI
  const [response, setResponse] = useState(""); // To store the server response
  const [loading, setLoading] = useState(false); // For showing a loader during upload

  // Function to pick an image
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      alert("Sorry, we need camera roll permissions to make this work!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri); // Set the URI of the selected image
    }
  };

  // Function to upload the image to the server
  const uploadImage = async () => {
    if (!imageUri) {
      alert("Please select an image first!");
      return;
    }

    setLoading(true); // Start the loader

    try {
      // Prepare the image file
      const formData = new FormData();
      formData.append("image", {
        uri: imageUri,
        name: "uploaded_image.jpg",
        type: "image/jpeg",
      });

      // Replace with your local server IP address
      const response = await axios.post("http://192.168.29.12:8000/predict/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResponse(JSON.stringify(response.data)); // Store the server response
    } catch (error) {
      console.error("Error uploading image:", error);
      setResponse("Failed to upload image.");
    } finally {
      setLoading(false); // Stop the loader
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Pick an Image" onPress={pickImage} />
      {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
      <Button title="Upload Image" onPress={uploadImage} />
      {loading && <ActivityIndicator size="large" color="#0000ff" />}
      <Text style={styles.response}>{response}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  image: {
    width: 200,
    height: 200,
    marginVertical: 20,
  },
  response: {
    marginTop: 20,
    textAlign: "center",
    color: "#333",
  },
});
