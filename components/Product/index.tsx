import { GestureResponderEvent, Image, Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";

interface PropsProduct {
  name: string,
  onRemove: () => void
}

export function Product({name, onRemove}: PropsProduct){
  return(
    <View style={styles.container}>
      <Text style={styles.text}>{name}</Text>
      <TouchableOpacity style={styles.button} onPress={onRemove}>
        <Image source={require('../../assets/trash.png')}/>
      </TouchableOpacity>
    </View>
  )
}