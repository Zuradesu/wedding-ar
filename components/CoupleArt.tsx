import { wedding } from "@/data/wedding";

const GROOM_BOX = { left: "20.2%", top: "13.8%", width: "25.6%", height: "21.2%" };
const BRIDE_BOX = { left: "51.4%", top: "14%", width: "24.9%", height: "21.4%" };

export function CoupleArt() {
  const { groom, bride } = wedding;
  return (
    <div className="couple-art">
      {groom.photo && <img className="ph" src={groom.photo} alt={groom.fullname} style={GROOM_BOX} />}
      {bride.photo && <img className="ph" src={bride.photo} alt={bride.fullname} style={BRIDE_BOX} />}
      <img className="art" src="/images/couple.png" alt="Ilustrasi mempelai" />
    </div>
  );
}
