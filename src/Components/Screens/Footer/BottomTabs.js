// src/navigation/BottomTabs.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Home from "../Home";
import TopMatches from "../TopMatches";
import Valuation from "../Valuation";
import MBPrime from "../MBPrime";
import You from "../You";
import PostScreen from "../PostScreen";

const Tab = createBottomTabNavigator();

/**
 * Simple inline tab bar UI — no external Footer component.
 * Shows 5 slots: left-left, left, center(post), right, right-right.
 * Uses navigation.navigate(...) to change tabs.
 */
function SimpleTabBar({ state, navigation }) {
  const active = state.routes[state.index]?.name;

  const nav = (name) => {
    if (!name) return;
    navigation.navigate(name);
  };

  return (
    <View style={styles.barWrap}>
      <TouchableOpacity style={styles.tab} onPress={() => nav("TopMatches")}>
        <Text style={[styles.tabText, active === "TopMatches" && styles.tabActive]}>
          Top
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.tab} onPress={() => nav("Valuation")}>
        <Text style={[styles.tabText, active === "Valuation" && styles.tabActive]}>
          Valuation
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.postWrap} onPress={() => nav("Post")}>
        <View style={styles.postBtn}>
          <Text style={styles.postPlus}>＋</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.tab} onPress={() => nav("MBPrime")}>
        <Text style={[styles.tabText, active === "MBPrime" && styles.tabActive]}>
          MB Prime
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.tab} onPress={() => nav("You")}>
        <Text style={[styles.tabText, active === "You" && styles.tabActive]}>You</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function BottomTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <SimpleTabBar {...props} />}
    >
      {/* First tab is Home so initialRouteName="Home" works */}
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="TopMatches" component={TopMatches} />
      <Tab.Screen name="Valuation" component={Valuation} />
      <Tab.Screen name="Post" component={PostScreen} />
      <Tab.Screen name="MBPrime" component={MBPrime} />
      <Tab.Screen name="You" component={You} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  barWrap: {
    height: 72,
    backgroundColor: "#fff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 6,
    borderTopWidth: 1,
    borderTopColor: "#f1f1f1",
  },
  tab: { flex: 1, alignItems: "center" },
  tabText: { color: "#6b7280", fontSize: 12 },
  tabActive: { color: "#b91c1c", fontWeight: "700" },

  postWrap: { flex: 1, alignItems: "center" },
  postBtn: {
    width: 76,
    height: 42,
    borderRadius: 22,
    backgroundColor: "#b91c1c",
    alignItems: "center",
    justifyContent: "center",
    top: -18,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 6,
  },
  postPlus: { color: "#fff", fontWeight: "700", fontSize: 20 },
});
