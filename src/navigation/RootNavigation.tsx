import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useAuth } from "../context/AuthContext";
import HomeScreen from "../screens/HomeScreen";
import AuthStack from "./AuthStack";

const RootNavigation = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  return user ? <HomeScreen /> : <AuthStack />;
};

export default RootNavigation;

const styles = StyleSheet.create({});
