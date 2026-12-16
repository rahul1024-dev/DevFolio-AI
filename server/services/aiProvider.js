import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import Groq from "groq-sdk";

// =========================================================
// CONFIGURATION
// =========================================================

const GEMINI_MODEL =
  process.env.GEMINI_MODEL ||
  "gemini-3.8-flash";

const GROQ_MODEL =
  process.env.GROQ_MODEL ||
  "openai/gpt-oss-120b";

const PRIMARY_PROVIDER =
  String(
    process.env.AI_PRIMARY_PROVIDER ||
      "gemini"
  ).toLowerCase();

const FALLBACK_PROVIDER =
  String(
    process.env.AI_FALLBACK_PROVIDER ||
      "groq"
  ).toLowerCase();

// =========================================================
// CLIENTS
// =========================================================

function getGeminiClient() {
  const apiKey =
    process.env.GEMINI_API_KEY;

  if (!apiKey) {
    const error =
      new Error(
        "GEMINI_API_KEY is missing."
      );

    error.code =
      "GEMINI_API_KEY_MISSING";

    throw error;
  }

  return new GoogleGenAI({
    apiKey,
  });
}

function getGroqClient() {
  const apiKey =
    process.env.GROQ_API_KEY;

  if (!apiKey) {
    const error =
      new Error(
        "GROQ_API_KEY is missing."
      );

    error.code =
      "GROQ_API_KEY_MISSING";

    throw error;
  }

  return new Groq({
    apiKey,
  });
}

// =========================================================
// ERROR HELPERS
// =========================================================

function getStatusCode(error) {
  return Number(
    error?.status ??
      error?.statusCode ??
      error?.response?.status ??
      0
  );
}

function getErrorMessage(error) {
  return String(
    error?.message ||
      error?.error?.message ||
      error ||
      ""
  );
}

// =========================================================
// SHOULD FALL BACK?
// =========================================================

function shouldFallback(error) {
  const status =
    getStatusCode(error);

  const message =
    getErrorMessage(
      error
    ).toLowerCase();

  // -------------------------------------------------------
  // RATE LIMIT / QUOTA
  // -------------------------------------------------------

  if (status === 429) {
    return true;
  }

  if (
    message.includes("quota") ||
    message.includes(
      "resource_exhausted"
    ) ||
    message.includes(
      "rate limit"
    ) ||
    message.includes(
      "rate_limit"
    ) ||
    message.includes(
      "too many requests"
    )
  ) {
    return true;
  }

  // -------------------------------------------------------
  // TEMPORARY SERVER ERRORS
  // -------------------------------------------------------

  if (
    [408, 500, 502, 503, 504].includes(
      status
    )
  ) {
    return true;
  }

  // -------------------------------------------------------
  // NETWORK ERRORS
  // -------------------------------------------------------

  if (
    message.includes(
      "fetch failed"
    ) ||
    message.includes(
      "network"
    ) ||
    message.includes(
      "timeout"
    ) ||
    message.includes(
      "timed out"
    ) ||
    message.includes(
      "econnreset"
    ) ||
    message.includes(
      "enotfound"
    )
  ) {
    return true;
  }

  return false;
}

// =========================================================
// NORMALIZE MESSAGES FOR GEMINI
// =========================================================

function convertMessagesForGemini(
  messages = []
) {
  let systemInstruction = "";

  const contents = [];

  for (const message of messages) {
    if (!message) {
      continue;
    }

    const role =
      String(
        message.role || "user"
      ).toLowerCase();

    const content =
      String(
        message.content || ""
      ).trim();

    if (!content) {
      continue;
    }

    if (role === "system") {
      systemInstruction +=
        systemInstruction
          ? `\n\n${content}`
          : content;

      continue;
    }

    contents.push({
      role:
        role === "assistant"
          ? "model"
          : "user",

      parts: [
        {
          text: content,
        },
      ],
    });
  }

  return {
    systemInstruction,
    contents,
  };
}

// =========================================================
// EXTRACT GEMINI TEXT
// =========================================================

function extractGeminiText(
  response
) {
  const directText =
    response?.text?.trim();

  if (directText) {
    return directText;
  }

  const parts =
    response
      ?.candidates?.[0]
      ?.content
      ?.parts || [];

  return parts
    .filter(
      (part) =>
        part?.text &&
        part?.thought !== true
    )
    .map(
      (part) => part.text
    )
    .join("")
    .trim();
}

// =========================================================
// GEMINI PROVIDER
// =========================================================

