import { useAuth } from '@clerk/expo'
import { Text, View } from 'react-native'

export default function SettingsScreen() {
 
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text className='text-3xl font-bold'>Settings</Text>
      
    </View>
  )
}
