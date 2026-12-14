import { OpenAIEmbeddings } from "@langchain/openai";
import { EMBEDDING_MODEL, OPENROUTER_BASE_URL } from "../utils/constants";
import type { Lesson } from "../models/Lesson";
import * as lessonEmbeddingRepository from "../repositories/LessonEmbeddingRepository";
import type { Viewer } from "../utils/courseAccess";
import type { RetrievedChunk } from "../interfaces/embedding.interface";

const embeddings = new OpenAIEmbeddings({
  model: EMBEDDING_MODEL,
  configuration: { baseURL: OPENROUTER_BASE_URL },
});

/**
 * Reference-page lessons (`rp-*` classes) are written as HTML: turn them into plain text
 * with a paragraph break after each block, so the markup is neither embedded nor quoted
 * by the tutor. Other lessons are left alone -- their `<...>` is code.
 */
function plainText(content: string): string {
  if (!content.includes('class="rp-')) return content;
  return content
    .replace(/<\/(p|div|li|h[1-6]|tr|ul|ol|table|details|summary|nav)>/g, "\n\n")
    .replace(/<\/t[dh]>/g, " | ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/[ \t]+/g, " ");
}

/** Splits lesson content into ~maxChars chunks on paragraph boundaries. */
export function chunkText(content: string, maxChars = 1200): string[] {
  const paragraphs = plainText(content)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    // One huge block (no blank lines) would exceed the embedding model's input limit.
    .flatMap((p) => p.match(new RegExp(`[\\s\\S]{1,${maxChars * 4}}`, "g")) ?? []);

  const chunks: string[] = [];
  let current = "";
  for (const para of paragraphs) {
    if (current && (current.length + para.length + 2) > maxChars) {
      chunks.push(current);
      current = para;
    } else {
      current = current ? `${current}\n\n${para}` : para;
    }
  }
  if (current) chunks.push(current);
  return chunks.length ? chunks : [content];
}

export function embedTexts(texts: string[]): Promise<number[][]> {
  return embeddings.embedDocuments(texts);
}

/**
 * Chunks, embeds, and stores a lesson's content in lesson_embeddings.
 * English only for now — retrieval/grounding in src/services/chat.service.ts is
 * English-only too, so a Thai-only chunk would just be dead weight in the vector index.
 */
export async function embedAndStoreLesson(lesson: Lesson): Promise<number> {
  const chunks = chunkText(lesson.contentEn);
  const vectors = await embedTexts(chunks);

  for (let i = 0; i < chunks.length; i++) {
    await lessonEmbeddingRepository.insertChunk({
      lessonId: lesson.id,
      chunkIndex: i,
      content: chunks[i]!,
      model: EMBEDDING_MODEL,
      embedding: vectors[i]!,
    });
  }

  return chunks.length;
}

/** Embeds `question` and returns the top-k most similar lesson_embeddings rows (cosine distance). */
export async function searchSimilarChunks(question: string, viewer: Viewer, k = 5): Promise<RetrievedChunk[]> {
  const [queryVector] = await embedTexts([question]);
  return lessonEmbeddingRepository.findSimilarChunks(queryVector!, k, viewer);
}
