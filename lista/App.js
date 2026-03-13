import { useState } from 'react';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {

  // =====================================================
  // 1. ESTADOS (A Memória do App)
  // =====================================================

  const [novaTarefa, setNovaTarefa] = useState('');
  const [listaTarefas, setListaTarefas] = useState([]);

  // =====================================================
  // 2. FUNÇÕES DE MANIPULAÇÃO (A Lógica)
  // =====================================================

  const adicionarTarefa = () => {

    if (novaTarefa.trim() === '') return;

    const tarefaObjeto = {
      id: String(Date.now()),
      texto: novaTarefa
    };

    setListaTarefas([...listaTarefas, tarefaObjeto]);

    setNovaTarefa('');
  };

  // Função para remover tarefa
  const removerTarefa = (id) => {
    const novaLista = listaTarefas.filter(tarefa => tarefa.id !== id);
    setListaTarefas(novaLista);
  };

  // ===================================================
  // 3. O VISUAL
  // ==================================================

  return (
    <View style={styles.container}>
      <StatusBar />

      <Text style={styles.titulo}>Minhas Tarefas</Text>

      {/* ÁREA DE INPUT E BOTÃO */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="O que vamos fazer hoje?"
          value={novaTarefa}
          onChangeText={setNovaTarefa}
        />

        <TouchableOpacity
          style={styles.botaoAdicionar}
          onPress={adicionarTarefa}
        >
          <Text style={styles.textoBotaoAdicionar}>+</Text>
        </TouchableOpacity>
      </View>

      {/* A ESTRELA DA AULA: FLATLIST */}
      <FlatList
        data={listaTarefas}

        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (
          <View style={styles.itemLista}>
            <Text style={styles.textoItem}>{item.texto}</Text>

            {/* Botão de remover */}
            <TouchableOpacity
              style={styles.botaoRemover}
              onPress={() => removerTarefa(item.id)}
            >
              <Text style={styles.textoBotaoRemover}>X</Text>
            </TouchableOpacity>
          </View>
        )}

        // Bônus UX
        ListEmptyComponent={() => (
          <Text style={styles.textoVazio}>
            Nenhuma tarefa por aqui. Você está livre! 🏖️
          </Text>
        )}
      />
    </View>
  );
}

// ===================================================
// 4. ESTILOS (O CSS do React Native)
// ===================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
  },

  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },

  input: {
    flex: 1,
    height: 50,
    backgroundColor: "#FFF",
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#DDD",
  },

  botaoAdicionar: {
    width: 50,
    height: 50,
    backgroundColor: "#f00707",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
 textoBotaoAdicionar: {
  color: "#FFF",
  fontSize: 24,
  fontWeight: "bold",
},

itemLista: {
  flexDirection: "row",
  backgroundColor: "#FFF",
  padding: 15,
  borderRadius: 8,
  marginBottom: 10,
  alignItems: "center",
  justifyContent: "space-between",

  elevation: 2, 
  shadowColor: "#000", 
  shadowOpacity: 0.1,
  shadowOffset: { width: 0, height: 2 },
},

textoItem: {
  fontSize: 16,
  color: "#333",
  flex: 1, 
},

botaoRemover: {
  backgroundColor: "#FF3B30",
  width: 30,
  height: 30,
  borderRadius: 15,
  justifyContent: 'center',
  alignItems: 'center',
},
textoBotaoRemover: {
  color: '#fff',
  fontWeight: 'bold',
},
textoVazio: {
  textAlign: 'center',
  color: '#888',
  fontSize: 16,
  marginTop: 30,
}
});