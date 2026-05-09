import { StyleSheet, Text, View,Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Property } from '@/types'
import Ionicons from '@expo/vector-icons/Ionicons'
import { convertPrice } from './util'

const FeaturdCard = ({property}:{property:Property}) => {
    console.log(property)
  return (
    <TouchableOpacity className='bg-white rounded-xl overflow-hidden shadow-lg m-2 ml-0 border
     border-gray-200 relative' style={{width:350}}>


        <View className='bg-yellow-400 absolute top-2 left-2 rounded-md px-2 py-1 z-10 flex-row items-center gap-1'>
            <Text className='text-black font-bold text-transform: capitalize'>{property.type}</Text>
        </View>
        <Image source={{uri:property.images[0]}} 
        style={{width:350,height:200}}
        resizeMode='cover'
      
        />
        <View className='flex-row items-center justify-between mx-2'>

        <View>

        <Text className='font-bold text-xl py-1'>{property.title}</Text>
        <View className='gap-1/2 flex-row items-center mb-2'>
            <Ionicons name="location-outline" size={16} color="gray"></Ionicons>
            <Text className='text-gray-500 ml-2'>{property.address}</Text>
        </View>
        </View>
            <Text className='text-xl text-blue-500 font-bold'>{convertPrice(property.price)}</Text>
        </View>
       
        {/* <Text>{property.description}</Text> */}
    </TouchableOpacity>
  )
}

export default FeaturdCard

const styles = StyleSheet.create({})