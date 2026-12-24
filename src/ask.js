
import { getLlmResponse } from "./llm.js";
import { getVectorStore } from "./pinecone.js";

const question = "how many days can a hcl employee does work from home?";

// 1. Get vector store
const vectorStore = await getVectorStore();

// 2. Search relevant documents
const result = await vectorStore.similaritySearch(question, 3);

// 3. Extract document content
const context = result
    .map((doc) => doc.pageContent)
    .join("\n");

// 4. Create prompt
const prompt = `Answer the question using only the following context.
If the answer is not in the context, say "I don't know".

Context:
${context}

Question: ${question}

Answer: `;

// 5. Get LLM response
const response = await getLlmResponse(prompt);

console.log("AI Response:", response);
