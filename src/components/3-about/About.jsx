import style from "./About.module.css";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";

function About() {
  return (
    <div className={style.about} id="About">
      <div className={style.title}>
        <h1>
          About<span>Me</span>
        </h1>
      </div>
      <div className={style.data}>
        <div className={style.image}>
          <img src="/img/WhatsApp Image 2025-09-23 at 12.11.20_fdb25f21.jpg" />
        </div>
        <div className={style.text}>
          <p>
       I am a passionate front-end developer specializing in React.js and a current student at the Faculty of Computer Science and Information Systems, October 6 University (Senior 2026). My journey into coding started with curiosity, and since then I’ve been driven by the excitement of transforming ideas into interactive digital experiences. Over time, I’ve built responsive websites and applications using technologies like HTML, CSS, JavaScript, Bootstrap, and React — always focusing on usability and clean design. Check out my portfolio to see some of my work for yourself!
           <br>
         </br>
             <br></br>
              <br></br>
        Why do clients enjoy working with me? Because I don’t just write code — I craft solutions. I collaborate closely to understand project needs, then deliver scalable, user-friendly interfaces that truly bring ideas to life. Let’s work together to create something amazing!"
          </p>
        </div>
        <div></div>
      </div>
      <div className={style.cv}>
        <a
          href="/pdf/CV.pdf"
          download="CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div> Download Cv</div>
          <div className={style.download}>
            <CloudDownloadIcon />
          </div>
        </a>
      </div>
    </div>
  );
}

export default About;
