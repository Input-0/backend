
let uploadHandle = async(req,res) => {
    console.log(req.files.user);
    

    // let Image = req.file

    res.json({
        status:201,
        message:"Image uploaded successfully",
        
    })

}
export {
    uploadHandle
    }