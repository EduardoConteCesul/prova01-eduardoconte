import { useState } from "react";
import { FlatList, Text, View } from "react-native";
import { FormInput } from "../../components/FormInput";
import { Product } from "../../components/Product";
import { styles } from "./styles";

export function Home() {

  const [newProduct, setNewProduct] = useState("")
  const [products, setProducts] = useState<string[]>([])

  function handleAddItemList() {
    setProducts([...products, newProduct])
    setNewProduct("")
  }

  function handleRemoveItem(item: string) {
    setProducts(products.filter(product => item != product))
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Lista de Tarefas</Text>
      <Text style={styles.textHeader}>Adicione suas atividades a lista de tarefas</Text>

      <FormInput value={newProduct} onChangeText={setNewProduct} onPress={handleAddItemList} />

      <Text style={styles.subTitle}>Tarefas Pendentes</Text>

      <FlatList
        style={styles.flatList}
        data={products}
        renderItem={({ item }) => <Product name={item} onRemove={() => handleRemoveItem(item)} />}
        ListEmptyComponent={
          <Text style={styles.textEmptyList}>Realizou todas as tarefas? Adicione tarefas a sua lista de pendências.</Text>
        }
        centerContent
      />
    </View>
  )
}