import { Link } from "react-router-dom";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/splide/dist/css/themes/splide-default.min.css";
import styled from 'styled-components';
import  Cloud from "../../Assets/Svg/Cloudcom.svg";
import Mobile from "../../Assets/Svg/Mobile.svg";
import Id from "../../Assets/Svg/Itsector.svg";
import Laptop from "../../Assets/Svg/Laptop.svg";
import  Game from "../../Assets/Svg/Game.svg";
import  Webdev from "../../Assets/web.jpg";

const Deiv= styled.div`

@media screen and (min-width:1322px){
.splide__pagination {
    display:none;
}
.splide__arrow{
    /* background: white!important; */
    width: 1.5em;
    height: 1.5em;
    background-color: transparent;
}
.splide__arrow--prev {
    top: -80px;
    left: 85%;
    width:4%;
}
.splide__arrow--next{
  top: -80px;
  width:4%;
  right:6%;
}
.splide__arrow svg{
    font-size: 15rem;
    fill:black;
}
}
@media screen and (min-width:1020px) and (max-width:1321px){
.ser-font{
  font-size: 1rem !important;
}
  .splide__pagination {
    display: none;
}
.splide__arrow{
    /* background: white!important; */
    width: 1.5em;
    height: 1.5em;
    background-color: transparent;
}
.splide__arrow--prev {
    top: -80px;
    left: 85%;
    width:4%;
}
.splide__arrow--next{
  top: -80px;
  width:4%;
  right:6%;
}
.splide__arrow svg{
    font-size: 15rem;
    fill:black;
}
}
@media screen and (min-width:768px) and (max-width:1020px){
  .ser-font{
  font-size: 1rem !important;
}
  .splide__pagination {
    display: none;
}
.splide__arrow{
    /* background: white!important; */
    width: 1.5em;
    height: 1.5em;
    background-color: transparent;
}
.splide__arrow--prev {
    top: -50px;
    left: 85%;
    width:4%;
}
.splide__arrow--next{
  top: -50px;
  width:4%;
  right:6%;
}
.splide__arrow svg{
    font-size: 15rem;
    fill:black;
}
}

@media screen and (max-width:767px){
.splide__pagination {
    position: absolute;
    bottom: 13px;
}
.splide__arrow{
    /* background: white!important; */
    width: 1.5em;
    height: 1.5em;
    background-color: transparent;
}
.splide__arrow--prev {
    top: 333px;
    left: 30%;
    width:6%;
}
.splide__arrow--next{
  top: 333px;
  width:6%;
  right:30%;
}
.splide__arrow svg{
    font-size: 15rem;
    fill:black;
}
}

`;
function Services(){
    return(<>
    <container className="">
    <div className="px-4">
    <Deiv className="text-center  pt-0 mt-0 ">
      <Splide
       options={{
        type: "loop",
        gap: "2rem",
        autoplay: false,
        pauseOnHover: false,
        resetProgress: false,
        arrows: true,
        pagination: true,
        perPage: 1,   // ✅ ALWAYS ONE CARD
      }}
        hasSliderWrapper
        hasAutoplayControls
        hasAutoplayProgress
      >
        <SplideSlide className="rounded-t-2xl rounded-b-2xl h-0  bg-Hex px-6">
          <Link to="/seo-digital-marketing" className="text-decoration-none ">
              <img src={Webdev} className=" Ser-svg"/>
              
          </Link>
        </SplideSlide>
        <SplideSlide className="rounded-t-2xl rounded-b-2xl my-5 bg-Hex px-6">
        <Link to="/seo-digital-marketing" className="text-decoration-none ">
              <img src={Webdev} className=" Ser-svg"/>
              
          </Link>
        </SplideSlide>
        <SplideSlide className="rounded-t-2xl rounded-b-2xl my-5 bg-Hex px-6  ">
        <Link to="/seo-digital-marketing" className="text-decoration-none ">
              <img src={Webdev} className=" Ser-svg"/>
              
          </Link>
        </SplideSlide>
        <SplideSlide className="rounded-t-2xl rounded-b-2xl my-5 bg-Hex px-6  ">
        <Link to="/seo-digital-marketing" className="text-decoration-none ">
              <img src={Webdev} className=" Ser-svg"/>
              
          </Link>
        </SplideSlide>
        <SplideSlide className="rounded-t-2xl rounded-b-2xl my-5 bg-Hex px-6  ">
        <Link to="/seo-digital-marketing" className="text-decoration-none ">
              <img src={Webdev} className=" Ser-svg"/>
              
          </Link>
        </SplideSlide>
        <SplideSlide className="rounded-t-2xl rounded-b-2xl my-5 bg-Hex px-6  ">
        <Link to="/seo-digital-marketing" className="text-decoration-none ">
              <img src={Webdev} className=" Ser-svg"/>
              
          </Link>
        </SplideSlide>
      </Splide>
    </Deiv>
    </div>
</container>
    </>)
}
export default Services ;