import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function BuyDetailOverlay({ pack, onClose }) {
  if (!pack) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      style={styles.fullOverlay}
    >
      <motion.div 
        initial={{ scale: 0.8, y: 20 }} 
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 20 }}
        style={styles.detailModal}
      >
        <div style={styles.radialGlow} />
        
        <button style={styles.closeCircle} onClick={onClose}>
          <X size={16} color="white" strokeWidth={4} />
        </button>

        <div style={styles.detailBody}>
          <h2 style={styles.detailTitle}>PURCHASE COINS</h2>
          
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
            style={styles.bigCoinContainer}
          >
            🪙
          </motion.div>

          <div style={styles.detailInfoContainer}>
             <div style={styles.detailPackInfo}>
                <span style={styles.detailTotalVal}>{pack.total}</span>
                <span style={styles.detailTotalLabel}>POOL COINS</span>
             </div>

             <div style={styles.detailMath}>
                <span style={{color: '#bbb'}}>{pack.base} Base</span>
                <span style={{color: '#facc15', fontWeight: 'bold'}}>+ {pack.bonus} Bonus</span>
             </div>
          </div>

          <button 
            style={styles.detailBuyBtn} 
            onClick={() => console.log(`Processing ₹{pack.price}...`)}
          >
            BUY FOR {pack.price}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

const styles = {
  fullOverlay: { position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, borderRadius: 16 },
  detailModal: { position: "relative", width: "350px", backgroundColor: "#3c4051", borderRadius: "20px", border: "4px solid #2a2d3d", boxShadow: "0 20px 50px rgba(0,0,0,0.5)", overflow: "hidden" },
  radialGlow: { position: "absolute", top: "40%", left: "50%", transform: "translate(-50%, -50%)", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(250,204,21,0.15) 0%, rgba(0,0,0,0) 70%)", pointerEvents: "none" },
  closeCircle: { position: "absolute", top: "12px", right: "12px", width: "28px", height: "28px", backgroundColor: "#ef4444", borderRadius: "50%", border: "2px solid #fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10 },
  detailBody: { padding: "30px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" },
  detailTitle: { color: "#fff", fontSize: "18px", fontWeight: "900", letterSpacing: "1px" },
  bigCoinContainer: { fontSize: "80px", filter: "drop-shadow(0 0 20px rgba(250,204,21,0.4))", cursor: 'pointer' },
  detailInfoContainer: { display: "flex", flexDirection: "column", gap: "10px" },
  detailPackInfo: { display: "flex", flexDirection: "column" },
  detailTotalVal: { fontSize: "48px", fontWeight: "900", color: "#facc15" },
  detailTotalLabel: { fontSize: "12px", fontWeight: "900", color: "#fff", opacity: 0.8 },
  detailMath: { fontSize: "14px", display: "flex", gap: "10px", justifyContent: "center" },
  detailBuyBtn: { width: "100%", padding: "12px", background: "linear-gradient(180deg, #22c55e, #16a34a)", border: "none", borderRadius: "10px", color: "#fff", fontWeight: "900", fontSize: "18px", cursor: "pointer", boxShadow: "0 4px 0 #065f46" },
};