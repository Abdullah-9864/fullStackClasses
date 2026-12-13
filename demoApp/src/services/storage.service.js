// const imageKit=require("@imagekit/nodejs")
// const ImageKit=new imageKit({
//         privateKey:"private_IrU8FkZgT5b+wKUN5+YWAYSzaDo="

//     })


// async function uploadFile(buffer){
//     const result=await ImageKit.client.upload({
//         file:buffer,
//         fileName:"image.jpg"
//     })

// }


// module.exports=uploadFile





const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

async function uploadFile(buffer) {
    const result = await imagekit.files.upload({
        file: await toFile(buffer, "image.jpg"),
        fileName: "image.jpg"
    });

    return result;
}

module.exports = uploadFile;
