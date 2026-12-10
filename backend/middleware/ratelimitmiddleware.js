const ratelimit = require("express-rate-limit");
const limiter = ratelimit({
    windowMs:1*60*1000,
    limit:100,
    message:{
        success:false,
        message:"To many req try after sometimes"
    },
    standardHeaders:"draft-8",
    legacyHeader:false,
    validate:{
        forwardedHeader: false
    }
})
module.exports=limiter;