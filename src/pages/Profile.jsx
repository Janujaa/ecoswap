import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

export default function Profile() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  return (
    <div className="profile-page">
      <h2>Your Profile</h2>
      <div className="profile-info">
        <img src={user?.avatar} alt={user?.name} className="profile-avatar" />
        <div className="profile-details">
          <h3>{user?.name}</h3>
          <p>
            <strong>Email:</strong> {user?.email}
          </p>
          <p>
            <strong>Location:</strong> {user?.location}
          </p>
        </div>
      </div>
    </div>
  );
}
