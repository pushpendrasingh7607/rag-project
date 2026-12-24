
import dotenv from "dotenv";
dotenv.config();

import { Pinecone } from "@pinecone-database/pinecone";
import {
    PineconeEmbeddings,
    PineconeStore
} from "@langchain/pinecone";

// 1. Initialize Pinecone client
const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
});

// 2. Initialize embeddings
export const embeddings = new PineconeEmbeddings({
    model: "multilingual-e5-large",
});

// 3. Connect existing Pinecone index
export const pineconeIndex = pc.Index("companypolicy");

// 4. Create namespace
export const namespace = "cnovabytepolicy";

// 5. Get existing vector store
export const getVectorStore = async () => {
    return await PineconeStore.fromExistingIndex(
        embeddings,
        {
            pineconeIndex,
            namespace,
        }
    );
};
