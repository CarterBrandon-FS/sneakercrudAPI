import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        SNEAKERS-<Text style={styles.yellowText}>R</Text>-US
      </Text>
      <Text style={styles.subtitle}>Welcome to your mobile Sneaker Vault.</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => router.push("/login")}
      >
        <Text style={styles.btnText}>Log In</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, styles.btnOutline]}
        onPress={() => router.push("/signup")}
      >
        <Text style={[styles.btnText, styles.btnOutlineText]}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#00e5ff",
    marginBottom: 10,
  },
  yellowText: {
    color: "#ccff00",
  },
  subtitle: {
    fontSize: 16,
    color: "#888",
    marginBottom: 40,
    textAlign: "center",
  },
  btn: {
    backgroundColor: "#00e5ff",
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 8,
    marginBottom: 15,
    minWidth: 220,
    alignItems: "center",
  },
  btnText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 16,
  },
  btnOutline: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#00e5ff",
  },
  btnOutlineText: {
    color: "#00e5ff",
  },
});
