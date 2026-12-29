import Image from "next/image";
import logo from "@/public/aryan_exporters_logo.svg";

import linkedin from "@/public/images/linkedin.svg";
import whatsapp from "@/public/images/whatsapp.svg";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="flex flex-col px-10 max-lg:px-4 pt-5 pb-8 max-lg:py-0 font-montserrat max-w-[1920px] mx-auto">
      <div className="flex max-lg:flex-col gap-15 pb-15">
        <div className="flex flex-col flex-[0.25] gap-15 max-lg:gap-6">
          <div className="relative flex gap-5 items-center">
            <Image src={logo} alt="" className="w-10" />
            <h3 className="text-brand-blue uppercase text-sm flex flex-col font-mirano leading-4">
              <span className="font-bold">aryan exporters</span>
              <span>pvt ltd.</span>
            </h3>
          </div>
          <p className="font-montserrat 1440p:max-2xl:text-base max-1440p:text-sm">
            We design, test and build suspension, electrical, power and embedded
            systems in our own works at Lucknow. Proven on Indian Railways since
            1983, engineering now for rail, defence, infrastructure and
            industry.
          </p>
        </div>
        <div className="text-lg flex-[0.75] flex max-md:grid max-md:grid-cols-2 2xl:gap-40 1440p:max-2xl:gap-25 max-1440p:gap-15 max-lg:gap-8 1440p:max-2xl:text-base max-1440p:text-sm max-lg:justify-between">
          <div className="flex flex-col gap-15 max-md:flex-1 max-lg:gap-4">
            <h3 className="font-bold tracking-wide">Solutions</h3>
            <ul className="flex flex-col gap-4">
              <Link href={"/solutions/bogie"}>
                <span>Railway Bogie</span>
              </Link>
              <Link href={"/solutions/defence"}>
                <span>Defence</span>
              </Link>
              <Link href={"/solutions/electrical-components"}>
                <span>Electrical Components</span>
              </Link>
              <Link href={"/solutions/power-electronics"}>
                <span>Power Electronics</span>
              </Link>
              <Link href={"/solutions/smart-embedded-systems"}>
                <span>Smart Embedded Systems</span>
              </Link>
              <Link href={"/solutions/engineering-products"}>
                <span>Engineering Products</span>
              </Link>
            </ul>
          </div>
          <div className="flex flex-col gap-15 max-md:flex-1 max-lg:gap-4">
            <h3 className="font-bold tracking-wide">Company</h3>
            <ul className="flex flex-col gap-4">
              <Link href={"/about"}>
                <span className="capitalize">about</span>
              </Link>
              <Link href={"/capabilities"}>
                <span className="capitalize">capabilities</span>
              </Link>
              <Link href={"/lab-testing"}>
                <span className="capitalize">NABL lab testing</span>
              </Link>
              <Link href={"/success-stories"}>
                <span className="capitalize">Success Stories</span>
              </Link>
              <Link href={"/csr"}>
                <span className="capitalize">CSR</span>
              </Link>
              <Link href={"/resources"}>
                <span className="capitalize">Resources</span>
              </Link>
            </ul>
          </div>
          <div className="flex flex-col gap-15 max-md:flex-1 max-lg:gap-4 max-md:col-span-2">
            <h3 className="font-bold tracking-wide">Contact</h3>
            <div className="flex flex-col gap-4">
              <p>Mob: +91 731-800-1900, 0522 2437456</p>
              <p>Mail: mail@aryanexp.com</p>
              <div className="flex gap-[3vw]">
                <div className="flex flex-col">
                  <p className="font-medium">Registered Office & Works</p>
                  <p>B-1, Industrial Area,</p>
                  <p>Amausi, Lucknow-226008, India</p>
                </div>
                <div className="flex flex-col">
                  <p className="font-medium">Corporate Office</p>
                  <p>T-31, Green Park Main,</p>
                  <p>New Delhi 110016, India</p>
                </div>
              </div>
              {/* <div className="flex gap-8">
                <Image src={linkedin} alt="linkedin" />
                <Image src={whatsapp} alt="whatsapp" />
              </div> */}
            </div>
          </div>
        </div>
      </div>
      <hr className="opacity-40" />
      <div className="flex max-md:flex-col max-md:gap-y-6 justify-between items-center pt-8 max-lg:py-4">
        <p className="text-center">
          &copy; &nbsp; Aryan Exporters Private Limited
        </p>
        <div className="flex justify-around items-center gap-10 max-lg:text-sm max-lg:gap-5">
          <Link href={"#"} className="hover:underline">
            Terms and conditions
          </Link>
          <Link href={"#"} className="hover:underline">
            Privacy policy
          </Link>
          <Link href={"#"} className="hover:underline">
            Cookies policy
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Footer;
