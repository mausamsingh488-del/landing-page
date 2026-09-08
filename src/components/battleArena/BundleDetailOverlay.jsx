import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown } from "lucide-react";

/* --- DROPDOWN COMPONENT (Identical to VoucherDetail) --- */
function VoucherDropdown({ selected, onChange, voucherTypes, styles }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const dropRef = React.useRef(null);

  React.useEffect(() => {
    const clickOut = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setIsOpen(false); };
    window.addEventListener("mousedown", clickOut);
    return () => window.removeEventListener("mousedown", clickOut);
  }, []);

  return (
    <div ref={dropRef} style={{ position: "relative", width: "100%" }}>
      {/* Using your exact 'styles.dropdown' from VoucherDetail. 
          The background remains dark, only border/text colors change.
      */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          ...styles.dropdown, 
          borderColor: selected.color, 
          color: selected.color,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer'
        }}
      >
        <span>{selected.name}</span>
        <ChevronDown size={14} style={{ transform: isOpen ? "rotate(180deg)" : "none", transition: "0.2s" }} />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -5 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -5 }}
            /* The 'styles.menu' already has the dark background from VoucherDetail.
               Position absolute ensures it overlaps the 'Pool Coins' text below.
            */
            style={{ 
              ...styles.menu, 
              position: "absolute", 
              width: '100%', 
              top: '110%', 
              zIndex: 100 
            }}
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
      </AnimatePresence>
    </div>
  );
}

export default function BundleDetailOverlay({ bundle, selectedVoucher, onTypeChange, onClose, voucherTypes, styles }) {
  const totalPrice = bundle.coinPrice + (bundle.vouchers * selectedVoucher.price);

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={styles.fullOverlay}
    >
      <motion.div 
        initial={{ scale: 0.8, y: 20 }} animate={{ scale: 1, y: 0 }}
        style={styles.detailModal}
      >
        {/* Glow color matches the selection */}
        <div style={{ ...styles.radialGlow, background: `radial-gradient(circle, ₹{selectedVoucher.color}22 0%, rgba(0,0,0,0) 70%)` }} />
        
        <button style={styles.closeCircle} onClick={onClose}>
          <X size={16} color="white" strokeWidth={4} />
        </button>

        <div style={styles.detailBody}>
          <h2 style={{ ...styles.headerText, color: "#fff" }}>Confirm Bundle</h2>
          
          <motion.img 
            key={selectedVoucher.img}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            src={selectedVoucher.img} 
            style={styles.bigHeroImg} 
          />

          <div style={styles.detailInfoContainer}>
             <VoucherDropdown 
                selected={selectedVoucher} 
                onChange={onTypeChange} 
                voucherTypes={voucherTypes} 
                styles={styles} 
             />

             {/* MATH SECTION: This will be overlapped when dropdown is open */}
             <div style={{ ...styles.detailMath, width: '100%', marginTop: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                   <span style={{ color: '#aaa' }}>Pool Coins</span>
                   <span style={{ color: '#ffe066', fontWeight: '900' }}>{bundle.coins} 🪙</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                   <span style={{ color: '#aaa' }}>{selectedVoucher.name} Vouchers</span>
                   <span style={{ color: selectedVoucher.color, fontWeight: '900' }}>x{bundle.vouchers} 🎟️</span>
                </div>
             </div>

             {/* TOTAL SECTION */}
             <div style={styles.detailTotalBlock}>
                <span style={styles.detailTotalLabel}>TOTAL BUNDLE COST</span>
                <span style={styles.detailTotalVal}>₹{totalPrice}</span>
             </div>
          </div>

          <button style={styles.detailBuyBtn} onClick={() => alert("Bundle Secured!")}>
            CONFIRM PURCHASE
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}