import AsyncStorage from '@react-native-async-storage/async-storage';
import axiosInstance from '../utils/AxiosConfig'; // your axios setup

export async function sendToAskAI(question) {
  try {
    // Step 1: Load stored chatID and sessionID
    const storedChatId = await AsyncStorage.getItem('chatId');
    const storedSessionId = await AsyncStorage.getItem('sessionId');
    console.log('chatbotchecking--------->', storedChatId, storedSessionId)
    const payload = {
      question,
      ...(storedChatId ? { chatId: storedChatId } : {}),
      ...(storedSessionId ? { sessionId: storedSessionId } : {}),
    };

    console.log("📤 Sending to askAI:", payload);

    // Step 3: API call
    const res = await axiosInstance.post("askAI", payload);

    console.log("📥 askAI response:", res.data);

    // Step 4: Save NEW chatId/sessionId received
    if (res.data.chatId) {
      await AsyncStorage.setItem("chatId", res.data.chatId);
    }
    if (res.data.sessionId) {
      await AsyncStorage.setItem("sessionId", res.data.sessionId);
    }

    return res.data;
  } catch (e) {
    console.error("❌ askAI error:", e.response?.data || e);
    throw e;
  }
}
