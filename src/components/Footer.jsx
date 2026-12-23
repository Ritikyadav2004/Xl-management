import { Link } from "react-router-dom";
import { clinicInfo } from "../data/clinicData";

function Footer() {
  return (
    <footer>
      <div>
        <h3>{clinicInfo.name}</h3>
        <p>{clinicInfo.tagline}</p>
      </div>

      <div>
        <h4>Quick Links</h4>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About Us</Link>
          </li>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
        </ul>
      </div>

      <div>
        <h4>Contact</h4>
        <p>{clinicInfo.address}</p>
        <p>Phone: {clinicInfo.phone}</p>
        <p>Email: {clinicInfo.email}</p>
        <p>{clinicInfo.hours}</p>
      </div>

      <p>
        © {new Date().getFullYear()} {clinicInfo.name}. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;