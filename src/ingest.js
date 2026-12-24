import {PDFLoader} from '@langchain/community/document_loaders/fs/pdf';
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import {PineconeStore} from "@langchain/pinecone";
import { embeddings,pineconeIndex,namespace} from "./pinecone.js";


//  first load PDF, 

const loader = new PDFLoader("data/company-policy.pdf");
const docs = await loader.load();
console.log(docs);

// second chunks them
const textSplitter = new RecursiveCharacterTextSplitter({
  chunkSize: 500,
  chunkOverlap: 100,
});
const chunks = await textSplitter.splitDocuments(docs);
console.log("chunks created:",chunks);


// and third embedding and fourth store in vector database

await PineconeStore.fromDocuments(chunks,embeddings,{pineconeIndex,namespace});


console.log("chunks stored in vector database");


