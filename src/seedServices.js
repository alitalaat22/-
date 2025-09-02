import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Service from "./models/Service.js";

dotenv.config();

const seedServices = async () => {
  try {
    await connectDB();

    // خدمات أولية
    const services = [
      { name: "تنظيف", description: "خدمات تنظيف عامة للمنازل والشركات" },
      { name: "سباكة", description: "إصلاح وصيانة أعمال السباكة" },
      { name: "كهرباء", description: "صيانة وإصلاح الأعطال الكهربائية" },
      { name: "دهانات", description: "خدمات دهان وتشطيب" },
      { name: "نجارة", description: "إصلاح وصناعة الأثاث وأعمال النجارة" }
    ];

    await Service.deleteMany(); // تفريغ القديم
    await Service.insertMany(services);

    console.log("✅ تم إدخال الخدمات بنجاح");
    process.exit();
  } catch (err) {
    console.error("❌ خطأ:", err.message);
    process.exit(1);
  }
};

seedServices();
