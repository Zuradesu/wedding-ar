"use client";
import { useState } from "react";
import { wedding } from "@/data/wedding";
import { Btn, BtnLink, Reveal } from "./motion";

function Copy({ value }: { value: string }) {
  const [label, setLabel] = useState("Salin");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setLabel("Tersalin");
    } catch {
      setLabel("Gagal");
    }
    setTimeout(() => setLabel("Salin"), 1500);
  }
  return <Btn className="copy" onClick={copy}>{label}</Btn>;
}

export function Gift() {
  return (
    <section>
      <Reveal><h2>Wedding<br />Gift</h2></Reveal>
      <p style={{ marginTop: 18 }}>Doa Restu Anda merupakan<br />karunia yang sangat berarti bagi kami.</p><br />
      <p>Dan jika memberi adalah ungkapan tanda kasih,<br />Anda dapat memberi melalui dibawah ini.</p>
      <div style={{ marginTop: 22 }}>
        {wedding.gift.banks.map((b, i) => (
          <Reveal className="ticket" key={b.name} delay={i * 0.15}>
            <div className="bank" style={{ color: b.color }}>{b.name}</div>
            <div className="no">{b.number}</div>
            <small>Account name:</small>
            <small>{b.holder}</small>
            <Copy value={b.number} />
          </Reveal>
        ))}
      </div>
      <p style={{ margin: "18px 0 14px" }}>Dan bisa mengirimkan hadiah dalam bentuk fisik<br />melalui konfirmasi ke nomor berikut:</p>
      <BtnLink className="btn sm" href={wedding.gift.whatsapp} target="_blank" rel="noopener noreferrer">Nomor WhatsApp</BtnLink>
    </section>
  );
}
