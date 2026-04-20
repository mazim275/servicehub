import AsyncHandler from "express-async-handler";
import Service from "../models/service.js";


export const createService = AsyncHandler(async (req, res) => {
  const { title, description, category, baseprice } = req.body;
  let image = req.body.image;

  if (req.file) {
    image = `http://localhost:5000/uploads/${req.file.filename}`;
  }

  console.log("createService req.body:", req.body);
  console.log("createService file:", req.file);

  try {
    const service = await Service.create({
      title, description, category, basePrice: baseprice, image, createdby: req.user._id
    });
    res.status(201).json({ message: "service created", service });
  } catch (error) {
    console.error("createService error:", error);
    throw error;
  }

});

export const getAllServices = AsyncHandler(async (req, res) => {
  const { q, category } = req.query;
  const filter = {};
  if (q) filter.title = { $regex: q, $options: "i" };
  if (category) filter.category = category;
  const services = await Service.find(filter).populate("createdby", "name").sort({ createdAt: -1 });
  res.json({ services });
});

export const getServiceById = AsyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id).populate("createdby", "name role");
  if (!service) {
    res.status(404);
    throw new Error("Service not found");
  }
  res.json({ service });
});

export const updateService = AsyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) {
    res.status(404);
    throw new Error("Service not found");
  }
  const updates = req.body;
  Object.assign(service, updates);
  await service.save();
  res.json({ message: "Service updated", service });
});

export const deleteService = AsyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) {
    res.status(404);
    throw new Error("Service not found");
  }
  await service.deleteOne();
  res.json({ message: "Service removed" });
});

export const getCategories = AsyncHandler(async (req, res) => {
  const categories = await Service.distinct("category");
  res.json(categories);
});