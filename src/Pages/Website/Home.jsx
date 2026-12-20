import Svg from "../../Components/Home/Svg";
import Hero from "../../Components/Home/Hero"
import Services from "../../Components/Home/Services";
import Proposal from "../../Components/Home/Proposal";
import About from "../../Components/Home/Homeabout";
import Curve from "../../Assets/Curve-white.svg";
import SelectedWork from "../../Components/Home/Selected";
// import Tick from "../../Assets/Tick/Tick.png";
import Pk from "../../Assets/pk.png";
// import Login from "../../Components/AdminLogin/Login";
import Button from '@mui/material/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight} from '@fortawesome/free-solid-svg-icons';
import "../../App.css";

const Home = () => {
    const today = new Date();
    // Format date as needed
    const formattedDate = today.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
    return(<>
    <div>
        <Hero/>
    </div>
      {/* ////////////////////////////////Services Component////////////////////////////////// */}
    <section>
    <Services/>
    </section>
    <SelectedWork/>
    {/* ////////////////////////////////Proposal Component////////////////////////////////// */}
     <section className="bg-Hex element py-10 w-full ">
      <Proposal />
     </section>
     {/* ////////////////////////////////HomeAbout Component////////////////////////////////// */}
     <section className="bg-Hex element py-10 w-full">
     <About/>
     </section>
    </>)
}
export default Home;