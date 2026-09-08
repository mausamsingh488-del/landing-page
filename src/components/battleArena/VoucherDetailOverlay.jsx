import React from "react";
import { motion } from "framer-motion";
import { X, ChevronDown } from "lucide-react";

/* --- DROPDOWN COMPONENT (Internal to Overlay/Shop) --- */
function VoucherDropdown({ selected, onChange, voucherTypes, styles }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const dropRef = React.useRef(null);

  React.useEffect(() => {
    const clickOut = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setIsOpen(false); };
    window.addEventListener("mousedown", clickOut);
    return () => window.removeEventListener("mousedown", clickOut);
  }, []);

  return (
    <div ref={dropRef} style={{ position: "relative" }}>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        style={{ ...styles.dropdown, borderColor: selected.color, color: selected.color }}
      >
        <span>{selected.name}</span>
        <ChevronDown size={14} style={{ transform: isOpen ? "rotate(180deg)" : "none", transition: "0.2s" }} />
      </div>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
          style={styles.menu}
        >
          {voucherTypes.map((v) => (
            <div 
              key={v.name} 
              onClick={() => { onChange(v.name); setIsOpen(false); }}
              style={{ ...styles.menuItem, color: v.color }}
            >
              {v.name}
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}

export default function VoucherDetailOverlay({ pack, selectedType, onTypeChange, onClose, voucherTypes, styles }) {
  const totalAmount = pack.amount * selectedType.price;

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={styles.fullOverlay}
    >
      <motion.div 
        initial={{ scale: 0.8, y: 20 }} animate={{ scale: 1, y: 0 }}
        style={styles.detailModal}
      >
        <div style={styles.radialGlow} />
        
        <button style={styles.closeCircle} onClick={onClose}>
          <X size={16} color="white" strokeWidth={4} />
        </button>

        <div style={styles.detailBody}>
          <h2 style={{ ...styles.headerText, color: selectedType.color }}>
            {selectedType.name} Pack
          </h2>
          
          <motion.img 
            key={selectedType.img}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.2 }}
            transition={{ type: "spring", stiffness: 300 }}
            src={selectedType.img} 
            style={styles.bigHeroImg} 
          />

          <div style={styles.detailInfoContainer}>
             <VoucherDropdown 
                selected={selectedType} 
                onChange={onTypeChange} 
                voucherTypes={voucherTypes} 
                styles={styles} 
             />

             <div style={styles.detailMath}>
                <span style={styles.detailAmountText}>{pack.amount} Vouchers</span>
                <span style={{color: '#777'}}>at</span>
                <span style={{color: selectedType.color, fontWeight: 'bold'}}>₹{selectedType.price} each</span>
             </div>

             <div style={styles.detailTotalBlock}>
                <span style={styles.detailTotalLabel}>TOTAL PRICE</span>
                <span style={styles.detailTotalVal}>₹{totalAmount}</span>
             </div>
          </div>

          <button style={styles.detailBuyBtn} onClick={() => alert("Confirmed!")}>
            CONFIRM PURCHASE
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}