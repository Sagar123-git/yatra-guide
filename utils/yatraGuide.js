// yatraGuide.js
function yatraGuide(userInput) {
  const input = userInput.toLowerCase();

  const routes = {
    delhi: {
      distance: "160 km",
      time: "3.5 hours",
      mode: "Bus: ISBT to Mathura, then auto/cab\nTrain: Delhi to Mathura, then cab",
      cost: "₹400–₹1200"
    },
    agra: {
      distance: "60 km",
      time: "1.5 hours",
      mode: "Bus: Agra ISBT to Mathura, then auto\nCab: Direct to Barsana",
      cost: "₹300–₹800"
    },
    jaipur: {
      distance: "230 km",
      time: "5 hours",
      mode: "Train: Jaipur to Mathura, then cab\nBus: RSRTC to Mathura",
      cost: "₹600–₹1500"
    },
    lucknow: {
      distance: "380 km",
      time: "7 hours",
      mode: "Train: Lucknow to Mathura, then cab\nBus: UPSRTC to Mathura",
      cost: "₹700–₹1800"
    },
    varanasi: {
      distance: "650 km",
      time: "10–12 hours",
      mode: "Train: Varanasi to Mathura, then cab\nBus: Overnight sleeper to Mathura",
      cost: "₹1000–₹2500"
    }
  };

  for (const city in routes) {
    if (input.includes(city)) {
      const route = routes[city];
      return `🌸 Barsane Radha Rani Mandir ke darshan subah 5:00 AM se shuru hote hain.
🗺️ Aap ${city.charAt(0).toUpperCase() + city.slice(1)} se Barsane yatra kar rahe hain:
📏 Distance: ${route.distance}
🕒 Time: ${route.time}
🚌 Mode: ${route.mode}
💰 Estimated Cost: ${route.cost}
🙏 Bhakti aur yatra mangalmay ho!`;
    }
  }

  return "🙏 Kripya apna location batayein jaise 'Delhi', 'Agra', 'Jaipur', 'Lucknow', ya 'Varanasi'.";
}

module.exports = yatraGuide;