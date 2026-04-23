import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setUser } from "../redux/userSlice";
import "./Sidebar.css";

function Sidebar() {
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
   
    dispatch(setUser(null));

    
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
  <div className="sidebar">
  <h3>User</h3>
  <p>{user?.name}</p>
  <p>{user?.email}</p>

  <hr />

  <ul className="sidebar-menu">
    <li>
      <Link to="/dashboard">Product List</Link>
    </li>
    <li>
      <Link to="/profile">Profile Page</Link>
    </li>
  </ul>

  <button className="logout-btn" onClick={handleLogout}>
    Logout
  </button>
</div>
  );
}



export default Sidebar;