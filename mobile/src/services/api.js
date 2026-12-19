import AsyncStorage from "@react-native-async-storage/async-storage";

export const API_BASE =
  "https://sneakercrud-api-06ef40413686.herokuapp.com/api";

export const getToken = async () => {
  return await AsyncStorage.getItem("token");
};

export const setToken = async (token) => {
  await AsyncStorage.setItem("token", token);
};

export const removeToken = async () => {
  await AsyncStorage.removeItem("token");
};

export const authHeader = async () => {
  const token = await getToken();
  return token
    ? {
        Authorization: token,
      }
    : {};
};
