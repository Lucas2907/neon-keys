import logo from "../../assets/images/logo.png";
import sendMail from "../../assets/images/send-mail.png";
import shoppingCart from "../../assets/images/shopping-cart.png";

import { ChevronDown } from "lucide-react";

function Header() {
  return (
    <div className="header">
      <div className="header__top">
        <img
          className="header__business-image"
          src={sendMail}
          alt="email icon"
        />
        <p className="header__business-text">BUSINESS@NEON-KEYS.COM</p>
      </div>
      <div className="header__section">
        <img className="header__logo" src={logo} alt="logo neon keys" />
        <nav className="header__menu">
          <a className="header__item" href="Home">
            Home
          </a>
          <a  className="header__item" href="Shop">
            Shop
          </a>
          <a className="header__item" href="About">
            About
          </a>
          <a className="header__item" href="Contact">
            Contact
          </a>
        </nav>
        <div className="header__button">
          <button className="header__language">PT</button>
          <ChevronDown className="header__chevron-down" />
          <img className="header__cart" src={shoppingCart} alt="cart icon" />
        </div>
      </div>
    </div>
  );
}

export default Header;
