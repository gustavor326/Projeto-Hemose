import {Stack} from "expo-router"

export default function Layout(){
    return(
        <Stack 
        screenOptions={{
            headerStyle:{
                backgroundColor:"#720808"
            }
        }}
        >
            <Stack.Screen name="index" options={{title:"Login"}}/>
            <Stack.Screen name="home/index" options={{title:"Home"}}/>
        </Stack>
    )
}