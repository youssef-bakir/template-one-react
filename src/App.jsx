import "./App.css";
import logo from "./assets/logo.png"

function App() {
  
  return (
    <>
      <div className="header">
        <div className="container">
          <img
            className="logo"
            src={logo}
            alt="Logo"
          />

          <div className="links">
            <span className="icon">
              <span></span>
              <span></span>
              <span></span>
            </span>
            <ul>
              <li><a href="#services">Services</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="landing">
        <div className="intro-text">
          <h1>Hello There</h1>
          <p>We are Leon - Super Creative & Minimal Agency Web Template</p>
        </div>
      </div>

      <div className="features">
        <div className="container">
          <div className="feat">
            <i className="fas fa-magic fa-3x"></i>
            <h3>Tell Us Your Idea</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>

          <div className="feat">
            <i className="far fa-gem fa-3x"></i>
            <h3>We Will Do All The Work</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>

          <div className="feat">
            <i className="fas fa-globe-asia fa-3x"></i>
            <h3>Your Product is Worldwide</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          </div>
        </div>
      </div>

      <div className="services" id="services">
        <div className="container">
          <h2 className="special-heading">Services</h2>
          <p>Don't be busy, be productive</p>

          <div className="services-content">
            <div className="col">
              <div className="srv">
                <i className="fas fa-palette fa-2x"></i>
                <div className="text">
                  <h3>Graphic Design</h3>
                  <p>Visual communication using typography and illustration.</p>
                </div>
              </div>

              <div className="srv">
                <i className="fab fa-sketch fa-2x"></i>
                <div className="text">
                  <h3>UI & UX</h3>
                  <p>Improving usability and user satisfaction.</p>
                </div>
              </div>
            </div>

            <div className="col">
              <div className="srv">
                <i className="fas fa-vector-square fa-2x"></i>
                <div className="text">
                  <h3>Web Design</h3>
                  <p>Designing modern and responsive websites.</p>
                </div>
              </div>

              <div className="srv">
                <i className="fas fa-pencil-ruler fa-2x"></i>
                <div className="text">
                  <h3>Web Development</h3>
                  <p>Building websites and web applications.</p>
                </div>
              </div>
            </div>

            <div className="col image-column">
              <div className="image">
                <img
                  src="https://picsum.photos/260/350?random=1"
                  alt="Services"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="portfolio" id="portfolio">
        <div className="container">
          <h2 className="special-heading">Portfolio</h2>
          <p>If you do it right, it will last forever.</p>

          <div className="portfolio-content">
            {[1, 2, 3].map((item) => (
              <div className="card" key={item}>
                <img
                  src={`https://picsum.photos/400/250?random=${item}`}
                  alt="Project"
                />
                <div className="info">
                  <h3>Project Here</h3>
                  <p>Creative project description goes here.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="about" id="about">
        <div className="container">
          <h2 className="special-heading">About</h2>
          <p>Less is more work</p>

          <div className="about-content">
            <div className="image">
              <img
                src="https://picsum.photos/250/375?random=4"
                alt="About"
              />
            </div>

            <div className="text">
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
              <hr />
              <p>Minus sapiente velit iure exercitationem dolores nesciunt.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="contact" id="contact">
        <div className="container">
          <h2 className="special-heading">Contact</h2>
          <p>We are born to create</p>

          <div className="info">
            <p className="label">Feel free to drop us a line at:</p>
            <a href="mailto:leonagency@mail.com" className="link">
              leonagency@mail.com
            </a>

            <div className="social">
              Find Us On Social Networks
              <i className="fab fa-youtube"></i>
              <i className="fab fa-facebook-f"></i>
              <i className="fab fa-twitter"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="footer">
        © 2025 <span>Leon</span> All Rights Reserved
      </div>
    </>
  );
}

export default App;
