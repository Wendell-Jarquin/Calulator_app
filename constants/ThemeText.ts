// Extendemos de TexProps para heredar las propiedades nativas 
import { Text, TextProps } from "react-native";
interface Props extends TextProps {
    // Agregamos la propiedad "color" para personalizar el color del texto
}

// Desestructuramos los children y agrupamos el resto de las propiedades en "rest"
const ThemeTex = ({ children, ...rest }: Props) => {
    return (
        // Esparcimos ...rest en el componente nativo
        <Text { ...rest } > { children } </Text>
    );
};

export default ThemeTex;