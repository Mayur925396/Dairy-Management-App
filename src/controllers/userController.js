

export const registerUser= (req,res)=>{
res.status(200).json({
        message:"Registration successful.",
        error:false,
        data:"Registration done"
    })
}


export const loginUser= (req,res)=>{
res.status(201).json({
        message:"Login successful.",
        error:false,
        data:"Logged In"
    })
}


export const getUserData=(req,res)=>{
    res.status(200).json({
        message:"userdata fetched successfully.",
        error:false,
        data:"Mayur"
    })
}