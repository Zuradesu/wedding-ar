import { wedding } from "@/data/wedding";

const GROOM_BOX = { left: "20.2%", top: "13.8%", width: "25.6%", height: "21.2%" };
const BRIDE_BOX = { left: "51.4%", top: "14%", width: "24.9%", height: "21.4%" };

export function CoupleArt() {
  const { groom, bride } = wedding;
  const groomSrc = groom.coverPhoto || groom.photo;
  const brideSrc = bride.coverPhoto || bride.photo;
  return (
    <div className="couple-art">
      {groomSrc && (
  <div className="ph-box" style={GROOM_BOX}>
    <img className="ph groom" src={groomSrc} alt={groom.fullname} />
  </div>
)}
{brideSrc && (
  <div className="ph-box" style={BRIDE_BOX}>
    <img className="ph bride" src={brideSrc} alt={bride.fullname} />
  </div>
)}
      <img className="art" src="/images/couple.png" alt="Ilustrasi mempelai" />
    </div>
  );
}