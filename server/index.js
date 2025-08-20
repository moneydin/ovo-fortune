const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Rota de teste
app.get('/', (req, res) => {
  res.send('🚀 Ovo Fortune Backend está rodando!');
});

// Webhook de pedido pago
app.post('/webhooks/order-paid', (req, res) => {
  console.log('Pedido pago recebido:', req.body);
  res.sendStatus(200);
});

// API de incubadoras (exemplo)
app.get('/api/incubators', (req, res) => {
  res.json([
    { id: 1, produto: "Ovo Bronze", valor: 100, saldo: 105 }
  ]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor ouvindo na porta ${PORT}`));
