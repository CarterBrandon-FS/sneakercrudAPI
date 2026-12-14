import { useState, useEffect } from "react";
import { View, Text, TextInput, FlatList, StyleSheet } from "react-native";

const API_URL =
  "https://sneakercrud-api-06ef40413686.herokuapp.com/api/sneakers";

export default function SearchScreen() {
  const [sneakers, setSneakers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setSneakers(data));
  }, []);

  const results = sneakers.filter((s: any) =>
    `${s.brand} ${s.model}`.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Search</Text>
      <TextInput
        style={styles.searchBar}
        placeholder="Search by brand or model..."
        placeholderTextColor="#888"
        value={searchTerm}
        onChangeText={setSearchTerm}
      />
      <Text style={styles.resultCount}>{results.length} result(s)</Text>

      <FlatList
        data={results}
        keyExtractor={(item: any) => item._id}
        renderItem={({ item }: { item: any }) => (
          <View style={styles.card}>
            <Text style={styles.brand}>{item.brand}</Text>
            <Text style={styles.model}>{item.model}</Text>
          </View>
        )}
      />
    </View>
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
  searchBar: {
    backgroundColor: "#1a1a1a",
    color: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#333",
  },
  resultCount: { color: "#888", marginBottom: 15 },
  card: {
    backgroundColor: "#1a1a1a",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#333",
  },
  brand: {
    color: "#00e5ff",
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  model: { color: "#fff", fontSize: 18, fontWeight: "bold", marginTop: 5 },
});
