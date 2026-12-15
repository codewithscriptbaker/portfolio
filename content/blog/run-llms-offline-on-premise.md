---
title: "Running LLMs Offline: A Practical Guide to On-Premise and Air-Gapped AI"
description: "How to run large language models, speech-to-text and translation fully offline on your own servers, covering models, hardware, architecture and security for air-gapped AI."
date: "2026-12-15"
tags: ["Offline AI", "On-premise", "LLM", "Air-gapped"]
services: ["offline-ai", "rag-development"]
---

Many organisations want the benefits of AI but can't send their data to a public cloud API. Government and defence teams, law firms, hospitals, banks and research groups often work under rules that require data to stay inside their own network, sometimes on networks with no internet connection at all.

The good news: modern open-source models make it possible to run capable AI **entirely offline**. This guide explains what that involves.

## On-premise vs air-gapped: what's the difference?

- **On-premise (self-hosted)** means the AI runs on servers you control, in your data centre or private cloud. It may still have internet access for updates.
- **Air-gapped** means the system runs on a network that is physically isolated from the internet. Everything (models, code, dependencies and data) must be brought in deliberately, and nothing can call out.

Air-gapped deployments are stricter and need more careful packaging, but the core technology is the same.

## What can run offline today?

A lot more than most people expect:

- **Chat and reasoning**: open-weight LLMs such as Llama, Mistral, Qwen and Gemma, in sizes from a few billion parameters (which run on modest hardware) to much larger models for harder tasks.
- **Document Q&A (RAG)**: local embedding models and vector databases let users ask questions over internal documents and get cited answers without any external service. See [RAG vs fine-tuning](/blog/rag-vs-fine-tuning) for how this works.
- **Speech-to-text**: Whisper and its faster variants transcribe audio accurately in many languages.
- **Translation**: models like NLLB translate between a large number of languages, including lower-resource languages.
- **OCR**: open-source OCR engines turn scanned documents into searchable text.

For focused tasks like transcription, translation, summarisation and document Q&A, these models are production-ready.

## Choosing the right model size

Bigger isn't automatically better offline. You trade quality against speed and hardware cost:

- **Small models** run on a single consumer-grade GPU or even a CPU, and are great for classification, extraction and simpler Q&A.
- **Medium models** offer a strong balance for assistants and RAG on a single server-grade GPU.
- **Large models** give the best reasoning but need significant GPU memory.

**Quantisation** (storing model weights at lower precision) can greatly reduce memory needs with a modest quality trade-off, which often lets you run a larger, better model on the hardware you already have.

The right answer depends on your tasks and volumes, so benchmark candidate models on _your_ data before buying hardware.

## Hardware: what do you actually need?

A rough way to think about it:

- **Speech-to-text and translation** workloads often run well on a single GPU server, and smaller models can run on CPU when throughput needs are low.
- **LLM chat and RAG** are mostly limited by GPU memory, which decides which model sizes you can load and how many users you can serve at once.
- **Throughput** depends on concurrent users and document volumes. Batch jobs, like transcribing an archive overnight, need far less hardware than real-time chat for hundreds of people.

Size the hardware with real numbers: expected users, documents, audio hours and response-time targets.

## A typical offline AI architecture

A production offline system usually includes:

1. **Model serving**: a local inference server (for example Ollama or vLLM for LLMs) exposing an internal API.
2. **Application backend**: a Python service (Django or FastAPI) handling users, permissions, files and business logic.
3. **Job queue**: workers (for example Celery with RabbitMQ or Redis) for long tasks like transcription and translation, with progress tracking and cancellation.
4. **Search index**: a vector database plus keyword search for document retrieval.
5. **User interface**: a web app so people can upload, review, edit and export results.
6. **Audit and history**: logs of who ran what, for compliance.

Everything is packaged in containers so it can be installed and updated without internet access.

## Security considerations

- **No outbound calls.** Verify that no library phones home for telemetry, model downloads or updates.
- **Supply chain.** Pin and scan dependencies and model files before moving them into the secure network.
- **Access control.** Integrate with your existing identity system and enforce document-level permissions.
- **Logging.** Keep audit trails without logging sensitive content unnecessarily.
- **Update process.** Define how models and code are reviewed, transferred and deployed over time.

## Is offline AI as good as cloud AI?

For general open-ended reasoning, the very largest cloud models still lead. But for **well-defined business tasks** (transcribing interviews, translating documents, answering questions over a document collection, extracting fields from forms) well-chosen open models are very capable, and they come with complete data control, predictable costs and no per-request fees.

The practical approach is to define the tasks, build an evaluation set from real examples, and measure. You'll know the quality before you commit.

## Summary

Running AI offline is no longer experimental. With open-source LLMs, Whisper, NLLB and local search, you can build assistants, transcription, translation and document Q&A systems that never send a byte outside your network.

We build these systems end to end, from model selection and hardware sizing to air-gapped deployment. See our [offline and on-premise AI services](/services/offline-ai) and our [Transapp case study](/work/transapp), an offline translation and transcription platform. [Get in touch](/#contact) to discuss your requirements.
