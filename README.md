# Company Policy RAG

A simple Retrieval-Augmented Generation (RAG) setup in Node.js that lets you ask questions against a company policy PDF (`data/company-policy.pdf`). It uses Pinecone for vector storage/embeddings and Groq for generating answers.

## How it works

1. `src/createindex.js` sets up a serverless Pinecone index (`companypolicy`, 1024 dimensions, cosine similarity).
2. `src/ingest.js` reads `data/company-policy.pdf`, splits it into 500-character chunks (with 100-character overlap), generates embeddings using Pinecone's `multilingual-e5-large` model, and uploads them to the `cnovabytepolicy` namespace.
3. `src/ask.js` runs a similarity search for a question (top 3 chunks) and passes the retrieved context to Groq (`openai/gpt-oss-120b`) to answer strictly from that context.

## Prerequisites

- Node.js (v18+ recommended, ESM enabled via `"type": "module"`)
- A [Pinecone](https://www.pinecone.io/) API key
- A [Groq](https://console.groq.com/) API key

## Setup

Clone the repo and install dependencies:

```bash
git clone https://github.com/pushpendrasingh7607/rag-project.git
cd rag-project
npm install
```

Create a `.env` file in the root directory:

```env
PINECONE_API_KEY=your_pinecone_api_key
GROQ_API_KEY=your_groq_api_key
```

## Usage

Run the scripts in order:

1. **Create the Pinecone index** (only needed once):

   ```bash
   node src/createindex.js
   ```

2. **Ingest the PDF into Pinecone**:

   ```bash
   node src/ingest.js
   ```

3. **Ask a question**:

   Edit the `question` string in `src/ask.js`, then run:

   ```bash
   node src/ask.js
   ```

## Project structure

```text
.
├── data/
│   └── company-policy.pdf
├── src/
│   ├── ask.js           # Queries Pinecone and asks Groq
│   ├── createindex.js   # Creates the Pinecone index
│   ├── ingest.js        # Loads, chunks, and embeds the PDF
│   ├── llm.js           # Groq LLM client config
│   └── pinecone.js      # Pinecone client, embeddings, and index setup
└── package.json
```
