import axios from "axios";
import "dotenv/config";

async function testJudge0() {
  try {
    console.log("Testing Judge0 at:", process.env.JUDGE0_API_URL);

    // Test single submission
    const { data } = await axios.post(
      `${process.env.JUDGE0_API_URL}/submissions/?base64_encoded=false`,
      {
        language_id: 71, // Python
        source_code: 'print("Hello World")',
        stdin: "",
      }
    );

    console.log("✅ Judge0 is working!");
    console.log("Result:", data);
  } catch (error) {
    console.error("❌ Judge0 Error:", error.response?.data || error.message);
    console.error("Status:", error.response?.status);
  }
}

testJudge0();
