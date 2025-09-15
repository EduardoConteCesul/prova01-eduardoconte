import { Text, View } from "react-native";
import { styles } from "./styles";
import { FormInput } from "../../components/FormInput";

export function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Tarefas</Text>
      <Text style={styles.text}>Adicione suas atividades a lista de tarefas</Text>
      <FormInput />
    </View>
  )
}