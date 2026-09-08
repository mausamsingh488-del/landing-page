import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plus } from "lucide-react";
import { useGame } from "../../context/GameContext";
import CoinDetailOverlay from "./CoinDetailOverlay"; // Import here

const packs = [
  { tag: "BEST DEAL", base: "1.10M", bonus: "80%", total: "2.00M", price: "$99.99", free: true },
  { tag: "POPULAR", base: "480K", bonus: "65%", total: "800K", price: "$49.99" },
  { base: "160K", bonus: "60%", total: "256K", price: "$19.99" },
  { base: "80K", bonus: "40%", total: "112K", price: "$9.99" },
  { base: "40K", bonus: "30%", total: "52K", price: "$4.99" },
  { base: "16K", bonus: "25%", total: "20K", price: "$1.99" },
  { base: "16K", bonus: "25%", total: "20K", price: "$1.99" },
];

export default function CoinShop() {
  const { closeOverlay } = useGame();
  const [activePack, setActivePack] = useState(null);

  return (
    <motion.div
      initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
      transition={{ duration: 0.3 }}
      style={styles.wrapper}
    >
      <div style={styles.header}>
        <button onClick={closeOverlay} style={styles.back}><ArrowLeft size={20} /></button>
        <div style={styles.title}>Coins</div>
        <div style={styles.headerRight}>
          <div style={styles.box}>💵 6 <Plus size={14} /></div>
          <div style={styles.box}>⚙️ 1850 <Plus size={14} /></div>
        </div>
      </div>

      <div style={styles.container}>
        {packs.map((p, i) => (
          <div key={i} style={styles.rowWrapper}>
            {p.tag && <div style={styles.tag}>{p.tag}</div>}
            {p.free && <div style={styles.free}>FREE!</div>}

            <div
              onClick={() => setActivePack(p)}
              style={{
                ...styles.row,
                cursor: 'pointer',
                ...(p.tag ? styles.rowActive : styles.rowInactive),
              }}
            >
              <div style={styles.left}>
                <div style={p.tag ? styles.base : styles.baseInactive}>{p.base}</div>
                <div style={styles.bonus}>+ {p.bonus}</div>
                <div style={styles.equal}>=</div>
                <div style={p.tag ? styles.total : styles.totalInactive}>
                  {p.total} <span style={styles.coin}>🪙</span>
                </div>
              </div>

              <div style={styles.right}>
                <div style={styles.price}>{p.price}</div>
                <button style={styles.buy} onClick={(e) => { e.stopPropagation(); setActivePack(p); }}>Buy</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {activePack && (
          <CoinDetailOverlay pack={activePack} onClose={() => setActivePack(null)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Keep your styles object here for the CoinShop rows...
const styles = {
    wrapper: { position: "absolute", inset: 0, background: "#2b2f36", borderRadius: 16, display: "flex", flexDirection: "column", overflow: "hidden" },
    header: { height: 60, background: "#1f2228", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 12px", position: "relative" },
    back: { background: "transparent", border: "none", color: "#fff", cursor: "pointer", zIndex: 2 },
    title: { position: "absolute", left: "50%", transform: "translateX(-50%)", color: "#fff", fontWeight: 800, fontSize: 18 },
    headerRight: { display: "flex", gap: 8 },
    box: { background: "#111", color: "#fff", padding: "6px 10px", borderRadius: 6, fontSize: 12, display: "flex", alignItems: "center", gap: 4 },
    container: { flex: 1, padding: "20px 70px 30px 70px", display: "grid", gridTemplateRows: "repeat(7, 1fr)", gap: 10 },
    rowWrapper: { position: "relative", marginLeft: 40 },
    row: { height: "100%", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px", transition: "0.2s" },
    rowActive: { background: "linear-gradient(90deg, #0f3d1e, #166534)", border: "1px solid #22c55e" },
    rowInactive: { background: "#3a3a3a", border: "1px solid #555" },
    left: { display: "flex", alignItems: "center", gap: 14 },
    base: { width: 80, textAlign: "right", color: "#fff", fontWeight: 800, fontSize: 18 },
    baseInactive: { width: 80, textAlign: "right", color: "#bbb", fontWeight: 800, fontSize: 18 },
    bonus: { background: "#facc15", color: "#000", fontWeight: 900, padding: "6px 14px", borderRadius: 6, minWidth: 70, textAlign: "center" },
    equal: { color: "#fff", fontWeight: 800 },
    total: { color: "#ffe066", fontWeight: 900, fontSize: 18, display: "flex", alignItems: "center" },
    totalInactive: { color: "#ccc", fontWeight: 900, fontSize: 18, display: "flex", alignItems: "center" },
    coin: { marginLeft: 6 },
    right: { display: "flex", alignItems: "center" },
    price: { background: "#111", padding: "6px 10px", borderRadius: 6, color: "#fff", fontWeight: 700 },
    buy: { background: "linear-gradient(180deg, #22c55e, #16a34a)", border: "none", borderRadius: 6, padding: "8px 16px", fontWeight: 800, color: "#fff", cursor: "pointer" },
    tag: { position: "absolute", left: -60, top: 6, background: "#dc2626", color: "#fff", fontSize: 10, fontWeight: 800, padding: "2px 10px", borderRadius: 4 },
    free: { position: "absolute", top: -12, left: "35%", background: "#22c55e", color: "#fff", fontSize: 10, fontWeight: 800, padding: "2px 10px", borderRadius: 4 },
};