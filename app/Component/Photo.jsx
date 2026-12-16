import Image from "next/image";
import portrait from "../assets/pic.png";
import { FaReact, FaLaravel } from "react-icons/fa";

export default function Photo() {
  return (
    <div className="portrait-stage">
      <div className="portrait-tilt">
        <div className="portrait-frame">
          <Image
            src={portrait}
            alt="Divyadharshana P"
            sizes="(max-width:740px) 124vw, 64vw"
            preload
            quality={100}
            placeholder="blur"
            draggable={false}
          />
        </div>
      </div>
      <div className="satellite-track" aria-hidden="true">
        <span>
          <FaReact />
        </span>
        <span>
          <FaLaravel />
        </span>
      </div>
    </div>
  );
}
