const mongoose = require('mongoose');

// Direct connection string using individual shard hostnames (bypasses SRV lookup)
const uri = "mongodb://motoholic0904_db_user:MongoDB-ARK21@ac-qvqbnce-shard-00-00.maq70ki.mongodb.net:27017,ac-qvqbnce-shard-00-01.maq70ki.mongodb.net:27017,ac-qvqbnce-shard-00-02.maq70ki.mongodb.net:27017/?ssl=true&authSource=admin&retryWrites=true&w=majority&appName=Cluster0";

console.log("Attempting direct connection to MongoDB (bypassing SRV)...");

mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 })
  .then(() => {
    console.log("SUCCESS: Connected to MongoDB!");
    mongoose.disconnect();
  })
  .catch((err) => {
    console.error("FAILED:", err.message);
    process.exit(1);
  });
