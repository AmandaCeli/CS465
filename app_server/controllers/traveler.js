class TravelerController {
  travel(req, res) {
    res.render("travel", {
      title: "Travlr Getaways - Travel",
      trips: [
        { name: "Paris", days: 7 },
        { name: "Tokyo", days: 10 }
      ]
    });
  }
}

module.exports = new TravelerController();
