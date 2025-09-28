import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import "../profile-styles.css";
import BaseCard from "../components/BaseCard";
import TaskList from "../components/TaskList";
import Settings from "../components/Settings";
import { db, storage } from "../firebaseConfig";
import { doc, setDoc, getDoc } from "firebase/firestore";
// importacion de imagenes
import listIcon from "../../public/assets/listTask.png";
import addTask from "../../public/assets/addTask.png";
import settingsIcon from "../../public/assets/setting.png";
const Profile = () => {
  const { user, loading } = useAuth();
  const [activeView, setActiveView] = useState(null);
  const [profileUrl, setProfileUrl] = useState("#");

  if (loading) return <p>Loading...</p>;

  // Cargar URL de la imagen perfil desde Firestore al montar
  useEffect(() => {
    if (!user) return;

    const fetchProfileImage = async () => {
      const docRef = doc(db, "USERS", user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists() && docSnap.data().PhotoUrl) {
        setProfileUrl(docSnap.data().PhotoUrl);
      }
    };

    fetchProfileImage();
  }, [user]);

  // Callback para actualizar la imagen desde Settings
  const handleProfileUpdate = (url) => {
    setProfileUrl(url);
  };
  return (
    <div className="profile-container">
      {user ? (
        <>
          <div className="left panel">
            <img src={profileUrl} alt="profile img" className="profile-img" />
            <p>
              <strong>{user.displayName}</strong>
            </p>
            <div className="cont-button">
              <button
                className={`btn-panel ${activeView === "list" ? "active" : ""}`}
                onClick={() => setActiveView("list")}
              >
                <div className="cont-icon">
                  <img src={listIcon} alt="" />
                </div>
                <div className="cont-txt">List task</div>
              </button>

              <button
                className={`btn-panel ${activeView === "add" ? "active" : ""}`}
                onClick={() => setActiveView("add")}
              >
                <div className="cont-icon">
                  <img src={addTask} alt="" />
                </div>
                <div className="cont-txt">Add task</div>
              </button>

              <button
                className={`btn-panel ${
                  activeView === "setting" ? "active" : ""}`}
                onClick={() => setActiveView("setting")}
              >
                <div className="cont-icon">
                  <img src={settingsIcon} alt="" />
                </div>
                <div className="cont-txt">Setting</div>
              </button>
            </div>
          </div>
          <div className="right panel">
            {activeView === "add" && <BaseCard />}
            {activeView === "list" && <TaskList />}
            {activeView === "setting" && (
              <Settings onProfileUpdate={handleProfileUpdate} />
            )}
          </div>
        </>
      ) : (
        <p>No user logged in.</p>
      )}
    </div>
  );
};

export default Profile;
