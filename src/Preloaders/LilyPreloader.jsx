import lily from "../assets/lily.svg";
import "../LilyBackground.css";

const LilyPreloader = () => (
  <div className="lily-loader">
    <img src={lily} alt="" />
    <p>Loading...</p>
  </div>
);

export default LilyPreloader;
