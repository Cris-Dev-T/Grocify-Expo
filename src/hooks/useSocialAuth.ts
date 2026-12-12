import { useSSO } from "@clerk/expo";
import { makeRedirectUri } from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { useState } from "react";
import { Alert } from "react-native";

WebBrowser.maybeCompleteAuthSession();

export const useSocialAuth = () => {
    const [loadingStrategy, setLoadingStrategy] = useState<string | null>(null);
    const { startSSOFlow } = useSSO();

    const handleSocialAuth = async (strategy: "oauth_google" | "oauth_github") => {
        if (loadingStrategy) return;
        setLoadingStrategy(strategy);

        try {
            // 1. Generamos la URL primero para poder verla en consola
            const redirectUrl = makeRedirectUri({
                scheme: "grocifyapp",
                path: "sign-in",
            });

            // 2. Aquí colocas el console.log 👇
            console.log("🔗 Redirect URL generada:", redirectUrl);

            // 3. Se la pasamos a startSSOFlow
            const { createdSessionId, setActive, signIn, signUp } = await startSSOFlow({
                strategy,
                redirectUrl,
            });

            if (!createdSessionId || !setActive) {
                console.log("⚠️ SignIn status:", signIn?.status);
                console.log("⚠️ SignUp status:", signUp?.status, "Campos faltantes:", signUp?.missingFields);

                Alert.alert("Sign-in incomplete", "Sign-in did not complete. Please try again.");
                return;
            }

            await setActive({ session: createdSessionId });
        } catch (error) {
            console.log("🚩 Error in social auth: ", error);
            Alert.alert("Error", "Failed to sign in. Please try again");
        } finally {
            setLoadingStrategy(null);
        }
    };

    return {
        handleSocialAuth,
        loadingStrategy,
    };
};
