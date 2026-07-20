import logo from "../../assets/images/logo.png";
import sendMail from "../../assets/images/send-mail.png";
import shoppingCart from "../../assets/images/shopping-cart.png";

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
      <div>
        <img src={logo} alt="logo neon keys" />{" "}
        <nav>
          <a href="Home">Home</a>
          <a href="Shop">Shop</a>
          <a href="About">About</a>
          <a href="Contact">Contact</a>
        </nav>
        <button></button>
        <img src={shoppingCart} alt="cart icon" />
      </div>
    </div>
  );
}

export default Header;
