import { Request, Response } from "express";
import { searchProperties } from "../services/searchService";

export const searchController = async (req: Request, res: Response) => {
  try {
    const result = await searchProperties(req.query);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Search failed" });
  }
};