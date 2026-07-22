import Invitation from "../models/Invitation.js";
import crypto from "crypto";

export const createInvitation = async (req, res) => {
  try {
    const { template, groom, bride, date, time, venue, address, map } =
      req.body;

    let coupleImage = "";

    // Agar rasm yuklangan bo'lsa
    if (req.file) {
      coupleImage = `/uploads/${req.file.filename}`;
    }

    let baseSlug = `${groom.toLowerCase()}-${bride.toLowerCase()}`
      .replace(/[^a-z0-9]/g, "-")
      .replace(/-+/g, "-");

    const randomSuffix = crypto.randomBytes(2).toString("hex");

    const slug = `${baseSlug}-${randomSuffix}`;

    const newInvitation = new Invitation({
      template,
      groom,
      bride,
      date,
      time,
      venue,
      address,
      map,
      coupleImage,
      slug,
    });

    await newInvitation.save();

    res.status(201).json(newInvitation);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Taklifnoma yaratishda xatolik yuz berdi",
      error: error.message,
    });
  }
};

export const getInvitationBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const invitation = await Invitation.findOne({ slug });

    if (!invitation) {
      return res.status(404).json({
        message: "Kechirasiz, ushbu taklifnoma topilmadi!",
      });
    }

    res.status(200).json(invitation);
  } catch (error) {
    res.status(500).json({
      message: "Ma'lumotni yuklashda xatolik yuz berdi",
      error: error.message,
    });
  }
};
