import { Button, StyleSheet, Text, View } from "react-native";
import React from "react";
import { TextInput } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

const LoginScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = React.useState<string>("");
  const [password, setPassword] = React.useState<string>("");

  //auth gets imported from index.ts (we already defined it there)
  const signIn = () => {
    console.log(email);
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        console.log(console);
        // ...
      })
      .catch((error) => {
        console.log(error);
        // ShowLoginError(error);
      });
  };

  return (
    <View>
      <Text style={styles.title}>LoginScreen</Text>
      <TextInput
        style={styles.textinputStyle}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.textinputStyle}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Login" onPress={signIn} />
      {/*navigate to register page */}
      <Button
        title="Go to Register"
        onPress={() => navigation.navigate("Register" as never)}
      />
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  textinputStyle: {
    borderWidth: 1,
    borderColor: "gray",
  },
  container: {
    flex: 1,
    gap: 10,
    margin: 10,
    padding: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
