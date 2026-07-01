import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './Banner.css';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import fashion from '../../../assets/images/Banners/fashion.png';
import electronics from '../../../assets/images/Banners/electronics.png';
import groceries from '../../../assets/images/Banners/groceries.jpg';
import kids from '../../../assets/images/Banners/kids.png';
import mens from '../../../assets/images/Banners/mens.png';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getBanners } from '../../../actions/bannerAction';

export const PreviousBtn = ({ className, onClick }) => {
  return (
    <div className={className} onClick={onClick}>
      <ArrowBackIosIcon />
    </div>
  )
}

export const NextBtn = ({ className, onClick }) => {
  return (
    <div className={className} onClick={onClick}>
      <ArrowForwardIosIcon />
    </div>
  )
}

const Banner = () => {

  const dispatch = useDispatch();
  const { banners: dbBanners } = useSelector((state) => state.banners);

  useEffect(() => {
    dispatch(getBanners());
  }, [dispatch]);

  const settings = {
    autoplay: true,
    autoplaySpeed: 3000,
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    prevArrow: <PreviousBtn />,
    nextArrow: <NextBtn />,
  };

  const defaultBanners = [fashion, electronics, groceries, kids, mens];
  const activeBanners = dbBanners && dbBanners.length > 0 
    ? dbBanners.map(b => b.image.url) 
    : defaultBanners;

  return (
    <>
      <section className="w-full rounded-sm shadow relative overflow-hidden bg-white">
        <Slider {...settings}>
          {activeBanners.map((el, i) => (
            <img draggable="false" className="w-full h-auto max-h-[360px] object-contain" src={el} alt="banner" key={i} />
          ))}
        </Slider>
      </section>
    </>
  );
};

export default Banner;
