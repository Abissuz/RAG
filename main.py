import os
from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel
from dotenv import load_dotenv
import uvicorn
from fastapi.middleware.cors import CORSMiddleware

# Carga de documentos y embeddings
from langchain_community.document_loaders import PyPDFLoader
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_chroma import Chroma

# Cadenas (¡ahora desde langchain_classic!)
from langchain_classic.chains import create_retrieval_chain
from langchain_classic.chains.combine_documents import create_stuff_documents_chain

# Prompt
from langchain_core.prompts import ChatPromptTemplate

load_dotenv()
app = FastAPI()

# Configuración de CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173", "https://rag-psi-topaz.vercel.app"],  # Orígenes permitidos
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

llm = ChatGoogleGenerativeAI(model="models/gemini-2.5-flash")
# Cambia tu línea actual por esta:
embeddings = GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001")

class Pregunta(BaseModel):
    pregunta: str

@app.post("/upload/")
async def upload_pdf(file: UploadFile = File(...)):
    path = f"temp_{file.filename}"
    with open(path, "wb") as buffer: buffer.write(await file.read())
    loader = PyPDFLoader(path)
    docs = loader.load()
    os.remove(path)
    chunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)
    Chroma.from_documents(chunks, embeddings, persist_directory="./chroma_db")
    return {"status": "procesado"}

@app.post("/chat/")
async def chat(datos: Pregunta):
    vectorstore = Chroma(persist_directory="./chroma_db", embedding_function=embeddings)
    retriever = vectorstore.as_retriever()
    prompt = ChatPromptTemplate.from_template("Responde basándote en este contexto: {context}. Pregunta: {input}")
    
    combine_docs_chain = create_stuff_documents_chain(llm, prompt)
    rag_chain = create_retrieval_chain(retriever, combine_docs_chain)
    
    return {"respuesta": rag_chain.invoke({"input": datos.pregunta})["answer"]}

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)