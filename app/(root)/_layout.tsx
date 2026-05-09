import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useAuth } from '@clerk/expo';
import { Redirect, Slot } from 'expo-router';
import useUserSync from '@/hooks/useUserSync';

const _layout = () => {

  const {isSignedIn,isLoaded} = useAuth();
  useUserSync();
  
  if(!isLoaded) return null;
  if(!isSignedIn) return <Redirect href="/(auth)" />;
  return (
    <Slot/>
  )
}

export default _layout

const styles = StyleSheet.create({})