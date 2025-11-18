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

export default function PrivacyScreen() {
  const [fontsLoaded] = useFonts({
    MontserratAlternates_700Bold,
    Montserrat_400Regular,
    Montserrat_600SemiBold,
  });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Entypo name="chevron-left" size={35} color="#5B9AAE" />
      </TouchableOpacity>

      <Text style={styles.title}>Políticas{"\n"}de Privacidade</Text>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Text style={styles.text}>
            Todos os termos definidos nesta Política de Privacidade terão o
            significado atribuído a eles nos Termos de Serviço, a menos que
            expressamente disposto aqui em contrário. {"\n\n"}
            A Erclass School Health é um projeto independente, conduzido por
            estudantes com o objetivo de desenvolver soluções digitais voltadas
            à educação e ao bem-estar em ambientes escolares, e entre eles tem
            como um de seus pilares institucionais o respeito à privacidade e à
            proteção dos dados pessoais de todos os indivíduos que com ela se
            relacionam. {"\n\n"}
            Com a crescente digitalização das relações educacionais e o
            constante aprimoramento de nossos serviços, reconhecemos a
            importância de tratar os dados pessoais com responsabilidade, ética
            e em plena conformidade com a legislação vigente. Por isso, esta
            Política de Privacidade foi elaborada com base na Lei nº
            13.709/2018 – LGPD, além de observar os princípios do Marco Civil da
            Internet e, quando aplicável, do Código de Defesa do Consumidor.
            {"\n\n"}
            Este documento tem como finalidade informar, de forma clara e
            transparente, como a Erclass realiza o tratamento de dados pessoais
            em suas plataformas digitais, aplicativos e demais meios de
            interação.
          </Text>

          <Text style={styles.subtitle}>Aplicação da Política</Text>
          <Text style={styles.text}>
            Esta política aplica-se a todos os usuários e visitantes que
            interajam com os ambientes físicos ou digitais da Erclass, incluindo
            estudantes, responsáveis, educadores, colaboradores, parceiros e
            fornecedores. {"\n\n"}
            Ela poderá ser modificada a qualquer momento. Alterações
            substanciais serão comunicadas por nossos canais oficiais. Ao
            utilizar nossos serviços, o usuário reconhece e concorda com estes
            termos.
          </Text>

          <Text style={styles.subtitle}>Coleta de Dados Pessoais</Text>
          <Text style={styles.text}>
            A coleta de dados ocorre de forma transparente e necessária para o
            funcionamento da plataforma.
            {"\n\n"}• Cadastro realizado pelo usuário: nome, e-mail e nome de
            usuário.
            {"\n"}• Registro automático: desempenho, tempo de uso, progresso.
            {"\n"}• Envio voluntário: formulários, mensagens e contato direto.
            {"\n\n"}
            Não coletamos dados sensíveis sem consentimento expresso, e nunca de
            forma oculta ou ilícita.
          </Text>

          <Text style={styles.subtitle}>Origem dos Dados Pessoais</Text>
          <Text style={styles.text}>
            Os dados podem ser obtidos de:
            {"\n\n"}• Informações fornecidas diretamente pelo usuário.
            {"\n"}• Informações coletadas automaticamente durante o uso.
            {"\n"}• Dados recebidos de parceiros confiáveis, sempre de forma
            legal.
          </Text>

          <Text style={styles.subtitle}>Dados Pessoais Processados</Text>
          <Text style={styles.text}>
            Durante a experiência na plataforma, podemos coletar:
            {"\n\n"}• Nome completo {"\n"}• Nome de usuário {"\n"}• E-mail
            {"\n"}• Pontuações, rankings e progresso {"\n"}• Tempo de uso e
            atividades {"\n"}• IP e dados técnicos
            {"\n\n"}
            Não tratamos dados sensíveis, salvo com consentimento explícito.
          </Text>

          <Text style={styles.subtitle}>
            Finalidades do Tratamento e Bases Legais
          </Text>
          <Text style={styles.text}>
            Os dados são usados para:
            {"\n\n"}• Acesso e autenticação do usuário {"\n"}• Personalização da
            experiência {"\n"}• Elaboração de rankings e métricas {"\n"}• Envio
            de avisos e notificações {"\n"}• Segurança da plataforma {"\n"}•
            Divulgação institucional (sem uso indevido de dados pessoais) {"\n"}
            • Cumprimento de obrigações legais
            {"\n\n"}
            As bases legais incluem: consentimento, execução de contrato,
            interesse legítimo e obrigação legal.
          </Text>

          <Text style={styles.subtitle}>
            Período de Armazenamento e Conservação
          </Text>
          <Text style={styles.text}>
            Os dados são armazenados apenas pelo tempo necessário para cumprir
            suas finalidades. Após esse período, podem ser eliminados ou
            anonimizados de forma segura.
          </Text>

          <Text style={styles.subtitle}>Compartilhamento de Dados</Text>
          <Text style={styles.text}>
            O compartilhamento ocorre apenas quando necessário, com:
            {"\n\n"}• Prestadores de serviços e parceiros {"\n"}• Autoridades
            públicas, quando exigido por lei
            {"\n\n"}
            Garantimos contratos rigorosos, confidencialidade e total segurança
            nesse processo.
          </Text>

          <Text style={styles.subtitle}>Segurança da Informação</Text>
          <Text style={styles.text}>
            Adotamos medidas como criptografia, controle de acesso, auditorias,
            backups e monitoramento contra acessos não autorizados.
          </Text>

          <Text style={styles.subtitle}>Cookies e Tecnologias Semelhantes</Text>
          <Text style={styles.text}>
            Caso utilizados, servem para melhorar a experiência do usuário.
            Podem ser gerenciados ou recusados nas configurações.
          </Text>

          <Text style={styles.subtitle}>Canais de Comunicação</Text>
          <Text style={styles.text}>
            Para dúvidas, solicitações ou exercício dos direitos previstos na
            LGPD, o usuário pode entrar em contato pelos canais oficiais da
            Erclass.
          </Text>

          <Text style={styles.subtitle}>Atualizações da Política</Text>
          <Text style={styles.text}>
            A política pode ser alterada a qualquer momento, com comunicação aos
            usuários em caso de mudanças relevantes.
          </Text>

          <Text style={styles.subtitle}>Disposições Finais</Text>
          <Text style={styles.text}>
            Esta política está alinhada à LGPD e outras normas aplicáveis. O
            usuário pode apresentar reclamações à autoridade de proteção de
            dados sempre que necessário.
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
    paddingBottom: 60,
  },
  card: {
    backgroundColor: "#F3F3F3",
    borderRadius: 20,
    padding: 20,
  },
  subtitle: {
    fontSize: 18,
    color: "#5B9AAE",
    marginTop: 20,
    marginBottom: 5,
    fontFamily: "Montserrat_600SemiBold",
  },
  text: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
    fontFamily: "Montserrat_400Regular",
  },
});
