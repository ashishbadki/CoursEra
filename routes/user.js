const {Router} = require("express");
const { userModel, purchaseModel, courseModel} = require("../db");
const jwt = require("jsonwebtoken");
const {JWT_USER_SECRET} = require(process.env.JWT_USER_SECRET);
const { userMiddleware } = require("../middleware/user");
const userRouter = Router();

userRouter.post("/signup",async function(req,res){
    const {email, password, firstname, lastname} = req.body;
    await userModel.create({
        email,
        password,
        firstname, 
        lastname,
    })

    res.json({
        message: "Signup Successfull"
    })
})

userRouter.post("/signin", function(req,res){
    const {email, password} = req.body;
    const userExists = userModel.findOne({
        email,
        password,
    });
    if(userExists){
        const token = jwt.sign({
            id: userExists._id,
        }, JWT_USER_SECRET) 
        res.status(200).json({
            token,
        })
    }
    else{
        res.status(403).json({
            message: "User doesn't exists",
        })
    }

})

userRouter.get("/purchases", userMiddleware, async function(req, res) {
    const userId = req.userId;

    const purchases = await purchaseModel.find({
        userId,
    });

    let purchasedCourseIds = [];

    for (let i = 0; i < purchases.length; i++) {
        purchasedCourseIds.push(purchases[i].courseId);
    }

    const coursesData = await courseModel.find({
        _id: { $in: purchasedCourseIds }
    });

    res.json({
        purchases,
        coursesData
    });
});


module.exports = {
    userRouter : userRouter,
}