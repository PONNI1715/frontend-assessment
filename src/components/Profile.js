import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();

  return (
    <div className="profile-container">
     

      <h2>This is Profile Page</h2>
      <p>Hi {user?.name}</p>

       <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back to Dashboard
      </button>
    </div>
  );
}

export default Profile;