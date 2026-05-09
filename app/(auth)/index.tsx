import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSignIn } from "@clerk/expo";
import { router } from "expo-router";

const index = () => {
  let { signIn, errors, fetchStatus } = useSignIn();
  let [loading, setLoading] = useState(false);
  let [details, setDetails] = useState({
    email: "",
    password: "",
  });
  let submitCheck = async () => {
    if (!signIn) return;

    setLoading(true);
    const { error } = await signIn.password({
      identifier: details.email,
      password: details.password,
    });


    if (error) {
      setLoading(false);
      console.log(error);

      console.log("We are facing issue")
      return;
    }

    if (signIn.status === "complete") {
      await signIn.finalize();
      router.replace("/(root)/(tabs)");
    }

    setLoading(false);
  };
  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
          keyboardShouldPersistTaps="handled"
          className="px-8"
        >
          <Image
            className="w-fit h-16 mb-8"
            source={require("../../assets/images/favicon.png")}
            resizeMode="contain"
          />
          <Text className="text-3xl font-bold">Sign In</Text>
          <Text className="text-gray-500 mt-2 mb-8">Find your dream home</Text>

              <TextInput
            placeholder="Email Address"
            placeholderTextColor={"gray"}
            className="text-xl border mb-3 border-gray-300 py-2 px-3 rounded-xl"
            value={details.email}
            autoCapitalize="none"
            onChangeText={(text) => setDetails({ ...details, email: text })}
            keyboardType="email-address"
          ></TextInput>
          <TextInput
            placeholder="Password"
            placeholderTextColor={"gray"}
            className="text-xl border border-gray-300 py-2 px-3 rounded-xl"
            secureTextEntry
            value={details.password}
            onChangeText={(text) => setDetails({ ...details, password: text })}
          ></TextInput>
          <TouchableOpacity
            className="bg-blue-500 py-3 rounded-xl mt-6"
            onPress={submitCheck}
          >
            {loading ? (
              <ActivityIndicator></ActivityIndicator>
            ) : (
              <Text className="text-white text-center text-xl">Sign In</Text>
            )}
          </TouchableOpacity>
          <Text className="text-lg text-center">
            Don't have an account?{" "}
            <Text
              className="text-blue-500"
              onPress={() => router.replace("/(auth)/signup")}
            >
              Sign Up
            </Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default index;

const styles = StyleSheet.create({});
