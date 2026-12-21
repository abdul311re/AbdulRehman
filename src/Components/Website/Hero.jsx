
import Grid from "../../Assets/Website/Grid.avif";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAnglesRight,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

import "../../App.css";
import Arlogo from "../../Assets/ArLogo.png";
import ScrollAnimation from "react-animate-on-scroll";
import "animate.css";

import { Button } from "@/Components/ui/button";
import Breadcrumb from "../Breadcrumb.jsx";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/Components/ui/card";

import { Input } from "@/Components/ui/input";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/Components/ui/tabs";

import styled from "styled-components";

const Styledcol = styled.div`
  .text-card-foreground {
    border: 1px solid #e2e2e3 !important;
    box-shadow: none !important;
    border-top-left-radius: 0 !important;
    background: #ffffff !important;
  }
`;

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Services" },
  { label: "Website Development", href: "/Website" },
];

function Hero() {
  return (
    <div className="flex flex-col lg:flex-row justify-center xl:pb-20 bg-[#FEFDFD]">

      {/* LEFT CONTENT */}
      <div className="lg:w-1/2 w-full relative z-10">

        <div className="md:px-6 md:pl-5 lg:pl-10 pl-5 lg:pt-5 pt-8">
          <Breadcrumb
            items={breadcrumbItems}
            colors={{
              bg: "bg-[#FEFDFD]",
              text: "text-[#000000]",
              hover: "hover:text-[#5F2648]",
              separator: "text-[#424040]",
              current: {
                text: "text-[#000000]",
                bg: "bg-[#F1E7E0]",
              },
            }}
          />
        </div>

        <h1 className="xl:text-[35px] lg:text-[28px] text-[25px] w-3/4 md:pl-5 lg:pl-8 pl-5 text-[#000000] edu-au-vic-wa-nt-pre-uniquifier">
          Custom Web Design and Development Services
        </h1>

        <p className="lg:w-[85%] w-[95%] lg:pl-8 pl-6 lg:pt-7 pt-5 lg:text-md text-sm text-[#424040] poppins-normal-italic">
          Entrust your web design and development projects to a team of
          skilled professionals who adapt quickly and drive business
          growth. Benefit from clear communication and collaboration
          to stay updated on every project milestone. With dedicated
          developers and designers, ensure the success of your most
          crucial web initiatives.
        </p>

        {/* CTA BUTTON */}
        <div className="lg:px-10 pl-6 lg:my-8 my-5 flex">
          <ScrollAnimation
            animateIn="animate__fadeInRight"
            duration={2}
          >
            <button className="bg-[#64344F] hover:bg-[#522640] text-white rounded-md pl-10 pr-5 hover:pr-10 hover:pl-4 py-2 relative group overflow-hidden transition-all duration-300">

              <span className="absolute left-0 top-0 h-full w-0 bg-[#F1E7E0] group-hover:w-full transition-all duration-300 z-0" />

              <span className="absolute left-3 group-hover:left-[150px] transition-all duration-300 z-10">
                <FontAwesomeIcon
                  icon={faAnglesRight}
                  className="text-white group-hover:text-[#522640]"
                />
              </span>

              <span className="relative z-20 group-hover:text-[#522640] transition-all duration-300">
                Get a Free Quote
              </span>

            </button>
          </ScrollAnimation>
        </div>
      </div>

      {/* RIGHT HERO VISUAL */}
      <div className="lg:w-1/2 w-full relative z-0">

        {/* IMPORTANT: overflow-visible allows floating cards to extend outside */}
        <div className="xl:mt-16 mt-10 w-full lg:h-[700px] xl:h-[760px] 2xl:h-full h-[740px] bg-gradient-to-b from-[#F1E7E0] to-[#FEFDFD] rounded-l-xl relative overflow-visible">

          <div className="absolute inset-0 rounded-l-xl overflow-hidden">
            <img
              src={Grid}
              alt="Website development design grid"
              className="w-full h-full object-cover"
            />
          </div>

          {/* MAIN PREVIEW CARD */}
          <div className="xl:w-[85%] lg:w-[90%] md:w-[90%] w-full rounded-l-xl bg-white absolute top-10 right-0 xl:top-20 lg:top-14 py-4 px-6 border border-[#E2E2E3] z-10">

            <div className="flex">
              <h2 className="xl:text-3xl lg:text-2xl text-lg w-2/3 pt-1 text-[#000000] edu-au-vic-wa-nt-pre-uniquifier">
                Your Product is our Responsibility
              </h2>

              <div className="w-1/3">
                <img
                  src={Arlogo}
                  alt="Artistic Rule logo"
                  className="ml-10 lg:ml-16 xl:w-20 w-16"
                />
              </div>
            </div>

            <div className="flex lg:py-5 py-2">
              <div className="shadow-[0_7px_16px_#00000012] rounded-full bg-white">
                <img
                  src={Arlogo}
                  alt="Artistic Rule"
                  className="w-6"
                />
              </div>

              <h2 className="playwrite-gb-s-uniquifier text-[10px] py-1 ml-2 text-[#424040]">
                Abdul Rehman (31)
              </h2>
            </div>

            {/* FLOATING CARD 1 */}
            <div className="absolute lg:left-[-300px] left-[100px] z-30 top-[-100px] xl:top-[175px] lg:top-[220px] hidden lg:block">

              <ScrollAnimation
                animateIn="animate__fadeInLeft"
                duration={2}
              >
                <div className="shadow-[0_12px_30px_#00000012] lg:p-4 p-2 bg-white rounded-lg lg:w-64 w-48 border border-[#E2E2E3]">

                  <h2 className="playwrite-gb-s-uniquifier lg:text-md text-xs py-1 text-[#000000]">
                    Grow your Business
                  </h2>

                  <p className="poppins-normal-italic lg:text-sm text-[10px] py-1 text-[#424040]">
                    Reduce your wait time and connect with us
                  </p>

                  <div className="flex justify-end">
                    <button className="text-xs bg-[#62324D] hover:bg-[#522640] p-2 rounded-lg text-white transition-colors">
                      Let's Connect
                    </button>
                  </div>

                </div>
              </ScrollAnimation>
            </div>

            {/* FLOATING CARD 2 */}
            <div className="absolute hidden lg:block lg:left-[-300px] left-[-20px] z-30 top-[310px] xl:top-[300px] lg:top-[340px]">

              <div className="flex flex-col lg:flex-row">

                <ScrollAnimation
                  animateIn="animate__fadeInUp"
                  duration={2}
                >
                  <div className="shadow-[0_12px_30px_#00000012] lg:p-4 p-2 bg-white rounded-lg lg:w-64 w-48 lg:h-36 h-full lg:mt-10 border border-[#E2E2E3]">

                    <h2 className="playwrite-gb-s-uniquifier lg:text-md text-xs py-1 text-[#000000]">
                      <span className="px-2 text-[#62324D]">
                        <FontAwesomeIcon icon={faCheck} />
                      </span>
                      Intake Complete
                    </h2>

                    <p className="poppins-normal-italic lg:text-sm text-[10px] pt-1 lg:pb-4 pb-2 text-[#424040]">
                      Our Team will see you shortly.
                    </p>

                    <div className="flex justify-end">
                      <button className="text-xs bg-[#62324D] hover:bg-[#522640] p-2 rounded-lg text-white transition-colors">
                        Let's Connect
                      </button>
                    </div>

                  </div>
                </ScrollAnimation>

                {/* FLOATING CARD 3 */}
                <div className="absolute w-[300px] ml-60 xl:top-[200px] lg:top-[150px]">

                  <ScrollAnimation
                    animateIn="animate__fadeInLeft"
                    duration={2}
                  >
                    <div className="shadow-[10px_-20px_80px_#00000020,5px_-5px_15px_#00000020] lg:px-4 px-2 lg:py-6 py-2 bg-white rounded-lg ml-10 border border-[#E2E2E3]">

                      <div className="flex">
                        <div className="shadow-[0_7px_16px_#00000012] rounded-full bg-white">
                          <img
                            src={Arlogo}
                            alt="Artistic Rule"
                            className="lg:w-8 w-6"
                          />
                        </div>

                        <h2 className="playwrite-gb-s-uniquifier lg:text-md text-xs py-1 ml-2 text-[#424040]">
                          Abdul Rehman (31)
                        </h2>
                      </div>

                      <hr className="mt-3 border-[#E2E2E3]" />

                      <p className="poppins-normal-italic lg:text-sm text-[12px] pt-2 pb-3 px-2 text-[#424040]">
                        Services, Products and Ai.
                      </p>

                      <div className="flex">
                        <button className="text-xs bg-[#62324D] hover:bg-[#522640] p-2 rounded-xl text-white transition-colors">
                          Review visit summary
                        </button>

                        <button className="ml-2 text-xs bg-[#F1E7E0] hover:bg-[#E9DCD3] p-2 rounded-lg text-[#522640] transition-colors">
                          Let's Connect
                        </button>
                      </div>

                    </div>
                  </ScrollAnimation>
                </div>

              </div>
            </div>

            {/* CONSULTATION TABS */}
            <Styledcol>
              <Tabs defaultValue="account">

                <TabsList className="grid grid-cols-2 w-[202px] bg-[#F1E7E0]">

                  <TabsTrigger
                    value="account"
                    className="text-xs data-[state=active]:bg-[#62324D] data-[state=active]:text-white"
                  >
                    Free Consultant
                  </TabsTrigger>

                  <TabsTrigger
                    value="password"
                    className="text-xs data-[state=active]:bg-[#62324D] data-[state=active]:text-white"
                  >
                    Book A Meeting
                  </TabsTrigger>

                </TabsList>

                {/* FREE CONSULTATION */}
                <TabsContent value="account">
                  <Card>

                    <CardHeader>
                      <CardTitle className="text-[#000000]">
                        Free Consultant
                      </CardTitle>

                      <CardDescription className="pt-2 text-[#424040]">
                        Get free expert guidance—schedule your consultation now!
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="flex flex-wrap xl:gap-x-[50px] lg:gap-x-6 gap-x-0 gap-y-10">

                      <div className="w-[95%] lg:w-[45%] xl:w-auto">
                        <Input
                          id="name"
                          placeholder="Full Name"
                          className="!placeholder-[#424040] font-medium w-full border-[#E2E2E3] focus-visible:ring-[#62324D]"
                        />
                      </div>

                      <div className="w-[95%] lg:w-[45%] xl:w-auto">
                        <Input
                          id="email"
                          placeholder="Email"
                          className="!placeholder-[#424040] font-medium w-full border-[#E2E2E3] focus-visible:ring-[#62324D]"
                        />
                      </div>

                      <div className="w-[95%] lg:w-[45%] xl:w-auto">
                        <Input
                          id="number"
                          placeholder="Number"
                          className="!placeholder-[#424040] font-medium w-full border-[#E2E2E3] focus-visible:ring-[#62324D]"
                        />
                      </div>

                      <div className="w-[95%] lg:w-[45%] xl:w-[42%] 2xl:w-[35%]">
                        <textarea
                          placeholder="Describe Your Project Need"
                          className="!placeholder-[#424040] font-medium mt-1 h-9 w-full border-b-2 border-[#E2E2E3] bg-transparent px-3 py-1 text-base transition-colors focus-visible:outline-none focus:border-[#62324D] md:text-sm"
                        />
                      </div>

                    </CardContent>

                    <CardFooter>
                      <Button className="bg-[#64344F] hover:bg-[#522640] text-white">
                        Schedule A Call
                      </Button>
                    </CardFooter>

                  </Card>
                </TabsContent>

                {/* BOOK A MEETING */}
                <TabsContent value="password">
                  <Card>

                    <CardHeader>
                      <CardTitle className="text-[#000000]">
                        Book A Meeting
                      </CardTitle>

                      <CardDescription className="pt-2 text-[#424040]">
                        Schedule your meeting here, and you'll receive a confirmation once it's set.
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="flex flex-wrap xl:gap-x-[50px] lg:gap-x-6 gap-x-0 gap-y-10">

                      <div className="w-[95%] lg:w-[45%] xl:w-auto">
                        <Input
                          id="meeting-name"
                          placeholder="Full Name"
                          className="!placeholder-[#424040] font-medium w-full border-[#E2E2E3] focus-visible:ring-[#62324D]"
                        />
                      </div>

                      <div className="w-[95%] lg:w-[45%] xl:w-auto">
                        <Input
                          id="meeting-email"
                          placeholder="Email"
                          className="!placeholder-[#424040] font-medium w-full border-[#E2E2E3] focus-visible:ring-[#62324D]"
                        />
                      </div>

                      <div className="w-[95%] lg:w-[45%] xl:w-auto">
                        <Input
                          id="meeting-number"
                          placeholder="Number"
                          className="!placeholder-[#424040] font-medium w-full border-[#E2E2E3] focus-visible:ring-[#62324D]"
                        />
                      </div>

                      <div className="w-[95%] lg:w-[45%] xl:w-[42%] 2xl:w-[35%]">
                        <textarea
                          placeholder="Describe Your Project Need"
                          className="!placeholder-[#424040] font-medium mt-1 h-9 w-full border-b-2 border-[#E2E2E3] bg-transparent px-3 py-1 text-base transition-colors focus-visible:outline-none focus:border-[#62324D] md:text-sm"
                        />
                      </div>

                    </CardContent>

                    <CardFooter>
                      <Button className="w-full lg:w-auto bg-[#64344F] hover:bg-[#522640] text-white">
                        Schedule A Call
                      </Button>
                    </CardFooter>

                  </Card>
                </TabsContent>

              </Tabs>
            </Styledcol>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
