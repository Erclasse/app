import React, { useState, useEffect, Component } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  SafeAreaView,
  Linking,
  Alert,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFonts, MontserratAlternates_600SemiBold, MontserratAlternates_700Bold } from "@expo-google-fonts/montserrat-alternates";
import Entypo from '@expo/vector-icons/Entypo';
import { useNavigation } from "@react-navigation/native";

interface Specialist {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  schedule: string;
  image: string;
  phone: string;
}

export default function EspecialistasScreen() {
  const [specialists, setSpecialists] = useState<Specialist[]>([]);
  const [loading, setLoading] = useState(true);

  const [fontsLoaded] = useFonts({
    MontserratAlternates_600SemiBold,
    MontserratAlternates_700Bold,
  });

  useEffect(() => {
    fetchSpecialists();
  }, []);

  const fetchSpecialists = async () => {
    try {
      const response = await fetch("https://randomuser.me/api/?results=10&nat=br");
      const data = await response.json();

      const formattedSpecialists: Specialist[] = data.results.map((user: any, index: number) => ({
        id: index + 1,
        name: `${user.name.first} ${user.name.last}`,
        specialty: getRandomSpecialty(),
        rating: Math.floor(Math.random() * 2) + 4, 
        schedule: "10:00 AM - 2:00 PM",
        image: user.picture.large,
        phone: user.phone.replace(/[^0-9]/g, ""), 
      }));

      setSpecialists(formattedSpecialists);
    } catch (error) {
      console.error("Erro ao buscar especialistas:", error);
    } finally {
      setLoading(false);
    }
  };

  const navigation = useNavigation<any>();

  const getRandomSpecialty = () => {
    const specialties = [
      "Yoga Trainer",
      "Pilates Instructor",
      "Physical Therapist",
      "Nutrition Coach",
      "Fitness Trainer",
      "Physiotherapist",
    ];
    return specialties[Math.floor(Math.random() * specialties.length)];
  };

  const openWhatsApp = async (phone: string, name: string) => {
    try {
      const phoneNumber = phone.startsWith("55") ? phone : `55${phone}`;
      const message = encodeURIComponent(`Olá ${name}, gostaria de agendar uma consulta.`);
      const whatsappURL = `whatsapp://send?phone=${phoneNumber}&text=${message}`;

      const supported = await Linking.canOpenURL(whatsappURL);
      
      if (supported) {
        await Linking.openURL(whatsappURL);
      } else {
        Alert.alert("Erro", "WhatsApp não está instalado no seu dispositivo");
      }
    } catch (error) {
      Alert.alert("Erro", "Não foi possível abrir o WhatsApp");
    }
  };

  const renderStars = (rating: number) => {
    return (
      <View style={styles.starsContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <MaterialCommunityIcons
            key={star}
            name="star"
            size={16}
            color={star <= rating ? "#FFD700" : "#E0E0E0"}
          />
        ))}
      </View>
    );
  };

  const renderSpecialist = ({ item }: { item: Specialist }) => (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.image} />
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.specialty}>{item.specialty}</Text>
          {renderStars(item.rating)}
          <View style={styles.scheduleContainer}>
            <MaterialCommunityIcons name="clock-outline" size={14} color="#7A8A99" />
            <Text style={styles.schedule}>{item.schedule}</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => openWhatsApp(item.phone, item.name)}
        >
          <Text style={styles.profileButtonText}>Enviar uma mensagem</Text>
          <MaterialCommunityIcons name="chevron-right" size={20} color="#5A9DBD" />
        </TouchableOpacity>
      </View>
    </View>
  );

  if (!fontsLoaded || loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4B779B" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Entypo name="chevron-left" size={35} color="#5A9DBD" />
        </TouchableOpacity>
        <Text style={styles.title}>Especialistas</Text>
        <Text style={styles.subtitle}>Encontre o profissional ideal para você</Text>
      </View>

      <FlatList
        data={specialists}
        renderItem={renderSpecialist}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffffff",
    paddingTop: 70,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F7FA",
  },

  backButton: {
    marginLeft: -5,
    marginBottom: 15
  },

  header: {
    paddingHorizontal: 30,
    paddingTop: 10,
    paddingBottom: 30,
    backgroundColor: "#FFFFFF",
  },
    title: {
    fontSize: 24,
    fontFamily: "MontserratAlternates_700Bold",
    color: "#588FB3",
    textAlign: "center",
    },

    subtitle: {
    top: 10,
    fontSize: 14,
    fontFamily: "MontserratAlternates_600SemiBold",
    color: "#7A8A99",
  },
  listContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    flexDirection: "row",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  imageContainer: {
    width: 70,
    height: 70,
    borderRadius: 15,
    overflow: "hidden",
    marginRight: 15,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  contentContainer: {
    flex: 1,
    justifyContent: "space-between",
  },
  infoContainer: {
    marginBottom: 8,        
  },
  name: {
    fontSize: 16,
    fontFamily: "MontserratAlternates_700Bold",
    color: "#2C3E50",
    marginBottom: 2,
  },
  specialty: {
    fontSize: 13,
    fontFamily: "MontserratAlternates_600SemiBold",
    color: "#5A9DBD",
    marginBottom: 6,
  },
  starsContainer: {
    flexDirection: "row",
    marginBottom: 6,
  },
  scheduleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  schedule: {
    fontSize: 12,
    fontFamily: "MontserratAlternates_600SemiBold",
    color: "#7A8A99",
  },
  profileButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    alignSelf: "flex-start",
  },
  profileButtonText: {
    fontSize: 13,
    fontFamily: "MontserratAlternates_600SemiBold",
    color: "#5A9DBD",
    marginRight: 4,
  },
});