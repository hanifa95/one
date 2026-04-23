import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase-config";
import { getUserByUid } from "../api/user";

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const uid = localStorage.getItem("uid");
    if (!uid) return;

    getUserByUid(uid).then(setUser);
  }, []);

  const logout = async () => {
    await signOut(auth);          
    localStorage.removeItem("uid"); 
    navigate("/");               
  };

  if (!user) return <p>Загрузка...</p>;

  return (
    <div style={{ textAlign: "center", marginTop: 100 }}>
      <h2>Профиль</h2>
      <img src={user.avatar} width={80} style={{ borderRadius: "50%" }} />
      <p>{user.name}</p>
      <p>{user.email}</p>

      <button onClick={logout}>Выйти</button>
    </div>
  );
};

export default Profile;