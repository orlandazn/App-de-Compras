import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView 
} from 'react-native';
import { Ionicons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';

interface ItemLista {
  id: string;
  nome: string;
  icone: string;
  tipo: 'MaterialCommunityIcons' | 'FontAwesome5';
}

export default function HomeScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [verSenha, setVerSenha] = useState(false);


  const [novoItem, setNovoItem] = useState('');
  const [lista, setLista] = useState<ItemLista[]>([
    { id: '1', nome: 'Arroz', icone: 'wheat', tipo: 'MaterialCommunityIcons' },
    { id: '2', nome: 'Feijão', icone: 'seedling', tipo: 'FontAwesome5' },
    { id: '3', nome: 'Pão', icone: 'bread-slice', tipo: 'FontAwesome5' },
    { id: '4', nome: 'Leite', icone: 'cup-water', tipo: 'MaterialCommunityIcons' },
    { id: '5', nome: 'Ovos', icone: 'egg', tipo: 'MaterialCommunityIcons' },
  ]);

  const deletarItem = (id: string) => {
    setLista(lista.filter(item => item.id !== id));
  };

  const adicionarItem = () => {
    if (novoItem.trim() === '') return;
    const novo: ItemLista = {
      id: Math.random().toString(),
      nome: novoItem,
      icone: 'shopping-basket',
      tipo: 'FontAwesome5'
    };
    setLista([...lista, novo]);
    setNovoItem('');
  };

  const renderIcon = (item: ItemLista) => {
    if (item.tipo === 'MaterialCommunityIcons') {

      return <MaterialCommunityIcons name={item.icone} size={24} color="#4A5568" />;
    }

    return <FontAwesome5 name={item.icone} size={20} color="#4A5568" />;
  };

  return (
    <SafeAreaView style={styles.containerExterior}>
      <ScrollView contentContainerStyle={styles.scrollContainer} horizontal={true} showsHorizontalScrollIndicator={true}>
        
        <View style={styles.mockupTela}>
          <View style={[styles.cardTela, styles.telaLoginBackground]}>
            
            <View style={styles.iconeSuperiorContainerLogin}>
              <Ionicons name="cart" size={40} color="#FFFFFF" />
            </View>

            <Text style={styles.tituloLogin}>Bem-Vindo!</Text>

            <View style={styles.containerSubtitulo}>
              <View style={styles.barraVerde} />
              <View style={styles.textosSubtituloContainer}>
                <Text style={styles.textoSubtituloEsquerda}>Conheça o App que te ajuda em horas como essa</Text>
                <Text style={styles.textoSubtituloDireita}>Comece a organizar suas compras de forma simples!</Text>
              </View>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.labelInput}>Digite seu Email</Text>
              <TextInput 
                style={styles.input} 
                placeholder="Seu e-mail..." 
                placeholderTextColor="#A0AEC0"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.labelInput}>Digite a sua senha</Text>
              <View style={styles.inputSenhaWrapper}>
                <TextInput 
                  style={styles.inputSenha} 
                  placeholder="Sua senha..." 
                  placeholderTextColor="#A0AEC0"
                  secureTextEntry={!verSenha}
                  value={senha}
                  onChangeText={setSenha}
                />
                <TouchableOpacity onPress={() => setVerSenha(!verSenha)}>
                  <Ionicons name={verSenha ? "eye-off-outline" : "eye-outline"} size={20} color="#2B4C7E" />
                </TouchableOpacity>
              </View>
              <TouchableOpacity>
                <Text style={styles.esqueceuSenha}>Esqueci minha senha</Text>
              </TouchableOpacity>
            </View>

            {/* Botão Entrar */}
            <TouchableOpacity style={styles.botaoEntrar}>
              <Text style={styles.textoBotaoEntrar}>Entrar</Text>
            </TouchableOpacity>

            {/* Rodapé Cadastro */}
            <View style={styles.containerCadastro}>
              <Text style={styles.textoNaoTemConta}>Não tem uma conta?</Text>
              <TouchableOpacity style={styles.botaoCadastrese}>
                <Text style={styles.textoBotaoCadastrese}>Cadastre-se</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>

        <View style={styles.mockupTela}>
          <View style={[styles.cardTela, styles.telaListaBackground]}>
            
            <View style={styles.iconeSuperiorContainerLista}>
              <FontAwesome5 name="shopping-bag" size={32} color="#2B4C7E" />
            </View>

            <Text style={styles.tituloLista}>Minha Lista de Compras</Text>

            <View style={styles.containerAdicionarItem}>
              <TextInput 
                style={styles.inputAdicionar} 
                placeholder="Digite o produto desejado..." 
                placeholderTextColor="#A0AEC0"
                value={novoItem}
                onChangeText={setNovoItem}
              />
              <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarItem}>
                <Ionicons name="add" size={24} color="#2B4C7E" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.scrollLista} showsVerticalScrollIndicator={false}>
              {lista.map((item) => (
                <View key={item.id} style={styles.itemCard}>
                  <View style={styles.itemEsquerda}>
                    <View style={styles.iconeItemContainer}>
                      {renderIcon(item)}
                    </View>
                    <Text style={styles.nomeItem}>{item.nome}</Text>
                  </View>
                  <TouchableOpacity onPress={() => deletarItem(item.id)}>
                    <Ionicons name="trash" size={20} color="#E53E3E" />
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>

          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  containerExterior: {
    flex: 1,
    backgroundColor: '#121212', 
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContainer: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    flexDirection: 'row',
    gap: 30, 
  },
  mockupTela: {
    width: 380,
    height: 760,
    borderRadius: 40,
    backgroundColor: '#000', 
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  cardTela: {
    flex: 1,
    borderRadius: 32,
    padding: 24,
    alignItems: 'center',
  },
  telaLoginBackground: {
    backgroundColor: '#FFFFFF',
  },
  telaListaBackground: {
    backgroundColor: '#365486', 
  },
  iconeSuperiorContainerLogin: {
    width: 130,
    height: 70,
    backgroundColor: '#365486',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  tituloLogin: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2B4C7E',
    marginTop: 20,
    marginBottom: 20,
  },
  containerSubtitulo: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 30,
    alignItems: 'center',
  },
  barraVerde: {
    width: 4,
    height: '90%',
    backgroundColor: '#7DBE14',
    borderRadius: 2,
    marginRight: 8,
  },
  textosSubtituloContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  textoSubtituloEsquerda: {
    flex: 1,
    fontSize: 11,
    color: '#718096',
    fontWeight: '600',
    paddingRight: 4,
  },
  textoSubtituloDireita: {
    flex: 1,
    fontSize: 11,
    color: '#718096',
    fontWeight: '600',
    paddingLeft: 4,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 16,
  },
  labelInput: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#2B4C7E',
    marginBottom: 6,
  },
  input: {
    width: '100%',
    height: 48,
    borderWidth: 2,
    borderColor: '#2B4C7E',
    borderRadius: 12,
    paddingHorizontal: 12,
    color: '#2B4C7E',
    fontSize: 14,
  },
  inputSenhaWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 48,
    borderWidth: 2,
    borderColor: '#2B4C7E',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  inputSenha: {
    flex: 1,
    height: '100%',
    color: '#2B4C7E',
    fontSize: 14,
  },
  esqueceuSenha: {
    textAlign: 'right',
    fontSize: 11,
    color: '#2B4C7E',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    marginTop: 4,
  },
  botaoEntrar: {
    width: '100%',
    height: 52,
    borderWidth: 2,
    borderColor: '#7DBE14',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    backgroundColor: '#FFFFFF',
  },
  textoBotaoEntrar: {
    color: '#2B4C7E',
    fontSize: 16,
    fontWeight: 'bold',
  },
  containerCadastro: {
    position: 'absolute',
    bottom: 25,
    alignItems: 'center',
  },
  textoNaoTemConta: {
    fontSize: 12,
    color: '#2B4C7E',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    marginBottom: 8,
  },
  botaoCadastrese: {
    paddingHorizontal: 32,
    paddingVertical: 10,
    borderWidth: 2,
    borderColor: '#7DBE14',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  textoBotaoCadastrese: {
    color: '#2B4C7E',
    fontSize: 14,
    fontWeight: 'bold',
  },
  iconeSuperiorContainerLista: {
    width: 130,
    height: 70,
    backgroundColor: '#EBF4FF',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  tituloLista: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 25,
    marginBottom: 20,
    textAlign: 'center',
  },
  containerAdicionarItem: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginBottom: 20,
  },
  inputAdicionar: {
    flex: 1,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#2B4C7E',
  },
  botaoAdicionar: {
    width: 48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#7DBE14',
  },
  scrollLista: {
    width: '100%',
    flex: 1,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#EBEFF5',
    width: '100%',
    height: 60,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  itemEsquerda: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  iconeItemContainer: {
    width: 30,
    alignItems: 'center',
  },
  nomeItem: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2B4C7E',
  },
});