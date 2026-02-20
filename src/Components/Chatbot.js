// src/components/ChatBot.js
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Dimensions,
  TouchableWithoutFeedback,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get('window');
const BEARER_TOKEN = "U8xf0OHE5gpeq91ISTdAJC_4nAudFz3ysq46CSvBT4Y";
const API_URL = "https://flowise.tharangaas.com/api/v1/prediction/43c4df5c-aac0-4d7f-888b-02328d75ba28";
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

const ChatBot = () => {
  const navigation = useNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatId, setChatId] = useState(null);
  const [sessionId, setSessionId] = useState(null);

  const flatListRef = useRef(null);
  const slideAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

  useEffect(() => {
    loadSession();
  }, []);
  useEffect(() => {
    if (isOpen) {
      loadSession();
    }
  }, [isOpen]);

  useEffect(() => {
    if (flatListRef.current && messages.length > 0) {
      setTimeout(() => {
        flatListRef.current.scrollToEnd({ animated: true });
      }, 200);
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

  const toggleChat = () => {
    if (isOpen) {
      Animated.timing(slideAnim, {
        toValue: SCREEN_HEIGHT,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setIsOpen(false);
      });
    } else {
      setIsOpen(true);
      if (messages.length === 0) {
        setMessages([{
          id: 'welcome',
          text: "👋 Hello! I'm Aria from PlaceOwner. How can I help you find your dream property today?",
          sender: 'bot',
          timestamp: new Date(),
        }]);
      }
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  };

  const handleNewChat = async () => {
    Alert.alert(
      'Start New Chat',
      'Are you sure you want to start a new conversation?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes',
          onPress: async () => {
            await clearSession();
            setMessages([{
              id: 'welcome',
              text: "👋 Hello! I'm Aria from PlaceOwner. How can I help you find your dream property today?",
              sender: 'bot',
              timestamp: new Date(),
            }]);
          },
        },
      ]
    );
  };

  const handleSend = async () => {
    const text = inputText.trim();
    if (!text) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      text: text,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      let response;
          if (chatId && sessionId) {
        response = await query({
          question: text,
          chatId: chatId,
          sessionId: sessionId,
        });
      } else {
        response = await query({
          question: text
        });
      }

      console.log('API Response:', response);
      if (!chatId && !sessionId && response.chatId && response.sessionId) {
        await saveSession(response.chatId, response.sessionId);
      }
      const botMessage = {
        id: `bot-${Date.now()}`,
        text: response.text || response.message || 'I understand. Could you please provide more details?',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
      try {
        if (response.filters) {
          const parsed = typeof response.filters === 'string' 
            ? JSON.parse(response.filters) 
            : response.filters;
            
          if (parsed && typeof parsed === 'object') {
            toggleChat();
            navigation.navigate('search', {
              filters: parsed,
              properties: response.properties || [],
            });
          }
        }
      } catch (parseError) {
        console.log('No filters to parse or invalid format');
      }

    } catch (error) {
      console.error('API Error:', error);
      setMessages(prev => [...prev, {
        id: `bot-error-${Date.now()}`,
        text: 'Sorry, I encountered an error. Please try again.',
        sender: 'bot',
        timestamp: new Date(),
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickReply = (suggestion) => {
    setInputText(suggestion);
    setTimeout(() => {
      handleSend();
    }, 100);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessage = ({ item }) => (
    <View
      style={[
        styles.messageContainer,
        item.sender === 'user' ? styles.userMessage : styles.botMessage,
      ]}
    >
      {item.sender === 'bot' && (
        <View style={styles.botAvatar}>
          <Ionicons name="home" size={16} color="#243B8E" />
        </View>
      )}
      <View
        style={[
          styles.messageBubble,
          item.sender === 'user' ? styles.userBubble : styles.botBubble,
        ]}
      >
        <Text
          style={[
            styles.messageText,
            item.sender === 'user' && styles.userMessageText,
          ]}
        >
          {item.text}
        </Text>
        <Text
          style={[
            styles.timestamp,
            item.sender === 'user' && styles.userTimestamp,
          ]}
        >
          {formatTime(item.timestamp)}
        </Text>
      </View>
    </View>
  );

  const renderTypingIndicator = () => (
    <View style={[styles.messageContainer, styles.botMessage]}>
      <View style={styles.botAvatar}>
        <Ionicons name="home" size={16} color="#243B8E" />
      </View>
      <View
        style={[styles.messageBubble, styles.botBubble, styles.typingBubble]}
      >
        <View style={styles.typingIndicator}>
          <View style={[styles.typingDot, styles.typingDot1]} />
          <View style={[styles.typingDot, styles.typingDot2]} />
          <View style={[styles.typingDot, styles.typingDot3]} />
        </View>
      </View>
    </View>
  );

  return (
    <>
      {/* Chat Button */}
      <TouchableOpacity
        style={styles.chatButton}
        onPress={toggleChat}
        activeOpacity={0.8}
      >
        <Ionicons name="chatbubbles" size={24} color="#fff" />
        {messages.length === 0 && (
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationText}>✨</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Chat Modal */}
      <Modal
        visible={isOpen}
        transparent
        animationType="none"
        statusBarTranslucent
        onRequestClose={toggleChat}
      >
        <StatusBar barStyle="dark-content" backgroundColor="rgba(0,0,0,0.5)" />
        <View style={styles.modalContainer}>
          <TouchableWithoutFeedback onPress={toggleChat}>
            <View style={styles.modalOverlay} />
          </TouchableWithoutFeedback>

          <Animated.View
            style={[
              styles.chatContainer,
              { transform: [{ translateY: slideAnim }] },
            ]}
          >
            <SafeAreaView style={styles.safeArea}>
              <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
              >
                {/* Chat Header */}
                <View style={styles.chatHeader}>
                  <View style={styles.headerLeft}>
                    <View style={styles.botIconContainer}>
                      <Ionicons name="home" size={20} color="#243B8E" />
                    </View>
                    <View>
                      <Text style={styles.headerTitle}>PlaceOwner Assistant</Text>
                      <Text style={styles.headerStatus}>● Aria is online</Text>
                    </View>
                  </View>
                  <View style={styles.headerRight}>
                    <TouchableOpacity
                      onPress={handleNewChat}
                      style={styles.headerButton}
                    >
                      <Ionicons name="refresh" size={20} color="#6B7280" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={toggleChat}
                      style={styles.headerButton}
                    >
                      <Ionicons name="close" size={24} color="#6B7280" />
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Messages */}
                <FlatList
                  ref={flatListRef}
                  data={messages}
                  renderItem={renderMessage}
                  keyExtractor={item => item.id}
                  contentContainerStyle={styles.messagesList}
                  showsVerticalScrollIndicator={false}
                  onContentSizeChange={() => {
                    if (flatListRef.current) {
                      flatListRef.current.scrollToEnd({ animated: true });
                    }
                  }}
                />

                {isTyping && renderTypingIndicator()}

                {/* Input Area */}
                <View style={styles.inputContainer}>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.input}
                      placeholder="Type your message..."
                      placeholderTextColor="#9CA3AF"
                      value={inputText}
                      onChangeText={setInputText}
                      multiline
                      maxLength={500}
                      editable={!isTyping}
                    />
                    <TouchableOpacity
                      style={[
                        styles.sendButton,
                        (!inputText.trim() || isTyping) && styles.sendButtonDisabled,
                      ]}
                      onPress={handleSend}
                      disabled={!inputText.trim() || isTyping}
                    >
                      <Ionicons
                        name="send"
                        size={20}
                        color={(inputText.trim() && !isTyping) ? '#fff' : '#9CA3AF'}
                      />
                    </TouchableOpacity>
                  </View>

                  {/* Quick Suggestions - Show only when no messages or last message is from bot */}
                  {(messages.length === 0 || messages[messages.length - 1]?.sender === 'bot') && (
                    <View style={styles.quickActions}>
                      {['Villa', 'Apartment', '2 BHK', 'Under 1Cr'].map((suggestion) => (
                        <TouchableOpacity
                          key={suggestion}
                          style={styles.quickAction}
                          onPress={() => handleQuickReply(suggestion)}
                          disabled={isTyping}
                        >
                          <Text style={styles.quickActionText}>{suggestion}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              </KeyboardAvoidingView>
            </SafeAreaView>
          </Animated.View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  // In your ChatBot component, update this style:

chatButton: {
  position: 'absolute',
  bottom: 100,
  right: 20,
  backgroundColor: '#F96A38',
  width: 56,
  height: 56,
  borderRadius: 28,
  justifyContent: 'center',
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 8,
  elevation: 8,
  zIndex: 1000,
},
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#243B8E',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  notificationText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'transparent',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  chatContainer: {
    height: SCREEN_HEIGHT * 0.85,
    backgroundColor: '#F7F9FC',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 20,
  },
  keyboardView: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#DDE2E9',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    padding: 4,
    marginLeft: 8,
  },
  botIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F0FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#243B8E',
  },
  headerStatus: {
    fontSize: 12,
    color: '#10B981',
    marginTop: 2,
  },
  messagesList: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    maxWidth: '80%',
  },
  userMessage: {
    alignSelf: 'flex-end',
  },
  botMessage: {
    alignSelf: 'flex-start',
  },
  botAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E8F0FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    alignSelf: 'flex-end',
  },
  messageBubble: {
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    maxWidth: '100%',
  },
  userBubble: {
    backgroundColor: '#243B8E',
    borderBottomRightRadius: 4,
  },
  botBubble: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  messageText: {
    fontSize: 14,
    color: '#111827',
    lineHeight: 20,
  },
  userMessageText: {
    color: '#fff',
  },
  timestamp: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  userTimestamp: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  typingBubble: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#9CA3AF',
    marginHorizontal: 2,
  },
  typingDot1: {
    opacity: 0.5,
  },
  typingDot2: {
    opacity: 0.8,
  },
  typingDot3: {
    opacity: 1,
  },
  inputContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 20 : 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#DDE2E9',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#F7F9FC',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#DDE2E9',
    paddingLeft: 12,
    paddingRight: 4,
  },
  input: {
    flex: 1,
    maxHeight: 100,
    paddingVertical: 8,
    paddingRight: 8,
    fontSize: 14,
    color: '#111827',
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F96A38',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  sendButtonDisabled: {
    backgroundColor: '#E5E7EB',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
  },
  quickAction: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#F7F9FC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#243B8E',
  },
  quickActionText: {
    fontSize: 12,
    color: '#243B8E',
    fontWeight: '500',
  },
});

export default ChatBot;