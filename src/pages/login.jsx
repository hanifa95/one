import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase/firebase-config";
import { useNavigate } from "react-router-dom";
import { getUserByUid, createUser } from "../api/user";

const Login = () => {
    const navigate = useNavigate();

    const loginWithGoogle = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;

            localStorage.setItem("uid", user.uid);



            const existingUser = await getUserByUid(user.uid);

            if (!existingUser) {
                await createUser({
                    uid: user.uid,
                    name: user.displayName,
                    email: user.email,
                    avatar: user.photoURL,
                    phone: user.phoneNumber || "",
                    createdAt: new Date().toISOString(),
                });
            }

            navigate("/profile");
        } catch (error) {
            console.error("Ошибка входа:", error);
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: 100 }}>
            <h2>Авторизация</h2>
            <button onClick={loginWithGoogle}>Войти с Google</button>
        </div>
    );
};

export default Login;