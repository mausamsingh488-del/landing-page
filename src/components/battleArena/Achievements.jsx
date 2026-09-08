import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import axiosClient from "../../utils/axiosClient";
import { useGame } from "../../context/GameContext";
import useGameStore from "../../zustandstore/useGameStore";

export default function AchievementsOverlay() {
  const { closeOverlay } = useGame();

  // ✅ Zustand
  const coins = useGameStore((s) => s.coins);
  const updateAfterClaim = useGameStore((s) => s.updateAfterClaim);

  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ---------------- FETCH ---------------- */
  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const res = await axiosClient.get("/achievement/getachievements");
        setAchievements(res.data);
      } catch (err) {
        console.error("Failed to load achievements", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAchievements();
  }, []);

  /* ---------------- CLAIM ---------------- */
  const handleClaim = async (achievementId, target) => {
    try {
      const res = await axiosClient.post(
        "/achievement/claimachievements",
        { achievementId, target }
      );

      // ✅ Update Zustand (coins etc.)
      updateAfterClaim(res.data);

      // ✅ Update UI locally
      setAchievements((prev) =>
        prev.map((a) => {
          if (a._id !== achievementId) return a;

          return {
            ...a,
            milestones: a.milestones.map((m) =>
              m.target === target ? { ...m, claimed: true } : m
            ),
          };
        })
      );
    } catch (err) {
      console.error("Claim failed", err);
    }
  };

  /* ---------------- HELPERS ---------------- */
  const getFireCount = (target) => {
    if (target >= 10000) return 5;
    if (target >= 1000) return 4;
    if (target >= 100) return 3;
    if (target >= 10) return 2;
    return 1;
  };

  /* ---------------- LOADING ---------------- */
  if (loading) {
    return <div style={{ color: "white", padding: 20 }}>Loading...</div>;
  }

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ duration: 0.35 }}
      style={styles.wrapper}
    >
      {/* HEADER */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => closeOverlay(null)}>
          <ArrowLeft size={20} color="#fff" />
        </button>

        <h3 style={styles.headerTitle}>Achievements</h3>

        <span style={styles.progress}>
          {achievements.reduce((acc, a) => {
            return acc + a.milestones.filter((m) => m.claimed).length;
          }, 0)}
          /
          {achievements.reduce((acc, a) => acc + a.milestones.length, 0)}
        </span>
      </div>

      {/* LIST */}
      <div style={styles.list}>
        {achievements.map((a) =>
          a.milestones.map((m) => {
            const unlocked = m.unlocked;
            const isClaimed = m.claimed;
            const fireCount = getFireCount(m.target);

            return (
              <div
                key={`${a._id}_${m.target}`}
                style={{
                  ...styles.card,
                  opacity: unlocked ? 1 : 0.4,
                }}
              >
                <div style={styles.left}>
                  <div style={styles.icon}>{a.icon || "🎱"}</div>

                  <div>
                    <div style={styles.title}>
                      {a.title} ({m.target})
                    </div>
                    <div style={styles.desc}>{a.description}</div>

                    {/* 🔥 FIRE */}
                    <div style={styles.fireRow}>
                      {Array.from({ length: fireCount }).map((_, i) => (
                        <span key={i} style={{ opacity: unlocked ? 1 : 0.3 }}>
                          🔥
                        </span>
                      ))}
                    </div>

                    {/* 📊 PROGRESS */}
                    <div style={styles.progressBar}>
                      <div
                        style={{
                          ...styles.progressFill,
                          width: `${Math.min(
                            (a.userValue / m.target) * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* RIGHT */}
                <div style={styles.right}>
                  <span
                    style={{
                      ...styles.star,
                      color: unlocked ? "#facc15" : "#555",
                    }}
                  >
                    ★
                  </span>

                  <div
                    onClick={() => {
                      if (unlocked && !isClaimed)
                        handleClaim(a._id, m.target);
                    }}
                    style={{
                      ...styles.rewardBox,
                      background: !unlocked
                        ? "#2a2a2a"
                        : isClaimed
                        ? "#1f2937"
                        : "#22c55e",
                      cursor:
                        unlocked && !isClaimed ? "pointer" : "default",
                    }}
                  >
                    {isClaimed ? "Claimed" : `Claim ${m.reward}`}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* FOOTER COINS (LIVE FROM ZUSTAND) */}
      <div style={styles.footer}>
        Coins: {coins.toLocaleString()} 🪙
      </div>
    </motion.div>
  );
}

/* ---------------- STYLES ---------------- */
const styles = {
  wrapper: {
    position: "absolute",
    inset: 0,
    background: "#242c3d",
    zIndex: 1000,
    borderRadius: 16,
    padding: "0 20px 20px 20px",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    border: "4px solid #1a1e25",
  },

  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#1a1e25",
    margin: "0 -20px 15px -20px",
    padding: "10px 20px",
  },

  headerTitle: {
    margin: 0,
    fontSize: 22,
    fontWeight: "bold",
  },

  progress: {
    fontSize: 12,
    color: "#facc15",
    fontWeight: "bold",
  },

  backBtn: {
    background: "#d32f2f",
    border: "none",
    borderRadius: 4,
    padding: 4,
    cursor: "pointer",
  },

  list: {
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },

  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#1a1e25",
    padding: 12,
    borderRadius: 8,
  },

  left: {
    display: "flex",
    gap: 12,
    alignItems: "center",
  },

  icon: {
    width: 45,
    height: 45,
    borderRadius: 8,
    background: "#333",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
  },

  title: {
    fontWeight: "bold",
    fontSize: 14,
  },

  desc: {
    fontSize: 11,
    color: "#aaa",
  },

  fireRow: {
    marginTop: 4,
    fontSize: 14,
  },

  progressBar: {
    height: 6,
    background: "#333",
    borderRadius: 4,
    marginTop: 6,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    background: "#22c55e",
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },

  star: {
    fontSize: 22,
  },

  rewardBox: {
    padding: "6px 10px",
    borderRadius: 6,
    fontSize: 12,
    fontWeight: "bold",
    color: "#fff",
    minWidth: 90,
    textAlign: "center",
  },

  footer: {
    marginTop: 10,
    textAlign: "center",
    fontWeight: "bold",
    color: "#facc15",
  },
};
