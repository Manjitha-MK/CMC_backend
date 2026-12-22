import supabase from "../config/supabase.js";
import { randomUUID } from "crypto";

export async function uploadProductImages(req, res) {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        message: "Please select images"
      });
    }

    const imageUrls = [];

    for (const file of req.files) {

      const extension = file.originalname
        .split(".")
        .pop()
        .toLowerCase();

      const fileName = `${randomUUID()}.${extension}`;

      const { error } = await supabase.storage
        .from("crystal-beauty-images")
        .upload(fileName, file.buffer, {
          contentType: file.mimetype,
          cacheControl: "3600",
          upsert: false
        });

      if (error) {
        throw error;
      }

      const { data } = supabase.storage
        .from("crystal-beauty-images")
        .getPublicUrl(fileName);

      imageUrls.push(data.publicUrl);
    }

    return res.status(200).json({
      message: "Images uploaded successfully",
      images: imageUrls
    });

  } catch (error) {
    console.error("Image upload error:", error);

    return res.status(500).json({
      message: "Image upload failed",
      error: error.message
    });
  }
}