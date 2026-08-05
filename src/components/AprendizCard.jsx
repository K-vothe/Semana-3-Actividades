import { View, Alert } from "react-native";
import {
  Avatar,
  Button,
  Card,
  ProgressBar,
  Text,
} from "react-native-paper";

export default function AprendizCard({
  nombre,
  programa,
  ficha,
  progreso,
  imagen,
}) {
  return (
    <Card
      style={{
        margin: 15,
        borderRadius: 15,
        paddingVertical: 15,
        elevation: 5,
      }}
    >
      <View
        style={{
          alignItems: "center",
          marginBottom: 15,
        }}
      >
        <Avatar.Image
          size={90}
          source={{ uri: imagen }}
        />
      </View>

      <Card.Content>
        <Text
          variant="titleLarge"
          style={{
            textAlign: "center",
            fontWeight: "bold",
            marginBottom: 10,
          }}
        >
          {nombre}
        </Text>

        <Text style={{ marginBottom: 5 }}>
          Programa: {programa}
        </Text>

        <Text style={{ marginBottom: 15 }}>
          Ficha: {ficha}
        </Text>

        <Text
          style={{
            fontWeight: "bold",
            marginBottom: 8,
          }}
        >
          Avance etapa lectiva
        </Text>

        <ProgressBar
  progress={progreso}
  color="#4CAF50"
  style={{
    height: 8,
    borderRadius: 8,
  }}
/>
      </Card.Content>

     <Card.Actions
  style={{
    justifyContent: "center",
    marginTop: 10,
  }}
>
 <Button
    mode="contained"
    onPress={() =>
        Alert.alert(
            "Contacto",
            `Contactando a ${nombre}`
        )
    }
>
    Contactar
</Button>
</Card.Actions>
    </Card>
  );
}

