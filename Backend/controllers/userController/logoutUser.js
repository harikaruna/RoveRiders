import cookieParser from "cookie-parser"

export const logoutUser = (req,res) =>{
    res.clearCookie("accessToken",{
        secure : true,
        sameSite : "none"
    }).status(200).json("Logout success!")
}