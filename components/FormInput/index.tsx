import { Image, TextInput, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";

interface PropsFormInput {
  value: string
  onChangeText: (text: string) => void
  onPress: () => void
}

export function FormInput({ value, onChangeText, onPress }: PropsFormInput) {
  return (
    <View style={styles.container}>
      <TextInput style={styles.input} onChangeText={onChangeText}>{value}</TextInput>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Image source={require('../../assets/add.png')}/>
      </TouchableOpacity>
    </View>
  )
}