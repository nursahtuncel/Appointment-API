
const logger =(req,res,next)=>{
    // isteğin detaylarını console'a yazalım
    console.log("istek geldi")
    console.log("method:" +" "+req.method +" "+"URL:"+req.url);

    next()
}
module.exports=logger;