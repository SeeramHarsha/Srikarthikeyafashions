const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => res.send('MINIMAL SERVER UP'));
app.get('/health', (req, res) => res.send('OK'));

app.listen(PORT, () => {
  console.log(`Minimal server running on port ${PORT}`);
});
