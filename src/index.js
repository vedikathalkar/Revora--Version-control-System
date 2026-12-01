const fs = require("fs");
const crypto=require("crypto");
const command = process.argv[2];

if (command === "init") {

    if (fs.existsSync(".revora")) {
        console.log("Revora repository already exists.");
    } else {

        fs.mkdirSync(".revora");
        fs.mkdirSync(".revora/objects");
        fs.mkdirSync(".revora/commits");
        fs.mkdirSync(".revora/branches");

        fs.writeFileSync(".revora/HEAD", "main");

        fs.writeFileSync(
            ".revora/staging.json",
            JSON.stringify({ files: [] }, null, 2)
        );

        console.log("Revora repository initialized successfully.");
    }

}

else if (command === "add") {

    const filename = process.argv[3];

    if (!filename) {
        console.log("Please provide a file name.");
    }

    else if (!fs.existsSync(filename)) {
        console.log("File does not exist.");
    }



    else {

        const stagingData = fs.readFileSync(
            ".revora/staging.json",
            "utf8"
        );

        const staging = JSON.parse(stagingData);

        if (staging.files.includes(filename)) {

            console.log(`${filename} is already staged.`);

        } else {

            staging.files.push(filename);

            fs.writeFileSync(
                ".revora/staging.json",
                JSON.stringify(staging, null, 2)
            );

            console.log(`${filename} staged successfully.`);
        }
    }

}
else if (command==="commit"){

    const message=process.argv[3];

    if(!message){
        console.log("Please provide a commit message.");
    }

    else{

    const commitId=crypto.randomBytes(8).toString("hex");
    console.log("Message:",message);
    console.log("Commit ID:",commitId);

    const stagingData = fs.readFileSync(
        ".revora/staging.json",
        "utf8"
    );

    const staging = JSON.parse(stagingData);
    const commit = {
        id:commitId,
        message: message,
        files:staging.files
    };

    //saving to disc
    fs.writeFileSync(
        `.revora/commits/${commitId}.json`,
        JSON.stringify(commit,null,2)
    );
    console.log("Commit Created Successfully");
    console.log("Commit ID:",commitId);
    } 
}
else {
    console.log("Unknown command");
}

