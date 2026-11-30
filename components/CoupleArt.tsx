import { wedding } from "@/data/wedding";

const GROOM_BOX = { left: "20.2%", top: "13.8%", width: "25.6%", height: "21.2%" };
const BRIDE_BOX = { left: "51.4%", top: "14%", width: "24.9%", height: "21.4%" };

export function CoupleArt() {
  const { groom, bride } = wedding;
  const groomSrc = groom.coverPhoto || groom.photo;
  const brideSrc = bride.coverPhoto || bride.photo;
  return (
    <div className="couple-art">
      {groomSrc && <img className="ph groom" src={groomSrc} alt={groom.fullname} style={GROOM_BOX} />}
      {brideSrc && <img className="ph bride" src={brideSrc} alt={bride.fullname} style={BRIDE_BOX} />}
      <img className="art" src="/images/couple.png" alt="Ilustrasi mempelai" />
    </div>
  );
}