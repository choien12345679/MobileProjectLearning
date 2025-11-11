import { PreviewRouteContext } from 'expo-router/build/link/preview/PreviewRouteContext'
import { Dimensions, Image, Pressable } from 'react-native'
import styles from './ScreenHeader.style'

const ScreenHeaderBtn = ({iconUrl, dimension, handlePress}) => {
    return(
        <Pressable onPress = {handlePress} style = {styles.btnContainer}>
            <Image 
                source = {iconUrl}
                reizeMethod = "conver"
                style = {styles.btnImg(dimension)}
            
            />
        </Pressable>
    )
}

export default ScreenHeaderBtn