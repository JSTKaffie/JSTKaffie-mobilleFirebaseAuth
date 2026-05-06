import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

const RegisterScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = React.useState<string>("");
  const [password, setPassword] = React.useState<string>("");
  const [firstName, setFirstName] = React.useState<string>("");
  const [lastName, setLastName] = React.useState<string>("");

  const signUp = () => {
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        console.log(user);
        // ...
      })
      .catch((error) => {
        console.log(error);
        // ..
      });
  };

  return (
    <View style={styles.container}>
      <Text>RegisterScreen</Text>
      <TextInput
        style={styles.textinputStyle}
        placeholder="firstName"
        value={firstName}
        onChangeText={setFirstName}
      />
      <TextInput
        style={styles.textinputStyle}
        placeholder="lastName"
        value={lastName}
        onChangeText={setLastName}
      />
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
      <Button title="Register" onPress={signUp} />
      {/*navigate to register page */}
      <Button
        title="Go to Login"
        onPress={() => navigation.navigate("Login" as never)}
      />
    </View>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  textinputStyle: {
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 10,
  },
  container: {
    flex: 1,
    gap: 10,
    margin: 10,
    padding: 5,
  },
});
