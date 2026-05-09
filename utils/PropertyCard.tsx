import { StyleSheet, Text, View ,Image, TouchableOpacity} from 'react-native'
import React from 'react'
import { Property } from '@/types'
import Ionicons from '@expo/vector-icons/Ionicons'
import { convertPrice } from './util'

const PropertyCard = ({property,saved,unSaved}:{property:Property,saved:boolean,unSaved:()=>void}) => {
  return (
    <TouchableOpacity className='flex-row bg-white rounded-xl border border-gray-200 relative overflow-hidden mb-3'>
        <Ionicons name={saved?"heart":"heart-outline"} size={18} onPress={unSaved} className='absolute right-2 top-2'></Ionicons>
      <Image source={{uri:property.images[0]}} style={{width:100,height:90}} resizeMode='cover'></Image>
      <View className='flex-1 px-2 py-1 gap-1'>
        <Text className='text-lg font-bold'>{property.title}</Text>
        <Text className='text-gray-800 font-semibold'><Ionicons name="location-outline"></Ionicons> {property.city}</Text>
        <View className='mt-1 flex-row items-center'>

        <Text className='text-lg font-bold text-blue-600'>{convertPrice(property.price)}</Text>
        <View className='ml-auto flex-row gap-2 items-center'>
            <Text><Ionicons name='bed-outline' size={15}></Ionicons> {property.bedrooms}</Text>
            <Text className='text-lg'><Ionicons name='water-outline' size={15}></Ionicons> {property.bathrooms}</Text>
        </View>
        </View>
      </View>
    </TouchableOpacity>
  )
}

export default PropertyCard

const styles = StyleSheet.create({})