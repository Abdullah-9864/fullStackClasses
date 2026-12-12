const mongoose=require("mongoose");
async function connectDB()
{
    await mongoose.connect(
      "mongodb://abdullahshahid9864_db_user:mpMYAsqf2E75tuEV@ac-3lmv27s-shard-00-00.jbyh1yf.mongodb.net:27017,ac-3lmv27s-shard-00-01.jbyh1yf.mongodb.net:27017,ac-3lmv27s-shard-00-02.jbyh1yf.mongodb.net:27017/tutorial?ssl=true&replicaSet=atlas-ismszi-shard-0&authSource=admin");
    console.log("connected to DB");
     
}


module.exports=connectDB;

/*

### What Was the Problem (In a Nutshell)

* **The Core Issue:** Your `mongodb+srv://` URI required a **DNS `SRV` lookup** (`_mongodb._tcp.backendcluster.jbyh1yf.mongodb.net`) to dynamically discover the database shard hosts. Your network/DNS resolver either refused (`ECONNREFUSED`) or dropped/timed out (`ETIMEOUT`) on that `SRV` query.
* **Why the `mongodb://` String Worked:** Switching to the standard `mongodb://` seed-list string explicitly listed the three shard hosts and port (`:27017`) along with `replicaSet`, `ssl=true`, and `authSource=admin`, bypassing the `SRV` DNS lookup completely.
* **URI Structure Takeaway:** Putting `/tutorial` right after the host(s) and before `?` pointed the connection to your `tutorial` database, while replacing `<db_password>` (without angle brackets, and URL-encoding any special characters) authenticated the user.

---

### Future Learning To-Do List

* **DNS & Name Resolution (`A`, `AAAA`, `MX`, `SRV`, `TXT`):** Understand how DNS record types work, how `mongodb+srv://` differs from standard `mongodb://` seed lists, and how to test queries with `Resolve-DnsName` or `nslookup`.
* **Networking & Troubleshooting Basics:** Learn how ISPs, routers, VPNs, firewalls, and DNS resolvers can block or time out specific queries even when basic web browsing works, plus how to switch DNS (`1.1.1.1`, `8.8.8.8`) and manage IP allowlists in cloud databases like Atlas.
* **Database Connection Strings & Environment Config:** Get comfortable with URI anatomy (protocol, credentials + percent-encoding, host/shard list, database path, query parameters) and verify `dotenv` / `.env` loading order in Node.js apps.

*/