import { StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Ionicons from '@expo/vector-icons/Ionicons'
import { Property } from '@/types'
import { useLocalSearchParams } from 'expo-router'
import { useFilterStore } from '@/store/filterStore'

const search = () => {

    // const [s,setSearch]=useState("")

    const {openFilters}=useLocalSearchParams<{openFilters?: string}>();

    useEffect(()=>{
        if(openFilters=="true"){
            setShowFilters(true)
        }
    })
    const [results,setResults]=useState<Property[]>([])
    const [loading,setLoading]=useState(false)
   const [showFilters,setShowFilters]=useState(false)
   const {search, type, bedrooms, minPrice, maxPrice,setBedrooms,setMaxPrice,setMinPrice,setType,setSearch}=useFilterStore()
  return (
    <SafeAreaView className='px-6'>
        <Text className='text-3xl font-bold'>Find Property</Text>
        <View className='flex-row items-center gap-3 py-4'>

        <View className='flex-row flex-1 items-center gap-2 bg-white py-2 px-3 rounded-xl' style={{
                shadowColor: "#000",
                shadowOffset: {
                    width: 0,
                    height: 1,
                },
                shadowOpacity: 0.08,
                shadowRadius: 6,
                elevation:2
        }}>
            <Ionicons name='search' size={20} style={{color: 'gray'}}></Ionicons>
            <TextInput className='text-xl flex-1' value={search} onChangeText={setSearch} placeholder='Search property here' placeholderTextColor={"gray"}></TextInput>
            {
                search!=""&&
                <Ionicons name='close-circle' size={20} style={{color: 'gray'}} className='text-end'
                onPress={()=>setSearch("")}
                ></Ionicons>
            }
        </View>
        <View className='bg-white'
        style={{
                shadowColor: "#000",
                shadowOffset: {
                    width: 0,
                    height: 1,
                },
                shadowOpacity: 0.08,
                shadowRadius: 6,
                elevation:2,
                padding:10,
                borderRadius:10
        }}
        >

        <Ionicons name='options' size={20} style={{color: 'gray'}}></Ionicons>
        </View>

        </View>
    </SafeAreaView>
  )
}

export default search

const styles = StyleSheet.create({})