async function callGemini({
  messages = [],
  maxOutputTokens = 1200,
  responseFormat = null,
}) {
  const gemini =
    getGeminiClient();

  const {
    systemInstruction,
    contents,
  } =
    convertMessagesForGemini(
      messages
    );

  const config = {
    maxOutputTokens,

    // Keep interactive DevFolio-AI
    // requests fast and efficient.
    thinkingConfig: {
      thinkingLevel: "low",
    },
  };

  if (systemInstruction) {
    config.systemInstruction =
      systemInstruction;
  }

  // -------------------------------------------------------
  // JSON OUTPUT
  // -------------------------------------------------------

  if (
    responseFormat?.type ===
    "json_object"
  ) {
    config.responseMimeType =
      "application/json";
  }

  // -------------------------------------------------------
  // GEMINI REQUEST
  // -------------------------------------------------------

  const response =
    await gemini.models.generateContent(
      {
        model:
          GEMINI_MODEL,

        contents,

        config,
      }
    );

  const text =
    extractGeminiText(
      response
    );

  if (!text) {
    const finishReason =
      response
        ?.candidates?.[0]
        ?.finishReason;

    const error =
      new Error(
        finishReason
          ? `Gemini returned no visible text. Finish reason: ${finishReason}`
          : "Gemini returned an empty response."
      );

    error.retryable = true;

    throw error;
  }

  // -------------------------------------------------------
  // JSON VALIDATION
  // -------------------------------------------------------

  if (
    responseFormat?.type ===
    "json_object"
  ) {
    try {
      JSON.parse(text);
    } catch {
      const error =
        new Error(
          "Gemini returned invalid JSON."
        );

      error.retryable = true;

      throw error;
    }
  }

  // -------------------------------------------------------
  // NORMALIZED RESPONSE
  // -------------------------------------------------------

  return {
    provider: "gemini",

    choices: [
      {
        message: {
          content: text,
        },
      },
    ],

    usage:
      response?.usageMetadata
        ? {
            prompt_tokens:
              response.usageMetadata
                .promptTokenCount || 0,

            completion_tokens:
              response.usageMetadata
                .candidatesTokenCount || 0,

            total_tokens:
              response.usageMetadata
                .totalTokenCount || 0,

            thoughts_tokens:
              response.usageMetadata
                .thoughtsTokenCount || 0,
          }
        : null,
  };
}

// =========================================================
// GROQ PROVIDER
// =========================================================

async function callGroq({
  messages = [],
  temperature = 0.3,
  maxOutputTokens = 1200,
  responseFormat = null,
}) {
  const groq =
    getGroqClient();

  const completion =
    await groq.chat.completions.create(
      {
        model:
          GROQ_MODEL,

        messages,

        temperature,

        // Maximum completion budget.
        max_completion_tokens:
          maxOutputTokens,

        // Do not expose the model's
        // internal reasoning to the app.
        include_reasoning:
          false,

        ...(responseFormat
          ? {
              response_format:
                responseFormat,
            }
          : {}),
      }
    );

  const message =
    completion
      ?.choices?.[0]
      ?.message;

  const text =
    message?.content?.trim();

  if (!text) {
    const finishReason =
      completion
        ?.choices?.[0]
        ?.finish_reason;

    const error =
      new Error(
        finishReason
          ? `Groq returned no visible text. Finish reason: ${finishReason}`
          : "Groq returned an empty response."
      );

    error.retryable = true;

    throw error;
  }

  return {
    provider: "groq",

    choices:
      completion.choices,

    usage:
      completion.usage || null,
  };
}

// =========================================================
// PROVIDER DISPATCH
// =========================================================

async function callProvider(
  provider,
  options
) {
  if (
    provider === "gemini"
  ) {
    return callGemini(
      options
    );
  }

  if (
    provider === "groq"
  ) {
    return callGroq(
      options
    );
  }

  throw new Error(
    `Unsupported AI provider: ${provider}`
  );
}

// =========================================================
// MAIN AI FUNCTION
// =========================================================

export async function generateAICompletion(
  options = {}
) {
  const providers = [
    PRIMARY_PROVIDER,
    FALLBACK_PROVIDER,
  ].filter(
    (provider, index, array) =>
      provider &&
      array.indexOf(
        provider
      ) === index
  );

  let lastError = null;

  const providerFailures = [];

  for (
    let index = 0;
    index < providers.length;
    index += 1
  ) {
    const provider =
      providers[index];

    const isLast =
      index ===
      providers.length - 1;

    try {
      console.log(
        `[AI] Trying provider: ${provider}`
      );

      const result =
        await callProvider(
          provider,
          options
        );

      console.log(
        `[AI] ${provider} succeeded`
      );

      return result;
    } catch (error) {
      lastError = error;

      const status =
        getStatusCode(error);

      const message =
        getErrorMessage(
          error
        );

      // ---------------------------------------------------
      // SERVER-SIDE LOGGING
      // ---------------------------------------------------

      console.error(
        `[AI] ${provider} failed:`,
        message
      );

      providerFailures.push({
        provider,
        status,
      });

      // ---------------------------------------------------
      // FALLBACK
      // ---------------------------------------------------

      const canFallback =
        !isLast &&
        (
          error?.retryable === true ||
          shouldFallback(
            error
          )
        );

      if (canFallback) {
        const nextProvider =
          providers[index + 1];

        console.warn(
          `[AI] Falling back from ${provider} to ${nextProvider}`
        );

        continue;
      }

      // ---------------------------------------------------
      // FINAL PROVIDER FAILED
      // ---------------------------------------------------

      if (isLast) {
        break;
      }

      // ---------------------------------------------------
      // NON-RETRYABLE ERROR
      // ---------------------------------------------------

      throw error;
    }
  }

  // =======================================================
  // ALL PROVIDERS FAILED
  // =======================================================

  console.error(
    "[AI] All configured AI providers failed:",
    providerFailures
  );

  const serviceError =
    new Error(
      "AI services are temporarily unavailable. Please try again in a moment."
    );

  serviceError.code =
    "AI_ALL_PROVIDERS_UNAVAILABLE";

  serviceError.statusCode =
    503;

  serviceError.retryable =
    true;

  // Provider details stay on the
  // server and are not shown to users.
  serviceError.providers =
    providerFailures;

  // Preserve the original error
  // internally for debugging.
  serviceError.cause =
    lastError;

  throw serviceError;
}