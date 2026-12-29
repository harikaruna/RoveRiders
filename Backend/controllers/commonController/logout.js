import { getClearCookieOptions } from "../../utils/authCookie.js";

export const logout = (req, res) => {
  res
    .clearCookie("accessToken", getClearCookieOptions())
    .status(200)
    .json("Logout success!");
};
