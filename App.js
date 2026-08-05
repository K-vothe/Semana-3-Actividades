import { PaperProvider } from "react-native-paper";
import { ScrollView } from "react-native";
import AprendizCard from "./src/components/AprendizCard";

export default function App() {
  return (
    <PaperProvider>
      <ScrollView style={{ backgroundColor: "#f5f5f5" }}>
        <AprendizCard
          nombre="Pepe Renacuajo Hernandez"
          programa="ADSO"
          ficha="3090907"
          progreso={0.85}
          imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFLwDrcNL6AYeQBflV0W9suXL950F0KI7DcgxSRUBtAw&s=10"
        />

        <AprendizCard
          nombre="Minion 67"
          programa="ADSO"
          ficha="3065275"
          progreso={0.60}
          imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsSrQu7_MvZOXj4SUTCuGF7G5h7yk4R_HdTHWS0rhs_A&s"
        />

        <AprendizCard
          nombre="Jose Jose"
          programa="ADSO"
          ficha="3011111"
          progreso={0.35}
          imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmNmC4rxx9s5AK48FQ_1AObkw-4d2ukUr6NYR1rn6Eag&s=10"
        />
      </ScrollView>
    </PaperProvider>
  );
}