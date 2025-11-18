import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";
import { Entypo } from "@expo/vector-icons";
import {
  useFonts,
  MontserratAlternates_700Bold,
} from "@expo-google-fonts/montserrat-alternates";
import {
  Montserrat_400Regular,
  Montserrat_600SemiBold,
} from "@expo-google-fonts/montserrat";

export default function TermsScreen() {
  const [fontsLoaded] = useFonts({
    MontserratAlternates_700Bold,
    Montserrat_400Regular,
    Montserrat_600SemiBold,
  });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      {/* Botão de voltar */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Entypo name="chevron-left" size={35} color="#5B9AAE" />
      </TouchableOpacity>

      <Text style={styles.title}>Termos{"\n"}de Uso</Text>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Text style={styles.text}>
            Estes Termos de Uso regulam o acesso e a utilização do aplicativo
            Erclass School Health. Ao utilizar nossos serviços, você declara que
            leu, compreendeu e concorda integralmente com as condições aqui
            estabelecidas.
            {"\n\n"}
            {"\n"}
            <Text style={styles.subtitle}>1. Finalidade da Plataforma</Text>
            {"\n"}
            O aplicativo Erclass School Health tem como objetivo promover a
            ergonomia escolar, oferecendo ferramentas que auxiliam na avaliação
            de ambientes educacionais, conscientização sobre saúde postural,
            acesso a informações relevantes e interação com conteúdos
            educativos.
            {"\n\n"}
            {"\n"}
            <Text style={styles.subtitle}>2. Uso Permitido</Text>
            {"\n"}
            O usuário concorda em utilizar o aplicativo de forma ética,
            responsável e dentro da legislação vigente. É proibido:
            {"\n"}• Utilizar o sistema para fins ilícitos;
            {"\n"}• Modificar, copiar ou distribuir o conteúdo sem autorização;
            {"\n"}• Interferir no funcionamento do aplicativo ou tentar acessar
            áreas restritas;
            {"\n"}• Praticar atos que violem direitos de outros usuários ou da
            plataforma.
            {"\n\n"}
            {"\n"}
            <Text style={styles.subtitle}>3. Cadastro e Responsabilidades</Text>
            {"\n"}
            Ao criar uma conta, o usuário se compromete a fornecer informações
            verdadeiras, atualizadas e completas. O usuário é responsável por:
            {"\n"}• Manter a confidencialidade de seus dados de acesso;
            {"\n"}• Notificar imediatamente a plataforma sobre uso indevido;
            {"\n"}• Utilizar o aplicativo conforme as diretrizes fornecidas.
            {"\n\n"}
            {"\n"}
            <Text style={styles.subtitle}>4. Propriedade Intelectual</Text>
            {"\n"}
            Todos os elementos do aplicativo — incluindo textos, imagens,
            recursos, design, marca e funcionalidades — são de propriedade da
            Erclass School Health. Qualquer reprodução não autorizada é
            proibida.
            {"\n\n"}
            {"\n"}
            <Text style={styles.subtitle}>5. Modificações no Serviço</Text>
            {"\n"}
            A Erclass poderá atualizar, modificar ou interromper o aplicativo a
            qualquer momento, visando melhorias, segurança ou adequação às
            necessidades do projeto. Sempre que possível, os usuários serão
            informados sobre mudanças significativas.
            {"\n\n"}
            {"\n"}
            <Text style={styles.subtitle}>6. Limitação de Responsabilidade</Text>
            {"\n"}
            A plataforma não se responsabiliza por:
            {"\n"}• Danos causados por mau uso do sistema;
            {"\n"}• Problemas decorrentes de conexão à internet do usuário;
            {"\n"}• Falhas provenientes de serviços de terceiros integrados;
            {"\n"}• Interpretação incorreta das informações fornecidas.
            {"\n\n"}
            {"\n"}
            <Text style={styles.subtitle}>7. Privacidade e Proteção de Dados</Text>
            {"\n"}
            O uso do aplicativo está sujeito à Política de Privacidade, onde é
            explicado como os dados são coletados, utilizados e protegidos.
            Recomenda-se sua leitura cuidadosa.
            {"\n\n"}
            {"\n"}
            <Text style={styles.subtitle}>8. Rescisão e Suspensão</Text>
            {"\n"}
            A Erclass poderá suspender ou encerrar o acesso do usuário caso
            identifique uso inadequado, violação dos Termos ou atividades
            suspeitas.
            {"\n\n"}
            {"\n"}
            <Text style={styles.subtitle}>9. Alterações destes Termos</Text>
            {"\n"}
            Estes Termos podem ser atualizados periodicamente. A versão mais
            recente estará sempre disponível no aplicativo. O uso contínuo após
            alterações implica aceitação automática.
            {"\n\n"}
            {"\n"}
            <Text style={styles.subtitle}>10. Contato</Text>
            {"\n"}
            Para dúvidas, sugestões ou solicitações, o usuário pode entrar em
            contato pelo e-mail oficial da plataforma.
            {"\n\n"}
            Estes Termos de Uso visam garantir uma experiência segura, ética e
            transparente dentro da Erclass School Health. Obrigado por utilizar
            nosso aplicativo.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 90,
    paddingHorizontal: 20,
  },
  backButton: {
    position: "absolute",
    top: 90,
    left: 20,
  },
  title: {
    textAlign: "center",
    fontSize: 26,
    color: "#5B9AAE",
    fontFamily: "MontserratAlternates_700Bold",
    marginBottom: 20,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  card: {
    backgroundColor: "#F3F3F3",
    borderRadius: 20,
    padding: 20,
  },
  text: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
    fontFamily: "Montserrat_400Regular",
  },
  subtitle: {
    fontFamily: "Montserrat_600SemiBold",
    fontSize: 17,
    color: "#5B9AAE",
  },
});
