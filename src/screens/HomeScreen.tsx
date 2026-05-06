import { Button, StyleSheet, Text, View } from "react-native";
import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

//TODO: add async storage
//TODO: add anonymous signin for demos, onlyRead
const HomeScreen = () => {
  const logOut = () => {
    signOut(auth);
  };
  return (
    <View>
      <Text>HomeScreen</Text>
      <Button title="logout" onPress={logOut} />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
