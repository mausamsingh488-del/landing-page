import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useGame } from "../../context/GameContext";
import BundleDetailOverlay from "./BundleDetailOverlay";

const voucherTypes = [
  { name: "Spark", color: "#3b82f6", price: 10, img: "/blueVoucher2.webp" },
  { name: "Ignition", color: "rgb(241, 72, 72)", price: 20, img: "/redVoucher2.webp" },
  { name: "Wildfire", color: "#aafa15", price: 25, img: "/greenVoucher2.webp" },
  { name: "Supernova", color: "#ef44d8", price: 35, img: "/cosmicVoucher2.webp" },
];

const bundles = [
  { tag: "BEST DEAL", coins: "1.10M", coinPrice: 80, vouchers: 100, free: true },
  { tag: "POPULAR", coins: "480K", coinPrice: 40, vouchers: 60 },
  { coins: "160K", coinPrice: 15, vouchers: 40 },
  { coins: "80K", coinPrice: 10, vouchers: 30 },
  { coins: "40K", coinPrice: 5, vouchers: 20 },
  { coins: "16K", coinPrice: 2, vouchers: 10 },
  { coins: "16K", coinPrice: 2, vouchers: 5 },
];

export default function BundleShop() {
  const { closeOverlay } = useGame();
  const [selectedTypes, setSelectedTypes] = useState(bundles.map(() => voucherTypes[0]));
  const [activeBundleIndex, setActiveBundleIndex] = useState(null);

  const handleChange = (index, typeName) => {
    const updated = [...selectedTypes];
    updated[index] = voucherTypes.find(v => v.name === typeName);
    setSelectedTypes(updated);
  };

  return (
    <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} style={styles.wrapper}>
      <div style={styles.header}>
        <button onClick={closeOverlay} style={styles.back}><ArrowLeft size={20} /></button>
        <div style={styles.title}>Bundles</div>
      </div>

      <div style={styles.container}>
        {bundles.map((b, i) => {
          const selected = selectedTypes[i];
          const totalPrice = b.coinPrice + (b.vouchers * selected.price);

          return (
            <div key={i} style={styles.rowWrapper}>
              {b.tag && <div style={styles.tag}>{b.tag}</div>}
              {b.free && <div style={styles.free}>FREE!</div>}

              <div 
                style={{...styles.row, ...(b.tag ? styles.rowActive : styles.rowInactive)}}
                onClick={() => setActiveBundleIndex(i)}
              >
                <div style={styles.left}>
                  <div style={styles.coins}>{b.coins} 🪙</div>
                  <div style={styles.plus}>+</div>
                  
                  {/* Voucher Preview Image */}
                  <motion.img 
                    src={selected.img} 
                    style={styles.rowVoucherImg} 
                    whileHover={{ scale: 1.1 }}
                  />

                  <div style={styles.voucherBlock}>
                    <div>{b.vouchers}</div>
                    <select
                      value={selected.name}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => handleChange(i, e.target.value)}
                      style={{ ...styles.dropdown, borderColor: selected.color, color: selected.color }}
                    >
                      {voucherTypes.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
                    </select>
                  </div>
                </div>

                <div style={styles.right}>
                  <div style={styles.price}>${totalPrice}</div>
                  <button style={styles.buy}>Buy</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
  {activeBundleIndex !== null && (
    <BundleDetailOverlay 
      bundle={bundles[activeBundleIndex]}
      selectedVoucher={selectedTypes[activeBundleIndex]}
      onTypeChange={(val) => handleChange(activeBundleIndex, val)} // This updates the state
      onClose={() => setActiveBundleIndex(null)}
      voucherTypes={voucherTypes} // Pass the array for the dropdown
      styles={styles}
    />
  )}
</AnimatePresence>
    </motion.div>
  );
}

const styles = {
  // Common Shop Styles
  wrapper: { position: "absolute", inset: 0, background: "#2b2f36", display: "flex", flexDirection: "column", overflow: "hidden", borderRadius: 16 },
  header: { height: 60, background: "#1f2228", display: "flex", alignItems: "center", padding: "0 12px", position: "relative" },
  back: { background: "transparent", border: "none", color: "#fff", cursor: "pointer" },
  title: { position: "absolute", left: "50%", transform: "translateX(-50%)", color: "#fff", fontWeight: 800 },
  container: { flex: 1, padding: "20px 70px", display: "grid", gridTemplateRows: "repeat(7, 1fr)", gap: 10 },
  rowWrapper: { position: "relative", marginLeft: 40 },
  row: { height: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 14px", borderRadius: 10, cursor: 'pointer' },
  rowActive: { background: "linear-gradient(90deg, #0f3d1e, #166534)", border: "1px solid #22c55e" },
  rowInactive: { background: "#3a3a3a", border: "1px solid #555" },
  left: { display: "flex", alignItems: "center", gap: 14 },
  coins: { color: "#ffe066", fontWeight: 900, fontSize: 18 },
  plus: { color: "#fff", fontWeight: 900 },
  rowVoucherImg: { width: 40, height: 40, objectFit: "contain" },
  voucherBlock: { display: "flex", alignItems: "center", gap: 6, color: "#fff", fontWeight: 800 },
  dropdown: { background: "#111", border: "2px solid", borderRadius: 6, padding: "4px 8px", cursor: 'pointer', outline: 'none' },
  right: { display: "flex", alignItems: "center" },
  price: { background: "#111", padding: "6px 10px", borderRadius: 6, color: "#fff", fontWeight: 700 },
  buy: { background: "linear-gradient(180deg, #22c55e, #16a34a)", border: "none", padding: "8px 16px", borderRadius: 6, color: "#fff", fontWeight: 800 },
  tag: { position: "absolute", left: -60, top: 6, background: "#dc2626", color: "#fff", fontSize: 10, padding: "2px 10px", borderRadius: 4, fontWeight: 800 },
  free: { position: "absolute", top: -12, left: "35%", background: "#22c55e", color: "#fff", fontSize: 10, padding: "2px 10px", borderRadius: 4, fontWeight: 800 },

  // Overlay Specific Styles
  fullOverlay: { position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, borderRadius: 16 },
  detailModal: { position: "relative", width: "400px", backgroundColor: "#3c4051", borderRadius: "20px", border: "4px solid #2a2d3d", boxShadow: "0 20px 50px rgba(0,0,0,0.5)", overflow: "hidden" },
  radialGlow: { position: "absolute", top: "30%", left: "50%", transform: "translate(-50%, -50%)", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(0,0,0,0) 70%)", pointerEvents: "none" },
  closeCircle: { position: "absolute", top: "12px", right: "12px", width: "28px", height: "28px", backgroundColor: "#ef4444", borderRadius: "50%", border: "2px solid #fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10 },
  detailBody: { padding: "30px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" },
  detailTitle: { color: "#fff", fontSize: "18px", fontWeight: "900", letterSpacing: "1px" },
  heroSection: { display: 'flex', alignItems: 'center', gap: 20, margin: '10px 0' },
  bigIcon: { fontSize: "60px" },
  bigHeroImg: { width: 100, height: 100, objectFit: "contain", filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.4))" },
  detailInfoContainer: { display: "flex", flexDirection: "column", gap: "5px", width: '100%' },
  detailPackInfo: { display: "flex", flexDirection: "column" },
  detailTotalVal: { fontSize: "42px", fontWeight: "900", color: "#facc15", lineHeight: 1 },
  detailTotalLabel: { fontSize: "11px", fontWeight: "900", color: "#fff", opacity: 0.6, marginTop: 5 },
  detailBuyBtn: { width: "100%", padding: "14px", background: "linear-gradient(180deg, #22c55e, #16a34a)", border: "none", borderRadius: "10px", color: "#fff", fontWeight: "900", fontSize: "18px", cursor: "pointer", boxShadow: "0 4px 0 #065f46" },
};