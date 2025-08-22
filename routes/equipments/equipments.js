// Equipments.js ------------------

const express = require("express");


module.exports = function equipmentsRoutes(allEquipmentCollection) {
    const router = express.Router();


router.get('/all-equipments', (req, res) => {
  allEquipmentCollection.find().toArray()
    .then((data) => res.json(data))
    .catch((error) => {
      console.error('Error fetching data:', error);
      res.status(500).json({ message: 'Error fetching data' });
    });
});

router.get('/all-equipments/:id', (req, res) => {
  const equipmentId = req.params.id;
  allEquipmentCollection.findOne({ id: parseInt(equipmentId) })
    .then((equipment) => {
      if (equipment) {
        res.json(equipment);
      } else {
        res.status(404).json({ message: 'equipment not found' });
      }
    })
    .catch((error) => {
      console.error('Error fetching equipment:', error);
      res.status(500).json({ message: 'Error fetching equipment' });
    });
});


    return router;
}


