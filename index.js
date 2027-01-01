const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.get('/', (req, res) => {
res.send('Server is running!');
});
app.all('/your-endpoint', (req, res) => { res.status(200).send('OK'); });
app.listen(PORT, () => {
console.log('Server running on port ' + PORT);

});
