import customerModel from "../models/customerModel.js";

// create a new customer

export const createCustomer = async (req, res) => {
  const { name, contact_info } = req.body;

  try {
    if (!name || !contact_info) {
      return res.json({ message: "Some fields are empty" });
    }
    const newCustomer = await customerModel.create(req.body);
    res.json(newCustomer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// get all customers

export const getAllCustomers = async (req, res) => {
  try {
    const customers = await customerModel.find();
    res.json(customers);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// get customer by id

export const getCustomerById = async (req, res) => {
  const id = req.params.id;
  try {
    const customer = await customerModel.findById(id);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    res.json(customer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// update customer using patch

export const updateCustomer = async (req, res) => {
  const id = req.params.id;
  try {
    const customer = await customerModel.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.json(customer);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// delete a customer

export const deleteCustomer = async (req, res) => {
  const id = req.params.id;
  const result = await customerModel.findByIdAndDelete(id);
  res.json({ message: "Customer deleted" });
};
