import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import { API_BASE, authHeader } from "../services/api";

export default function DashboardScreen() {
  const [sneakers, setSneakers] = useState([]);
  const [formData, setFormData] = useState({
    sneaker_id: "",
    brand: "",
    model: "",
    retail_price: "",
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchSneakers();
  }, []);

  const fetchSneakers = async () => {
    try {
      const headers = (await authHeader()) as Record<string, string>;
      const res = await fetch(`${API_BASE}/sneakers`, { headers });
      if (!res.ok) {
        Alert.alert("Fetch Failed", `Status ${res.status}`);
        return;
      }
      const data = await res.json();
      setSneakers(data);
    } catch (error) {
      console.log("Fetch sneakers error:", error);
      Alert.alert("Error", String(error));
    }
  };

  const handleSubmit = async () => {
    try {
      const auth = (await authHeader()) as Record<string, string>;
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        ...auth,
      };
      const method = editingId ? "PATCH" : "POST";
      const url = editingId
        ? `${API_BASE}/sneakers/${editingId}`
        : `${API_BASE}/sneakers`;

      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify({
          sneaker_id: Number(formData.sneaker_id),
          brand: formData.brand,
          model: formData.model,
          retail_price: Number(formData.retail_price),
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        Alert.alert(
          "Save Failed",
          `Status ${res.status}: ${text.slice(0, 150)}`,
        );
        return;
      }

      setFormData({ sneaker_id: "", brand: "", model: "", retail_price: "" });
      setEditingId(null);
      fetchSneakers();
    } catch (error) {
      console.log("Save error:", error);
      Alert.alert("Error", String(error));
    }
  };

  const handleDelete = async (id: any) => {
    try {
      const headers = (await authHeader()) as Record<string, string>;
      await fetch(`${API_BASE}/sneakers/${id}`, {
        method: "DELETE",
        headers,
      });
      fetchSneakers();
    } catch (error) {
      Alert.alert("Delete Error", String(error));
    }
  };

  const handleEdit = (sneaker: any) => {
    setFormData({
      sneaker_id: sneaker.sneaker_id,
      brand: sneaker.brand,
      model: sneaker.model,
      retail_price: sneaker.retail_price,
    });
    setEditingId(sneaker._id);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Sneaker Dashboard</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="ID"
          value={formData.sneaker_id}
          onChangeText={(t) => setFormData({ ...formData, sneaker_id: t })}
          keyboardType="numeric"
          placeholderTextColor="#888"
        />
        <TextInput
          style={styles.input}
          placeholder="Brand"
          value={formData.brand}
          onChangeText={(t) => setFormData({ ...formData, brand: t })}
          placeholderTextColor="#888"
        />
        <TextInput
          style={styles.input}
          placeholder="Model"
          value={formData.model}
          onChangeText={(t) => setFormData({ ...formData, model: t })}
          placeholderTextColor="#888"
        />
        <TextInput
          style={styles.input}
          placeholder="Price"
          value={formData.retail_price}
          onChangeText={(t) => setFormData({ ...formData, retail_price: t })}
          keyboardType="numeric"
          placeholderTextColor="#888"
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>
            {editingId ? "Update Sneaker" : "Add Sneaker"}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={sneakers}
        keyExtractor={(item: any) => item._id}
        scrollEnabled={false}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.brand}>{item.brand}</Text>
            <Text style={styles.model}>{item.model}</Text>
            <Text style={styles.price}>${item.retail_price}</Text>
            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => handleEdit(item)}
              >
                <Text style={styles.actionText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => handleDelete(item._id)}
              >
                <Text style={styles.actionText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  header: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#00e5ff",
    marginBottom: 20,
  },

  form: {
    marginBottom: 30,
  },

  input: {
    backgroundColor: "#1a1a1a",
    color: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#333",
  },

  button: {
    backgroundColor: "#00e5ff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 16,
  },

  card: {
    backgroundColor: "#1a1a1a",
    padding: 20,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#333",
  },

  brand: {
    color: "#00e5ff",
    fontSize: 14,
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  model: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 5,
  },

  price: {
    color: "#ccff00",
    fontSize: 18,
    fontWeight: "bold",
  },

  actions: {
    flexDirection: "row",
    marginTop: 15,
    gap: 10,
  },

  editBtn: {
    backgroundColor: "#333",
    padding: 10,
    borderRadius: 5,
    flex: 1,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#00e5ff",
  },

  deleteBtn: {
    backgroundColor: "#ff3333",
    padding: 10,
    borderRadius: 5,
    flex: 1,
    alignItems: "center",
  },

  actionText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
