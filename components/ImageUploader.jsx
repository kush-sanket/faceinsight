import React, { useState } from "react";
import { Button, Image, View, Text } from "react-native";
import * as ImagePicker from "expo-image-picker";
import axios from "axios";

export default function ImageUploader({ setPredictions }) {
  const [imageUri, setImageUri] = useState(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,  // Corrected line
      allowsEditing: false,
      quality: 1,
    });

    console.log("ImagePicker result:", result); // Log the result to check

    if (!result.cancelled) {
      setImageUri(result.uri);
    }
  };

  const uploadImage = async () => {
    if (!imageUri) {
      alert("Please select an image first!");
      return;
    }

    const formData = new FormData();
    const file = {
      uri: imageUri,
      name: imageUri.split("/").pop(),
      type: "image/jpeg",  // Or "image/png" depending on your image type
    };

    formData.append("image", file);  // The key here should match the parameter name in FastAPI

    setLoading(true);

    try {
      const response = await axios.post("http://127.0.0.1:8000/predict/", formData, {
        headers: {
          "Content-Type": "multipart/form-data", // Ensure this header is set correctly
        },
      });

      setPredictions(response.data.predictions);  // Handle predictions response
    } catch (error) {
      console.error("Error uploading image", error);
      alert("Error uploading image");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ alignItems: "center" }}>
      <Button title="Pick an image from gallery" onPress={pickImage} />
      {imageUri && <Image source={{ uri: imageUri }} style={{ width: 200, height: 200, marginVertical: 20 }} />}
      <Button title={loading ? "Uploading..." : "Upload Image"} onPress={uploadImage} disabled={loading} />
    </View>
  );
}
