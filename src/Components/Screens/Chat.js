// src/screens/Chat.js
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Hardcoded bearer token (as requested)
const BEARER_TOKEN = "U8xf0OHE5gpeq91ISTdAJC_4nAudFz3ysq46CSvBT4Y";
const API_URL = "https://flowise.tharangaas.com/api/v1/prediction/0fd5cad2-04a3-40f9-95e1-d08eaaeb7b53";

// API function to query the chatbot
async function query(data) {
  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${BEARER_TOKEN}`,
      "Content-Type": "application/json"
    },
    method: "POST",
    body: JSON.stringify(data)
  });
  const result = await response.json();
  return result;
}

function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [botTyping, setBotTyping] = useState(false);
  const [chatId, setChatId] = useState(null);
  const [sessionId, setSessionId] = useState(null);
  const flatRef = useRef(null);
  const navigation = useNavigation();

  // Load saved session on mount
  useEffect(() => {
    loadSession();
  }, []);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    if (flatRef.current) {
      setTimeout(() => {
        try {
          flatRef.current.scrollToEnd({ animated: true });
        } catch {}
      }, 80);
    }
  }, [messages]);

  const loadSession = async () => {
    try {
      const savedChatId = await AsyncStorage.getItem('chatId');
      const savedSessionId = await AsyncStorage.getItem('sessionId');
      
      if (savedChatId && savedSessionId) {
        setChatId(savedChatId);
        setSessionId(savedSessionId);
      }
    } catch (error) {
      console.log('Error loading session:', error);
    }
  };

  const saveSession = async (newChatId, newSessionId) => {
    try {
      await AsyncStorage.setItem('chatId', newChatId);
      await AsyncStorage.setItem('sessionId', newSessionId);
      setChatId(newChatId);
      setSessionId(newSessionId);
    } catch (error) {
      console.log('Error saving session:', error);
    }
  };

  const clearSession = async () => {
    try {
      await AsyncStorage.removeItem('chatId');
      await AsyncStorage.removeItem('sessionId');
      setChatId(null);
      setSessionId(null);
    } catch (error) {
      console.log('Error clearing session:', error);
    }
  };

  const pushMessage = (msg) => {
    setMessages(m => [...m, msg]);
  };

  const handleUserSend = async (text) => {
    if (!text || text.trim().length === 0) return;
    
    const trimmed = text.trim();
    
    // Add user message to UI
    pushMessage({ 
      id: `user-${Date.now()}`, 
      from: 'user', 
      text: trimmed 
    });
    
    // Clear input
    setInput('');
    
    // Show typing indicator
    setBotTyping(true);

    try {
      let response;
      
      // Prepare API request based on whether we have an existing session
      if (chatId && sessionId) {
        response = await query({
          question: trimmed,
          chatId: chatId,
          sessionId: sessionId,
        });
      } else {
        response = await query({
          question: trimmed
        });
      }

      console.log('API Response:', response);

      // Save session info if this is the first message
      if (!chatId && !sessionId && response.chatId && response.sessionId) {
        await saveSession(response.chatId, response.sessionId);
      }

      // Hide typing indicator
      setBotTyping(false);

      // Check if response contains JSON in text field
      try {
        // Try to parse the text field if it contains JSON
        if (response.text) {
          const parsedResponse = JSON.parse(response.text);
          
          // Check if it has the place/area filter structure
          if (parsedResponse.place || parsedResponse.bhk) {
            // Navigate to Filter page with the parsed data
            navigation.navigate('Filter', {
              filters: parsedResponse
            });
            return; // Don't show the bot message, navigate instead
          }
        }
      } catch (parseError) {
        // Not JSON, treat as normal message
        console.log('Response is not JSON, showing as normal message');
      }

      // Add bot response to UI (only if not navigating)
      pushMessage({
        id: `bot-${Date.now()}`,
        from: 'bot',
        text: response.text || response.message || 'No reply',
      });

    } catch (error) {
      console.error('API Error:', error);
      setBotTyping(false);
      pushMessage({
        id: `bot-error-${Date.now()}`,
        from: 'bot',
        text: 'Sorry, something went wrong. Please try again.',
      });
    }
  };

  const handleQuickReply = (value) => {
    handleUserSend(value);
  };

  const handleNewChat = async () => {
    await clearSession();
    setMessages([]);
    // Optionally add a welcome message
    // handleUserSend('hi'); // Uncomment to auto-send greeting
  };

  const navigateToHome = () => {
    navigation.navigate('MainTabs');
  };

  const renderItem = ({ item }) => {
    if (item.from === 'bot') {
      return (
        <View style={styles.botBubble}>
          <Text style={styles.botText}>{item.text}</Text>
        </View>
      );
    }

    // user's message
    return (
      <View style={styles.userBubble}>
        <Text style={styles.userText}>{item.text}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#243B8E" />
      
      {/* Header - Fixed at top */}
      <View style={styles.header}>
        <TouchableOpacity onPress={navigateToHome} style={styles.headerLeft}>
          <View style={styles.homeButton}>
            <Ionicons name="home" size={22} color="#fff" />
          </View>
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>PlaceOwner Assistant</Text>
          <Text style={styles.headerSubtitle}>Aria is here to help</Text>
        </View>
        
        <TouchableOpacity onPress={handleNewChat} style={styles.headerRight}>
          <View style={styles.refreshButton}>
            <Ionicons name="refresh" size={20} color="#fff" />
          </View>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.select({ ios: 'padding', android: undefined })}
        keyboardVerticalOffset={Platform.select({ ios: 0, android: 0 })}
      >
        {/* Chat Area - Takes remaining space */}
        <View style={styles.chatArea}>
          {messages.length === 0 && (
            <View style={styles.welcomeContainer}>
              <View style={styles.welcomeIconContainer}>
                <Ionicons name="chatbubble-ellipses" size={40} color="#243B8E" />
              </View>
              <Text style={styles.welcomeText}>
                👋 Hello! I'm Aria from PlaceOwner. How can I help you find your dream property today?
              </Text>
              <View style={styles.suggestionRow}>
                {['Villa', 'Apartment', '2 BHK', 'Budget under 1Cr'].map((suggestion) => (
                  <TouchableOpacity
                    key={suggestion}
                    style={styles.suggestionBtn}
                    onPress={() => handleQuickReply(suggestion)}
                  >
                    <Text style={styles.suggestionText}>{suggestion}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
          
          <FlatList
            ref={flatRef}
            data={messages}
            keyExtractor={it => it.id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            onContentSizeChange={() =>
              flatRef.current && flatRef.current.scrollToEnd({ animated: true })
            }
          />

          {botTyping && (
            <View style={styles.typingContainer}>
              <View style={styles.typingBubble}>
                <Text style={styles.typing}>Aria is typing</Text>
                <View style={styles.typingDots}>
                  <View style={[styles.dot, styles.dot1]} />
                  <View style={[styles.dot, styles.dot2]} />
                  <View style={[styles.dot, styles.dot3]} />
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Input Bar - Fixed at bottom */}
        <View style={styles.inputBar}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type your message..."
            placeholderTextColor="#9CA3AF"
            style={styles.textInput}
            returnKeyType="send"
            onSubmitEditing={() => handleUserSend(input)}
            editable={!botTyping}
          />
          <TouchableOpacity
            style={[styles.sendBtn, botTyping && styles.sendBtnDisabled]}
            onPress={() => handleUserSend(input)}
            activeOpacity={0.8}
            disabled={botTyping}
          >
            <Ionicons name="send" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

export default Chat;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 50 : 20, // Manual padding for status bar
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: '#243B8E',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#334B9E',
  },
  headerLeft: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerRight: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  refreshButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    marginTop: 2,
  },
  chatArea: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: '#F7F9FC',
  },
  list: {
    flexGrow: 1,
    paddingBottom: 8,
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderTopLeftRadius: 4,
    marginVertical: 4,
    maxWidth: '80%',
    borderColor: '#DDE2E9',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  botText: {
    color: '#243B8E',
    fontSize: 15,
    lineHeight: 20,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#F96A38',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderTopRightRadius: 4,
    marginVertical: 4,
    maxWidth: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  userText: {
    color: '#FFFFFF',
    fontSize: 15,
    lineHeight: 20,
  },
  inputBar: {
    borderTopWidth: 1,
    borderTopColor: '#DDE2E9',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: Platform.OS === 'ios' ? 20 : 10, // Extra padding for iOS home indicator
  },
  textInput: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    paddingHorizontal: 16,
    backgroundColor: '#F7F9FC',
    marginRight: 8,
    fontSize: 15,
    color: '#243B8E',
    borderWidth: 1,
    borderColor: '#DDE2E9',
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F96A38',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#F96A38',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  sendBtnDisabled: {
    backgroundColor: '#DDE2E9',
    shadowOpacity: 0,
  },
  typingContainer: {
    paddingHorizontal: 12,
    marginBottom: 4,
  },
  typingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderTopLeftRadius: 4,
    alignSelf: 'flex-start',
    borderColor: '#DDE2E9',
    borderWidth: 1,
  },
  typing: {
    color: '#6B7280',
    fontSize: 13,
    marginRight: 8,
  },
  typingDots: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#9CA3AF',
    marginHorizontal: 2,
  },
  dot1: {
    opacity: 1,
  },
  dot2: {
    opacity: 0.8,
  },
  dot3: {
    opacity: 0.6,
  },
  welcomeContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  welcomeIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#E8EDF9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  welcomeText: {
    color: '#243B8E',
    fontSize: 16,
    textAlign: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    lineHeight: 24,
  },
  suggestionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 12,
  },
  suggestionBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#243B8E',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  suggestionText: {
    color: '#243B8E',
    fontSize: 14,
    fontWeight: '600',
  },
});