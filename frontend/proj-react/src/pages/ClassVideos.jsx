import { useParams, Link } from "react-router-dom";

export default function ClassVideos() {
  const { id } = useParams();

  const videos = {
    1: [{ title: "Indian Constitution Basics", url: "https://www.youtube.com/embed/sDstf8ockUo" }],
    2: [{ title: "Fundamental Rights - Class", url: "https://www.youtube.com/embed/7jG6G-kIzD4" }],
    3: [{ title: "Duties of a Citizen", url: "https://www.youtube.com/embed/fxnVVftKrhI" }],
    his: [
      { title: "Indian Independence", url: "https://www.youtube.com/embed/RWUI6AEiLYE" },
      { title: "Ancient Civilizations", url: "https://www.youtube.com/embed/A4dRbFAf7VI" }
    ]
  };

  const list = videos[id];

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>{list ? list[0].title : "No Video Found"}</h2>
      
      {list ? list.map((v,i)=>(
        <div key={i} style={videoBox}>
          <iframe
            width="700"
            height="400"
            src={v.url}
            allowFullScreen
          ></iframe>
        </div>
      )) : <p>No videos available.</p>}

      <Link to="/classes" style={backBtn}>⬅ Back</Link>
    </div>
  );
}

const videoBox = {
  margin:"20px auto", width:"700px", background:"#fff", padding:"15px",
  borderRadius:"10px", boxShadow:"0 0 10px rgba(0,0,0,0.2)"
};
const backBtn = {
  display:"inline-block", marginTop:"20px", textDecoration:"none",
  background:"#1976D2", padding:"10px 15px", color:"#fff", borderRadius:"6px"
};
