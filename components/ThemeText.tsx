// Extendemos de TexProps para heredar las propiedades nativas 
import { globalStyles } from "@/styles/global-styles";
import { Text, TextProps } from "react-native";
interface Props extends TextProps {

    variant?: 'h1' | 'h2';
    // Agregamos la propiedad "color" para personalizar el color del texto
}

// Desestructuramos los children y agrupamos el resto de las propiedades en "rest"
const ThemeTex = ({ children, variant, ...rest }: Props) => {
    return (
        // Esparcimos ...rest en el componente nativo
        <Text style={[

            { color: 'white', fontFamily: 'SpaceMono' },
            variant === 'h1' && globalStyles.mainResult,
            variant === 'h2' && globalStyles.subResult,


        ]} {...rest}>{children}</Text>
    );
};

export default ThemeTex;