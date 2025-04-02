import React, { useEffect, useState } from "react";
import ImageGallerySidebar from "../k_temp/ui/ImageGallerySidebar";
import KiaInfoSlide from "../k_temp/KiaInfoSlide";

const KiaImages = () => {
  const [imageNames, setImageNames] = useState<string[]>([]);
  useEffect(() => {
    // Fetch image names if not passed as props

    fetch("/api/images")
      .then((res) => res.json())
      .then((data) => setImageNames(data))
      .catch((error) => console.error("Failed to fetch images", error));
  }, []);
  return (
    <>
      <ImageGallerySidebar images={imageNames} imageFolderPath="images/kia" />

      <KiaInfoSlide />
    </>
  );
};

export default KiaImages;
