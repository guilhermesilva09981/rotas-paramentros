import { View, Text, Button, ScrollView } from "react-native";

export default function HomeScreen({ navigation }) {

    const aluno = [
        { id: 1, nome: "GuiGuiDaUmp", idade: 17, curso: "ADS", cidade: "Manoel Ribas" },
        { id: 2, nome: "Jaferson", idade: 22, curso: "FormDocente", cidade: "Pitanga" },
        { id: 3, nome: "Robson", idade: 16, curso: "Enfermagem", cidade: "candido de abreu" },
        { id: 4, nome: "Frank", idade: 23, curso: "Administração", cidade: "ivaiporã" },
    ];

    

    return (
        <>
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                <Text style={{ fontSize: 20, marginBottom: 10 }}>Lista de Alunos:</Text>
                {aluno.map((aluno) => (
                    <View style={{ marginBottom: 10 }} key={aluno.id}>
                        <Button title={aluno.nome}
                            onPress={() => navigation.navigate("Details", { aluno })}
                        ></Button>
                    </View>
                ))}

            </ScrollView>
        </>
    );
}


