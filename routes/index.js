var express = require('express');
var router = express.Router();

const questions = [
  {
    id: 1,
    text: "რა არის საქართველოს დედაქალაქი?",
    options: ["ბათუმი", "ქუთაისი", "თბილისი", "რუსთავი"],
    correctAnswerIndex: 2
  },
  {
    id: 2,
    text: "რა არის ინგლისის დედაქალაქი?",
    options: ["ლონდონი", "დუბლინი", "თბილისი", "რუსთავი"],
    correctAnswerIndex: 0
  },
  {
    id: 3,
    text: "რა არის საფრანგეთის დედაქალაქი?",
    options: ["ლონდონი", "დუბლინი", "თბილისი", "პარიზი"],
    correctAnswerIndex: 3
  },
];

router.get('/', function (req, res, next) {
  res.render('index', { title: 'ტესტი', questions });
});

router.post('/submit', function (req, res, next) {
  var correct = 0;

  questions.forEach((question) => {
    const obj = req.body[question.id];
    if (+question.correctAnswerIndex === +obj) correct++;
  })

  res.render('result.ejs', { title: 'პასუხი', correct, total: questions.length });
})

module.exports = router;
