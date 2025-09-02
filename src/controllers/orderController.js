import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  try {
    const order = await Order.create({
      customer: req.user.id,
      service: req.body.serviceId,
      address: req.body.address,
      scheduledTime: req.body.scheduledTime,
    });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const myOrders = async (req, res) => {
  const orders = await Order.find({ customer: req.user.id }).populate("service worker");
  res.json(orders);
};

export const pendingOrders = async (req, res) => {
  const orders = await Order.find({ status: "pending" }).populate("service customer");
  res.json(orders);
};

export const acceptOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });

  order.worker = req.user.id;
  order.status = "accepted";
  await order.save();
  res.json(order);
};

export const updateStatus = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });

  order.status = req.body.status;
  await order.save();
  res.json(order);
};
