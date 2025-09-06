// // import express from "express";
// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import Replicate from "replicate";

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// const replicate = new Replicate({
//   auth: process.env.REPLICATE_API_TOKEN,
// });

// app.post("/generate-paragraph", async (req, res) => {
//   try {
//     const { words } = req.body;
//     if (!words || words.length === 0) {
//       return res.status(400).json({ error: "Words array is required" });
//     }

//     const prompt = `Make 1 simple paragraph (3-4 sentences) that uses the words "${words.join(
//       ", "
//     )}" in a context that is easy for English learners to understand.`;

//     const output = await replicate.run(
//   "ibm-granite/granite-3.3-8b-instruct:8afd11cc386bd05622227e71b208b9ecc000b946d84d373be96090f38ec91bdf",
//   {
//     input: {
//       top_k: 50,
//       top_p: 0.9,
//       prompt,
//       max_tokens: 512,
//       temperature: 0.6,
//     },
//   }
// );

// console.log("🔍 Raw output from Replicate:", output);

// // coba tangani kalau array / string
// let paragraph = "";
// if (Array.isArray(output)) {
//   paragraph = output.join(" ");
// } else if (typeof output === "string") {
//   paragraph = output;
// } else if (output && output.text) {
//   paragraph = output.text;
// }

// res.json({ paragraph });

//     res.json({ paragraph: output[0] });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to generate paragraph" });
//   }
// });

// const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`✅ Server running on http://localhost:${PORT}`);
// });
import express from "express";
import Replicate from "replicate";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

app.post("/generate-paragraph", async (req, res) => {
  try {
    const { words } = req.body;
    if (!words || words.length === 0) {
      return res.status(400).json({ error: "Words array is required" });
    }

    const prompt = `Make 1 simple paragraph (3-4 sentences) that uses the words "${words.join(", ")}" in a context that is easy for English learners to understand.`;

    const output = await replicate.run(
      "ibm-granite/granite-3.3-8b-instruct:8afd11cc386bd05622227e71b208b9ecc000b946d84d373be96090f38ec91bdf",
      {
        input: {
          top_k: 50,
          top_p: 0.9,
          prompt,
          max_tokens: 512,
          temperature: 0.6,
        },
      }
    );

    // Ambil hanya string yang ada isinya
    const paragraph = Array.isArray(output)
      ? output.find((o) => typeof o === "string" && o.trim() !== "")
      : output;

    return res.json({ paragraph: paragraph || "" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to generate paragraph" });
  }
});

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
