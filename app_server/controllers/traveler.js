const trips = require('../../data/trips.json');

class TravelerController {
  travel(req, res) {
    res.render('travel', {
      title: 'Travlr Getaways - Travel',
      trips: trips
    });
  }
}

module.exports = new TravelerController();
