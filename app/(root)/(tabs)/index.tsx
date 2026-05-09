import React, { useCallback, useEffect, useState } from 'react'
import { Image, Text, TouchableOpacity, View,FlatList } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Ionicons from '@expo/vector-icons/Ionicons'
import { router } from 'expo-router'
import { Property } from '@/types'
import { useSupabase } from '@/lib/useSupabase'
// import { FlatList } from 'react-native-reanimated/lib/typescript/Animated'
import FeaturdCard from '@/utils/FeaturdCard'
import PropertyCard from '@/utils/PropertyCard'

const Index = () => {

  let [loading,setLoading]=useState(false)
  let [featured,setFeatured]=useState<Property[]>([])
  let [recommended,setRecommended]=useState<Property[]>([])
  let base=useSupabase()
 const dataFetcher=async()=>{
    setLoading(true)
    let {data}=await base.from("properties").select("*").eq("is_featured",true)
    if(data){
      setFeatured(data)
    }
    let dat1=await base.from("properties").select("*").eq("is_featured",false)
    if(dat1.data){
      setRecommended(dat1.data)
    }
    console.log(data)
    setLoading(false)
  }

  useEffect(()=>{
    dataFetcher()
  }, [1])

  return (
    <SafeAreaView className='px-6'>
      {/*Header*/}
      <View className='flex-row justify-between py-4'>

      <Image source={require("../../../assets/images/favicon.png")}></Image>
      <View>
        <Text className='text-xl'>
          Good Morning &#128075; 
        </Text>
        <Text className='text-lg text-end'>Dummy</Text>
      </View>
      </View>
      {/*Search*/}
      <TouchableOpacity className='flex-row gap-2 py-3 items-center bg-gray-100 px-3 rounded-xl'
      onPress={()=>{
        router.push("/(root)/(tabs)/search")
      }}
      >
        <Ionicons name="search-outline" size={20} color="gray"></Ionicons>
        <Text className='text-gray-500 text-lg'>Search Here</Text>
      </TouchableOpacity>

      {/*Featured*/}
      <Text className='text-2xl font-bold mt-4 mb-2'>Featured</Text>
      <FlatList
        data={featured}
        horizontal
        keyExtractor={(items)=>items.id}
        renderItem={({item})=>{
          return <FeaturdCard
          property={item}
          ></FeaturdCard>
        }}
      ></FlatList>
      <Text className='text-2xl font-bold pt-2 pb-3'>
        Recommended
      </Text>
      <FlatList
      data={recommended}
      keyExtractor={(item)=>item.id}
      renderItem={({item})=>{
        return <PropertyCard
        property={item}
        saved={false}
        unSaved={()=>{}}
        ></PropertyCard>
      }}
      >

      </FlatList>


    </SafeAreaView>
  )
}

export default Index