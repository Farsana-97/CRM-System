import caseModel from "../models/caseModel.js";

// create a new case

export const createCase = async (req, res) => {
  try {
    const newCase = await caseModel.create(req.body);
    res.json(newCase);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// get all cases

export const getCases = async (req, res) => {
  try{
    const cases = await caseModel.find().populate("customer_id").populate("assigned_to");
  res.json(cases);
  }catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// get case by id

export const getCaseById = async (req, res) => {
  const id = req.params.id;
  try{
    const caseData = await caseModel.findById(id).populate("customer_id").populate("assigned_to");
    if (!caseData){
      return res.status(404).json({ message: "Case not found" });
    }
    res.json(caseData);
  }catch (err) {
    res.status(400).json({ error: err.message });
  }
  
};

// update case using patch

export const updateCase = async (req, res) => {
  const id = req.params.id;
  try{
    const updatedCase = await caseModel.findByIdAndUpdate(id, 
      req.body, 
      { new: true }
    );
    res.json(updatedCase);
  }catch (err) {
    res.status(400).json({ error: err.message });
  }
  
};

// delete a case

export const deleteCase = async (req, res) => {
  const id = req.params.id;
  try{
    const result = await caseModel.findByIdAndDelete(id);
    res.json({ message: "Case deleted" });
  }catch (err) {
    res.status(400).json({ error: err.message });
  }

}; 