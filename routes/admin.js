const {Router} = require("express")
const adminRouter = Router();
const {adminModel, courseModel}  = require('../db')
const jwt = require("jsonwebtoken");
const {JWT_ADMIN_SECRET} = require(process.env.JWT_ADMIN_SECRET)
const {adminMiddleware} = require("../middleware/admin")


adminRouter.post("/signup",async function(req,res){
    const {email, password, firstname, lastname} = req.body;
        await adminModel.create({
            email,
            password,
            firstname, 
            lastname,
        })
    
        res.json({
            message: "Signup Successfull"
        })
})

adminRouter.post("/signin",async function(req,res){
    const {email, password} = req.body;
    const userExists = await adminModel.findOne({
        email,
        password,
    });
    if(userExists){
        const token = jwt.sign({
            id: userExists._id,
        }, JWT_ADMIN_SECRET) 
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

adminRouter.post("/course/make", adminMiddleware, async function(req,res){
    try{
        const creatorId = req.creatorId;
        const {title, description, price, imageUrl} = req.body;
        const course = await courseModel.create({
            title,
            description,
            price,
            imageUrl,
            creatorId,
        });

        res.status(200).json({
            message: "Course Created successfully",
            course,
        })
    }
    catch (err) {
        console.error(err);
        res.status(500).json({
        message: "Error creating course",
        error: err.message,
        });
  }
});

adminRouter.put("/course/update", adminMiddleware, async function(req,res){
    try{
        const creatorId = req.creatorId;
        const {title, description, price, imageUrl, courseId} = req.body;
        const course = await courseModel.updateOne(
            {
                _id: courseId,
                creatorId,
            },
            {
                title,
                description,
                price,
                imageUrl,
            }
        );
        res.status(200).json({
            message: "Course updated successfully",
            course,
        })
    }
    catch(err){
        res.status(403).json({
            message: "Something went wrong",
            error: err.message,
        })
    }
})

adminRouter.get("/course/view",adminMiddleware, async function(req,res){
    try{
        const creatorId = req.creatorId;

        const courses = await courseModel.find({
            creatorId,
        })
        res.status(200).json({
            message: "Course Fetched Successfully",
            courses,
        })
    }
    catch(err){
        res.status(403).json({
            message: "Something went Wrong",
            error: err.message,
        })
    }

})




module.exports = {
    adminRouter,
}