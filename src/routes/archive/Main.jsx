import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "@archive/sliderStyle.css";
import * as I from "@archive/mainStyle";

// import Header from "@components/HeaderNum";
import archiveData from "@data/archive.json"; // archive.json 파일 임포트

function ImageDetail() {
  const location = useLocation();
  const { initialIndex = 0 } = location.state || {}; // 기본값 설정

  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [showArrows, setShowArrows] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    // 초기값 설정
    setShowArrows(mediaQuery.matches);

    // 미디어 조건 변화 감지
    const handleChange = (e) => setShowArrows(e.matches);
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const settings = {
    infinite: true,
    speed: 350,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: initialIndex,
    arrows: showArrows,
    autoplay: true,
    fade: true,
    beforeChange: (current, next) => {
      setCurrentIndex(next);
    },
  };

  return (
    <>
      {/* <Header current={currentIndex + 1} total={archiveData.length} /> */}
      <I.Space>
        <I.ImageDetail>
          <Slider {...settings}>
            {archiveData.length > 0 ? (
              archiveData.map((img) => (
                <div key={img.id}>
                  <img
                    src={`/images/archive/${img.image_url}`} // 경로에 맞게 설정
                    alt={`상세 이미지 ${img.id}`}
                    style={{ width: "100%", height: "auto" }}
                  />
                </div>
              ))
            ) : (
              <p>No images available.</p>
            )}
          </Slider>
        </I.ImageDetail>
      </I.Space>
    </>
  );
}

export default ImageDetail;
