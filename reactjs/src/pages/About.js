import "../styles/About.css";

function About() {
  return (
    <div className="about-container">
      <h1>About Sneaker Vault</h1>
      <p className="about-lead">
        Sneaker Vault is a personal collection tracker built for sneakerheads
        who want to keep their collection organized.
      </p>

      <div className="about-section">
        <h2>What you can do:</h2>
        <ul>
          <li>Add new sneakers with brand, model, and retail price</li>
          <li>Edit or remove sneakers from your vault</li>
          <li>Search your collection by brand or model</li>
          <li>Keep your data private with a JWT-protected login</li>
        </ul>
      </div>

      <div className="about-section">
        <h2>Built with:</h2>
        <ul>
          <li>React (web frontend)</li>
          <li>React Native + Expo (mobile app)</li>
          <li>Node.js + Express (backend API)</li>
          <li>MongoDB Atlas (database)</li>
          <li>Heroku (API hosting) + Vercel (web hosting)</li>
        </ul>
      </div>

      <div className="about-section">
        <h2>About this project:</h2>
        <p>
          This project was built as the final assignment for WDV463: Server-side
          Languages. It combines a MERN stack application with a React Native
          mobile client, both using the same protected REST API.
        </p>
      </div>
    </div>
  );
}

export default About;
