import { Request, Response } from "express";
import { autocompleteSearch } from "../services/autocompleteService";

export const autocompleteController = async (
  req: Request,
  res: Response
) => {
  try {
    const query = (req.query.query as string)?.trim();

    if (!query) {
      return res.status(400).json({ message: "query is required" });
    }

    const results = await autocompleteSearch(query);

    res.json({
      success: true,
      results,
    });
  } catch (error) {
    console.error("Autocomplete error:", error);
    res.status(500).json({ message: "Server error" });
  }
};