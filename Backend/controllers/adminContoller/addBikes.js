import { db } from "../../connect.js";

export const addBikes = (req,res) =>{
    const q = "Insert into bike (bike_id, hub_id, brand, model, type, engine_cc, fuel_type, year, color, registration_number, price_per_hour, price_per_day, mileage, insurance_expiry, last_service_date, image_url, is_active, created_at, updated_at) values (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1,Now(),Now())"
    const values = [
    req.body.bike_id,
    req.body.hub_id,
    req.body.brand,
    req.body.model,
    req.body.type,
    req.body.engine_cc,
    req.body.fuel_type,
    req.body.year,
    req.body.color,
    req.body.registration_number,
    req.body.price_per_hour,
    req.body.price_per_day,
    req.body.mileage,
    // req.body.insurance_expiry,
    // req.body.last_service_date,
    req.body.image_url,
  ];

}