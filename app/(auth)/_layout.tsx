import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useAuth } from '@clerk/expo'
import { Redirect, Stack } from 'expo-router'

const Authlayout = () => {
    const {isSignedIn,isLoaded} = useAuth();
    if(!isLoaded) return null;
    if(isSignedIn) return <Redirect href="/(root)/(tabs)" />;
  return <Stack initialRouteName='index' screenOptions={{
    headerShown:false
  }}/>
}

export default Authlayout

const styles = StyleSheet.create({})