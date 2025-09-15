import { Image, TextInput, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";

export function FormInput() {
  return (
    <View style={styles.container}>
      <TextInput style={styles.input}>Teste</TextInput>
      <TouchableOpacity style={styles.button}>
        <Image source={require('../../assets/add.png')}/>
      </TouchableOpacity>
    </View>
  )
}