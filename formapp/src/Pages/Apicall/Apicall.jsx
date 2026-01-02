import React, { useEffect, useState } from "react";
import axios from "axios";

function Apicall() {
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const res = await axios.get("https://api.waifu.pics/sfw/waifu");
        setImageUrl(res.data.url);
        console.log(res)
      } catch (err) {
        console.error(err);
      }
    };
    fetchImage();
    const interval = setInterval(fetchImage, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        textAlign: "center",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>Random Anime Image</h1>
      {imageUrl && (
        <img
          src={imageUrl}
          alt="anime"
          style={{
            width: "300px",
            borderRadius: "10px",
            margin: "15px",
            padding: "10px",
          }}
        />
      )}
    </div>
  );
}

export default Apicall;
