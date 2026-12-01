// All students see complaint details; admin sees complaints with student details
import express, { Request, Response } from "express";
import mongoose from "mongoose";
import Complaint from "../model/complaint";
import { authenticate, authorizeAdmin, AuthRequest } from "../middleware/auth";

const router = express.Router();
// All students see all complaints without student names; admin sees names too
router.get("/", authenticate, async (req: Request, res: Response) => {
  try {
    const authReq = req as AuthRequest;
    const complaints = await Complaint.find()
      .populate(
        "student",
        authReq.user?.role === "admin" ? "name email" : "_id"
      )
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch complaints" });
  }
});export default router;