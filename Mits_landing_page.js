gsap.registerPlugin(ScrollTrigger);

gsap.to("#main_image img", {
  width: "90%",
  scrollTrigger: {
    trigger: "section",
    markers: true,
    start: "top top", // Jab section ka top viewport ke top se mile
    end: "top -100%", // 100% viewport height tak scroll hone tak animation chalegi
    scrub: 2, // 2 seconds ka smooth lag
    pin: true, // Section ko pin rakhega jab tak animation chal rahi hai
  },
});

// Day/Night Toggle Implementation (Dynamically created without modifying existing HTML structures)
const toggleBtn = document.createElement("button");
toggleBtn.innerText = "🌙 Night Mode";
toggleBtn.style.position = "fixed";
toggleBtn.style.bottom = "20px";
toggleBtn.style.right = "20px";
toggleBtn.style.zIndex = "9999";
toggleBtn.style.backgroundColor = "#0b3c74";
toggleBtn.style.color = "#white";
toggleBtn.style.padding = "10px 16px";
toggleBtn.style.borderRadius = "8px";
toggleBtn.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
toggleBtn.style.cursor = "pointer";
toggleBtn.style.fontWeight = "bold";
toggleBtn.style.border = "none";

document.body.appendChild(toggleBtn);

let isNight = false;

toggleBtn.addEventListener("click", () => {
  isNight = !isNight;
  if (isNight) {
    document.body.style.backgroundColor = "#111827";
    document.body.style.color = "#f3f4f6";
    toggleBtn.innerText = "☀️ Day Mode";
    toggleBtn.style.backgroundColor = "#facc15";
    toggleBtn.style.color = "#000";

    // Adapt white container backgrounds dynamically in dark mode
    document.querySelectorAll(".bg-white").forEach((el) => {
      el.style.backgroundColor = "#1f2937";
      el.style.color = "#f3f4f6";
    });
  } else {
    document.body.style.backgroundColor = "#ffffff";
    document.body.style.color = "#000000";
    toggleBtn.innerText = "🌙 Night Mode";
    toggleBtn.style.backgroundColor = "#0b3c74";
    toggleBtn.style.color = "#ffffff";

    // Revert container backgrounds
    document.querySelectorAll(".bg-white").forEach((el) => {
      el.style.backgroundColor = "#ffffff";
      el.style.color = "";
    });
  }
});
