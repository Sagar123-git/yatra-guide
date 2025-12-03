router.get('/add-package', async (req, res) => {
  if (!req.session.isAdmin) return res.status(403).send("Access denied");

  const pkg = new Package({
    title: "Agra Mathura Vrindavan Tour",
    duration: "3 Nights / 4 Days",
    destinations: ["Agra", "Mathura", "Vrindavan"],
    highlights: ["Banke Bihari Temple", "Taj Mahal", "Prem Mandir"],
    price: 12500,
    image: "/images/agra-mathura.jpg"
  });

  await pkg.save();
  res.send("✅ Package added!");
});