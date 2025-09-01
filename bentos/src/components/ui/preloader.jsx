import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

const Preloader = () => {
    const controls = useAnimation();

    useEffect(() => {
        const animate = async () => {
            // Delay before fade out
            await new Promise((res) => setTimeout(res, 2000));

            // Fade out and slide up
            await controls.start({
                opacity: 0,
                y: -200,
                transition: { duration: 0.6, ease: "easeInOut" },
            });

            // Remove from screen
            await controls.start({
                display: "none",
                transition: { duration: 0.1 },
            });
        };

        animate();
    }, [controls]);

    return (
        <motion.div
            className="preloader-wrapper"
            animate={controls}
            initial={{ opacity: 1 }}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 9999,
                backgroundColor: "#111",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
            }}
        >
            <motion.div className="loader-dots" style={{ display: "flex", gap: "10px" }}>
                {[0, 1, 2].map((i) => (
                    <motion.span
                        key={i}
                        style={{
                            width: 15,
                            height: 15,
                            borderRadius: "50%",
                            backgroundColor: "#fff",
                            display: "inline-block",
                        }}
                        animate={{
                            y: [0, -20, 0],
                        }}
                        transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            repeatDelay: 0.1,
                            delay: i * 0.2,
                        }}
                    />
                ))}
            </motion.div>
            <motion.div
                style={{
                    marginTop: "20px",
                    color: "#fff",
                    fontSize: "1rem",
                    letterSpacing: "2px",
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
            >
                Loading...
            </motion.div>
        </motion.div>
    );
};

export default Preloader;
