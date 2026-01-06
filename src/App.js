import { useState, useEffect } from "react";
import img1 from "./images/kapi.jpeg";
import img2 from "./images/IMG_0920.jpeg";
import img3 from "./images/IMG_0062.jpeg";
import img4 from "./images/IMG_0932.jpeg";
import img5 from "./images/IMG_0867.jpeg";
import img6 from "./images/IMG_0905.jpeg";
import img7 from "./images/IMG_9875.jpeg";
import img8 from "./images/IMG_9889.jpeg";

function ProfileCard({ name, age, bio, image, id }) {
  const [likes, setLikes] = useState(() => {
    return Number(localStorage.getItem(`likes-${id}`)) || 0;
  });
  const [liked, setLiked] = useState(false);
  const [hover, setHover] = useState(false);
  const [pop, setPop] = useState(false);

  useEffect(() => {
    localStorage.setItem(`likes-${id}`, likes);
  }, [likes, id]);

  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
      setPop(true);
      setTimeout(() => setPop(false), 300);
    }
    setLiked(!liked);
  };

  const handleDoubleClick = () => {
    if (!liked) handleLike();
  };

  const styles = {
    card: {
      position: "relative",
      background: "rgba(255,255,255,0.2)",
      backdropFilter: "blur(12px)",
      borderRadius: "18px",
      padding: "25px",
      textAlign: "center",
      boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
      transform: hover ? "scale(1.06)" : "scale(1)",
      transition: "0.3s ease",
    },
    image: {
      width: "110px",
      height: "110px",
      borderRadius: "50%",
      objectFit: "cover",
      marginBottom: "10px",
      cursor: "pointer",
    },
    name: { margin: "8px 0", color: "#000" },
    text: { margin: "4px 0", color: "#000" },
    bio: { fontSize: "14px", color: "#222" },
    likeBtn: {
      position: "absolute",
      bottom: "12px",
      right: "12px",
      background: "transparent",
      border: "none",
      fontSize: pop ? "34px" : "26px",
      color: liked ? "red" : "gray",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      transition: "0.2s",
    },
  };

  return (
    <div
      style={styles.card}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img
        src={image}
        alt={name}
        style={styles.image}
        onDoubleClick={handleDoubleClick}
      />
      <h2 style={styles.name}>{name}</h2>
      <p style={styles.text}>Age: {age}</p>
      <p style={styles.bio}>{bio}</p>

      <button style={styles.likeBtn} onClick={handleLike}>
        ❤️ {likes}
      </button>
    </div>
  );
}

function App() {
  const styles = {
    container: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "25px",
      padding: "40px",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #fceabb, #f8b500)",
    },
  };

  return (
    <div style={styles.container}>
      <ProfileCard id="1" name="Aarav" age={22} bio="Full-Stack Engineer" image={img1} />
      <ProfileCard id="2" name="Meera" age={21} bio="UI/UX Designer" image={img2} />
      <ProfileCard id="3" name="Kavin" age={23} bio="Game AI Developer" image={img3} />
      <ProfileCard id="4" name="Nithya" age={24} bio="Cloud Architect" image={img4} />
      <ProfileCard id="5" name="Rohan" age={22} bio="DevOps Specialist" image={img5} />
      <ProfileCard id="6" name="Ishaan" age={20} bio="Mobile App Developer" image={img6} />
      <ProfileCard id="7" name="Sanjana" age={21} bio="Digital Artist" image={img7} />
      <ProfileCard id="8" name="Vikram" age={23} bio="Cyber Security Analyst" image={img8} />
    </div>
  );
}

export default App;
