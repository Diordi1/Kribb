import {
  ActivityIndicator,
  Alert,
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
import { useSignUp } from "@clerk/expo";
import { router } from "expo-router";
// import { ScrollView } from 'react-native-reanimated/lib/typescript/Animated'

const signup = () => {
  let [firstName, setFirstName] = useState("");
  let [lastName, setLastName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let { signUp, errors, fetchStatus } = useSignUp();
  let [code,setCode] = useState("");
  let [showOtp, setShowOtp] = useState(false);

  let [isLoading, setIsLoading] = useState(false);
    
  if(showOtp){
    return (
      <SafeAreaView className="flex-1 bg-white">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
          >
            <View className="px-8 py-16">
              <Image
                className="w-32 h-16 mb-8"
                source={require("../../assets/images/favicon.png")}
                resizeMode="contain"
              />
              <Text className="text-3xl font-bold text-gray-800">Create Account</Text>
              <Text className="text-sm text-gray-600 mb-8">
                Find your dream home here
              </Text>
              <Text className="text-lg mb-4">OTP has been sent to your email address {email}</Text>
              <TextInput
                className="border rounded-xl py-2 px-4 text-xl mb-4 border-gray-300"
                placeholder="OTP"
                value={code}
                onChangeText={setCode}
                placeholderTextColor={"#9CA3AF"}
              ></TextInput>

              <TouchableOpacity className="bg-blue-600 py-4 justify-center items-center rounded-xl" onPress={async()=>{
                setIsLoading(true)
                let {error}= await signUp.verifications.verifyEmailCode({
                  code    
                })

                if(signUp.status=="complete"){
                  await signUp.finalize({
                    navigate:({decorateUrl})=>{
                      router.replace("/(root)/(tabs)")
                    }
                  })
                }
                if(error){
                  Alert.alert("Error",error.message)
                  setIsLoading(false)
                }else{
                  setIsLoading(false)
                }
              }}>
                {isLoading ? (
                  <ActivityIndicator color={"white"} />
                ) : (
                  <Text className="text-xl font-bold text-white">Verify</Text>
                )}
              </TouchableOpacity>
              <Text className="text-sm text-blue-500 mt-4" onPress={async()=>{
                await signUp.verifications.sendEmailCode();
              }}>
                Need new code?
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    )
  }


  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
        >
          <View className="px-8 py-16">
            <Image
          className="w-32 h-16 mb-8"
          source={require("../../assets/images/favicon.png")}
          resizeMode="contain"
        />
        <Text className="text-3xl font-bold text-gray-800">Create Account</Text>
        <Text className="text-sm text-gray-600 mb-8">
          Find your dream home here
        </Text>
        <View className="flex-row gap-3 mb-4">
          <TextInput
            className="flex-1 border border-gray-300 rounded-xl py-2 px-4 text-xl"
            placeholder="First Name"
            placeholderTextColor={"#9CA3AF"}
            value={firstName}
            onChangeText={setFirstName}
          ></TextInput>

          <TextInput
            className="flex-1 border border-gray-300 rounded-xl py-2 px-4 text-xl"
            placeholder="Last Name"
            placeholderTextColor={"#9CA3AF"}
            value={lastName}
            onChangeText={setLastName}
          ></TextInput>
        </View>
        <TextInput
          className="border rounded-xl py-2 px-4 text-xl mb-4 border-gray-300"
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          placeholderTextColor={"#9CA3AF"}
        ></TextInput>

        <TextInput
          className="border rounded-xl py-2 px-4 text-xl mb-4 border-gray-300"
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor={"#9CA3AF"}
        ></TextInput>

        <TouchableOpacity className="bg-blue-600 py-4  justify-center items-center rounded-xl" onPress={async()=>{
            setIsLoading(true)
            let {error}= await signUp.password({
                emailAddress:email,
                password,
                firstName,
                lastName,
            })
            if(error){

                Alert.alert("Error",error.message)
                setIsLoading(false)
            }
            if(!error){
                await signUp.verifications.sendEmailCode();
            setShowOtp(true);
            setIsLoading(false);
            }
            

        }}>
          {isLoading ? (
            <ActivityIndicator color={"white"} />
          ) : (
            <Text className="text-xl font-bold text-white">Sign Up</Text>
          )}
        </TouchableOpacity>
        <Text className="text-lg text-center">Already have account? <Text className="text-blue-500" onPress={() => router.replace("/(auth)")}>
              Sign In
            </Text></Text>
      </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default signup;

const styles = StyleSheet.create({});
