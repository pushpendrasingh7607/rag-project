
import "dotenv/config";
import llm from "./src/llm.js";

const prompt = "how many unused leaves can a nova bite employee carry forward?";

try {
    const response = await llm.invoke(prompt);

    console.log("AI Response:");
    console.log(response.content);

} catch (error) {
    console.error("Error:", error.message);
}
