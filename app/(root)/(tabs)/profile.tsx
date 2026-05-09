import { StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useAuth } from '@clerk/expo'
import { Redirect, router } from 'expo-router'

const profile = () => {
   const {signOut}=useAuth()
  return (
    <SafeAreaView className='flex-1 h-full w-full'>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text className='text-black'>Profile</Text>    
        <TouchableOpacity onPress={async()=>{
            await signOut()
          router.replace("/(auth)")
        }} className="bg-red-500 px-4 py-2 rounded-md mt-4">
            <Text className="text-white">Sign Out</Text>
        </TouchableOpacity>
        </View>
    </SafeAreaView>
  )
}

export default profile

const styles = StyleSheet.create({})