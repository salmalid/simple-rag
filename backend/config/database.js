import dotenv from 'dotenv';
import { QdrantClient } from '@qdrant/js-client-rest';
import { Ollama } from 'ollama';

dotenv.config();

// Configuration Qdrant
export const qdrant = new QdrantClient({
    url: process.env.QDRANT_URL || 'http://vectordb:6333'
});

// Configuration Ollama
export const ollama = new Ollama({
    host: process.env.OLLAMA_URL || 'http://ollama:11434'
});

// Constants
export const COLLECTION_NAME = 'corpus';
export const VECTOR_SIZE = 768; // nomic-embed-text embedding size
export const DEFAULT_DOCUMENT_AUTHOR = process.env.DEFAULT_DOCUMENT_AUTHOR || 'Anonyme';
export const OLLAMA_EMBEDDING_MODEL = process.env.OLLAMA_EMBEDDING_MODEL || 'nomic-embed-text';
export const OLLAMA_CHAT_MODEL = process.env.OLLAMA_CHAT_MODEL || 'llama3.2';
