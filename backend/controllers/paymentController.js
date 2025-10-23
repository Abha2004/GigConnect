const paypalClient = require('../utils/paypalClient');
const paypal = require('@paypal/checkout-server-sdk');

exports.createOrder = async (req, res) => {
  const { amount } = req.body;
  const request = new paypal.orders.OrdersCreateRequest();
  request.prefer("return=representation");
  request.requestBody({ intent: "CAPTURE", purchase_units: [{ amount: { currency_code: "USD", value: amount } }] });

  try {
    const order = await paypalClient().execute(request);
    res.json({ id: order.result.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.captureOrder = async (req, res) => {
  const request = new paypal.orders.OrdersCaptureRequest(req.params.orderId);
  request.requestBody({});
  try {
    const capture = await paypalClient().execute(request);
    res.json(capture.result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
